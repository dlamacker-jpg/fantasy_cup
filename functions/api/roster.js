// Roster & Starters API — wraps Sleeper for lineup data
// GET /api/roster?league=mushroom&week=12&ownerId=xxx
//   → { starters: [{ id, name, position, points }], bench: [{ id, name, position, points }], opponent: { ... } }

import { SLEEPER_API, LEAGUES, OWNERS, ACTIVE_OWNERS, json, handleCors } from './_shared.js';

export async function onRequestOptions() {
  return handleCors();
}

// ─── Player name cache (KV-backed, 24h TTL) ───
const PLAYER_CACHE_KEY = 'players:nfl:names';
const PLAYER_CACHE_TTL = 86400; // 24 hours

async function getPlayerNames(kv) {
  // Try KV cache first
  const cached = await kv.get(PLAYER_CACHE_KEY);
  if (cached) return JSON.parse(cached);

  // Fetch full player list from Sleeper (warning: ~40MB)
  const res = await fetch(`${SLEEPER_API}/players/nfl`);
  if (!res.ok) throw new Error('Failed to fetch Sleeper players');
  const allPlayers = await res.json();

  // Extract just id → { name, position } to keep cache small
  const slim = {};
  for (const [id, p] of Object.entries(allPlayers)) {
    if (p.active && p.first_name && p.last_name) {
      slim[id] = {
        name: `${p.first_name} ${p.last_name}`,
        pos: p.position || p.fantasy_positions?.[0] || '?',
        team: p.team || '?',
      };
    }
  }

  // Cache in KV
  await kv.put(PLAYER_CACHE_KEY, JSON.stringify(slim), { expirationTtl: PLAYER_CACHE_TTL });
  return slim;
}

// ─── Standings fetcher (for Kimek's Magic) ───
async function getLeagueStandings(leagueId) {
  const res = await fetch(`${SLEEPER_API}/league/${leagueId}/rosters`);
  if (!res.ok) throw new Error('Failed to fetch rosters for standings');
  const rosters = await res.json();

  // Build standings: wins, losses, points_for
  return rosters.map(r => ({
    rosterId: r.roster_id,
    ownerId: r.owner_id,
    wins: r.settings?.wins || 0,
    losses: r.settings?.losses || 0,
    ties: r.settings?.ties || 0,
    pointsFor: (r.settings?.fpts || 0) + (r.settings?.fpts_decimal || 0) / 100,
    character: OWNERS[r.owner_id]?.character || 'Unknown',
    name: OWNERS[r.owner_id]?.name || 'Unknown',
  })).sort((a, b) => b.wins - a.wins || b.pointsFor - a.pointsFor);
}

// ─── GET handler ───
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const kv = env.POWERUPS_KV;

  const leagueKey = url.searchParams.get('league');
  const week = url.searchParams.get('week');
  const ownerId = url.searchParams.get('ownerId');
  const mode = url.searchParams.get('mode'); // 'standings' | 'roster'

  // ─── Standings mode (for Kimek's Magic) ───
  if (mode === 'standings') {
    if (!leagueKey || !LEAGUES[leagueKey]) return json({ error: 'Invalid league' }, 400);
    const standings = await getLeagueStandings(LEAGUES[leagueKey].id);
    return json({ standings });
  }

  // ─── Roster mode (for Blue Shell / Warp Pipe) ───
  if (!leagueKey || !LEAGUES[leagueKey]) return json({ error: 'Invalid league' }, 400);
  if (!week) return json({ error: 'week required' }, 400);
  if (!ownerId || !OWNERS[ownerId]) return json({ error: 'Invalid ownerId' }, 400);

  const league = LEAGUES[leagueKey];

  // 1. Fetch rosters to map ownerId → rosterId
  const rostersRes = await fetch(`${SLEEPER_API}/league/${league.id}/rosters`);
  if (!rostersRes.ok) return json({ error: 'Failed to fetch rosters' }, 500);
  const rosters = await rostersRes.json();

  const ownerRoster = rosters.find(r => r.owner_id === ownerId);
  if (!ownerRoster) return json({ error: `Owner not found in ${league.name}` }, 404);

  // 2. Fetch matchups for the week
  const matchupsRes = await fetch(`${SLEEPER_API}/league/${league.id}/matchups/${week}`);
  if (!matchupsRes.ok) return json({ error: 'Failed to fetch matchups' }, 500);
  const matchups = await matchupsRes.json();

  // 3. Find this owner's matchup entry
  const ownerMatchup = matchups.find(m => m.roster_id === ownerRoster.roster_id);
  if (!ownerMatchup) return json({ error: 'Matchup not found for this week' }, 404);

  // 4. Find opponent's matchup entry
  const opponentMatchup = matchups.find(m =>
    m.matchup_id === ownerMatchup.matchup_id && m.roster_id !== ownerRoster.roster_id
  );

  // 5. Resolve opponent's ownerId
  let opponentOwnerId = null;
  let opponentRoster = null;
  if (opponentMatchup) {
    opponentRoster = rosters.find(r => r.roster_id === opponentMatchup.roster_id);
    opponentOwnerId = opponentRoster?.owner_id || null;
  }

  // 6. Load player names
  let playerNames;
  try {
    playerNames = await getPlayerNames(kv);
  } catch {
    playerNames = {};
  }

  // Helper: resolve a player array to { id, name, position, team, points }
  const resolvePlayers = (playerIds, starterIds, pointsMap) => {
    return (playerIds || []).map(pid => {
      const info = playerNames[pid] || { name: `Player ${pid}`, pos: '?', team: '?' };
      return {
        id: pid,
        name: info.name,
        position: info.pos,
        team: info.team,
        points: pointsMap?.[pid] || 0,
        isStarter: (starterIds || []).includes(pid),
      };
    });
  };

  // Build owner's roster breakdown
  const ownerStarters = ownerMatchup.starters || [];
  const ownerPlayers = ownerMatchup.players || [];
  const ownerBench = ownerPlayers.filter(p => !ownerStarters.includes(p));
  const ownerPoints = ownerMatchup.players_points || {};

  // Build opponent's roster breakdown
  let opponent = null;
  if (opponentMatchup && opponentOwnerId) {
    const oppStarters = opponentMatchup.starters || [];
    const oppPlayers = opponentMatchup.players || [];
    const oppBench = oppPlayers.filter(p => !oppStarters.includes(p));
    const oppPoints = opponentMatchup.players_points || {};

    opponent = {
      ownerId: opponentOwnerId,
      character: OWNERS[opponentOwnerId]?.character || 'Unknown',
      name: OWNERS[opponentOwnerId]?.name || 'Unknown',
      starters: resolvePlayers(oppStarters, oppStarters, oppPoints).filter(p => p.id !== '0'),
      bench: resolvePlayers(oppBench, oppStarters, oppPoints),
      totalPoints: opponentMatchup.points || 0,
    };
  }

  return json({
    ownerId,
    character: OWNERS[ownerId]?.character || 'Unknown',
    league: leagueKey,
    week: parseInt(week),
    starters: resolvePlayers(ownerStarters, ownerStarters, ownerPoints).filter(p => p.id !== '0'),
    bench: resolvePlayers(ownerBench, ownerStarters, ownerPoints),
    totalPoints: ownerMatchup.points || 0,
    opponent,
  });
}
