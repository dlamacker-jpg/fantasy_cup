// GET /api/eligibility?week=5
// Auto-detects which owners earned power-up rolls for a given week
// across all 3 leagues using 4 criteria:
//   1. Largest margin of victory
//   2. Top player scorer (including bench) — nullified if the overall top scorer (across all leagues) isn't rostered here
//   3. Best roster accuracy (actual vs optimal) — skipped for Best Ball leagues
//   4. Worst optimized score (lowest optimal lineup — consolation roll) — skipped for Best Ball leagues
//
// Optimal lineup uses positional constraints (QB/RB/WR/TE/FLEX).
// Position data: KV cache → inferred from starters + NFL stats (QBs detected via passing stats).
// FA check uses cross-league players_points (Sleeper's own scoring) — NOT raw NFL stats recomputation.

import { LEAGUES, OWNERS, SLEEPER_API, json, handleCors } from './_shared.js';

export async function onRequestOptions() {
  return handleCors();
}

const fetchJSON = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Sleeper API ${r.status}: ${url}`);
  return r.json();
};

// ── Player Position Cache (from sync-positions endpoint) ──
async function getPlayerPositions(kv) {
  if (!kv) return null;
  try {
    const cached = await kv.get('player-positions', 'json');
    if (cached && Object.keys(cached).length > 100) return cached;
  } catch {}
  return null;
}

// ── Build Position Map from Starter Slots ──
// Scans starters across ALL leagues to infer positions from non-FLEX slots.
// A player in a QB slot is a QB, in an RB slot is an RB, etc.
const EXACT_SLOTS = new Set(['QB', 'RB', 'WR', 'TE', 'K', 'DEF', 'DL', 'LB', 'DB']);

function buildPositionMapFromStarters(leagueMatchups) {
  const posMap = {};
  for (const { matchups, starterSlots } of leagueMatchups) {
    for (const m of matchups) {
      const starters = m.starters || [];
      starters.forEach((playerId, idx) => {
        if (!playerId || playerId === '0') return;
        const slot = starterSlots[idx];
        if (slot && EXACT_SLOTS.has(slot)) {
          posMap[String(playerId)] = slot;
        }
      });
    }
  }
  return posMap;
}

// ── Position-Aware Optimal Lineup ──
// Greedy algorithm: process players highest-to-lowest.
// Exact position slot first, then flex-type slots (most restrictive first).
// Unknown-position players can only fill FLEX slots (safe default for RB/WR/TE).
const FLEX_ELIGIBLE = {
  'FLEX':       new Set(['RB', 'WR', 'TE']),
  'SUPER_FLEX': new Set(['QB', 'RB', 'WR', 'TE']),
  'REC_FLEX':   new Set(['WR', 'TE']),
  'WRRB_FLEX':  new Set(['WR', 'RB']),
  'IDP_FLEX':   new Set(['DL', 'LB', 'DB']),
};
const FLEX_ORDER = ['REC_FLEX', 'WRRB_FLEX', 'FLEX', 'SUPER_FLEX', 'IDP_FLEX'];

function computePositionalOptimal(playersPoints, positionMap, rosterPositions, nflStats) {
  const benchTypes = new Set(['BN', 'IR', 'TAXI']);
  const starterSlots = rosterPositions.filter(p => !benchTypes.has(p));

  // Build player list with positions, sorted highest-first
  const players = Object.entries(playersPoints)
    .map(([id, pts]) => {
      let pos = positionMap[id] || null;
      // For unknown positions, use NFL stats to detect QBs (pass_att >= 5)
      if (!pos && nflStats) {
        const stats = nflStats[id];
        if (stats && (stats.pass_att || 0) >= 5) {
          pos = 'QB';
        }
      }
      return { id, pts: pts || 0, pos };
    })
    .filter(p => p.pts > 0)
    .sort((a, b) => b.pts - a.pts);

  // Count available slots
  const remaining = {};
  starterSlots.forEach(s => { remaining[s] = (remaining[s] || 0) + 1; });

  let total = 0;
  const assigned = new Set();

  for (const player of players) {
    if (assigned.has(player.id)) continue;

    if (player.pos) {
      // Known position — try exact slot first
      if ((remaining[player.pos] || 0) > 0) {
        remaining[player.pos]--;
        total += player.pts;
        assigned.add(player.id);
        continue;
      }
      // Try flex slots (most restrictive first to preserve flexibility)
      for (const flexType of FLEX_ORDER) {
        if ((remaining[flexType] || 0) > 0 && FLEX_ELIGIBLE[flexType]?.has(player.pos)) {
          remaining[flexType]--;
          total += player.pts;
          assigned.add(player.id);
          break;
        }
      }
    } else {
      // Unknown position (after QB detection via pass_att) — almost certainly RB/WR/TE.
      // Try exact RB/WR/TE slots first, then FLEX slots.
      let placed = false;
      for (const pos of ['RB', 'WR', 'TE']) {
        if ((remaining[pos] || 0) > 0) {
          remaining[pos]--;
          total += player.pts;
          assigned.add(player.id);
          placed = true;
          break;
        }
      }
      if (!placed) {
        for (const flexType of FLEX_ORDER) {
          if ((remaining[flexType] || 0) > 0) {
            remaining[flexType]--;
            total += player.pts;
            assigned.add(player.id);
            break;
          }
        }
      }
    }
  }

  return Math.round(total * 100) / 100;
}

// Build roster_id → owner mapping for a league
async function buildRosterMap(leagueId) {
  const [rosters, users] = await Promise.all([
    fetchJSON(`${SLEEPER_API}/league/${leagueId}/rosters`),
    fetchJSON(`${SLEEPER_API}/league/${leagueId}/users`),
  ]);
  const userMap = {};
  users.forEach(u => { userMap[u.user_id] = u; });
  const rosterMap = {};
  rosters.forEach(r => {
    const user = userMap[r.owner_id];
    const ownerInfo = OWNERS[r.owner_id];
    if (ownerInfo) {
      rosterMap[r.roster_id] = {
        rosterId: r.roster_id,
        ownerId: r.owner_id,
        ownerName: ownerInfo.name,
        character: ownerInfo.character,
        sleeperName: user?.display_name || ownerInfo.sleeper,
      };
    }
  });
  return rosterMap;
}

export async function onRequestGet(context) {
  try {
    const { request, env } = context;
    const kv = env?.POWERUPS_KV || env?.POWERUPS || null;
    const url = new URL(request.url);
    const week = parseInt(url.searchParams.get('week'));
    if (!week || week < 1 || week > 17) {
      return json({ error: 'Valid week (1-17) required' }, 400);
    }

    // ── Step 1: Fetch season info, then NFL stats + all league data in parallel ──
    const firstLeagueId = Object.values(LEAGUES)[0].id;
    const leagueForSeason = await fetchJSON(`${SLEEPER_API}/league/${firstLeagueId}`);
    const nflSeason = leagueForSeason.season || '2026';

    const leagueData = {};
    const [nflStats, ...leagueResults] = await Promise.all([
      fetchJSON(`${SLEEPER_API}/stats/nfl/regular/${nflSeason}/${week}`).catch(() => null),
      ...Object.entries(LEAGUES).map(async ([cupKey, league]) => {
        const [matchups, rosterMap, leagueInfo] = await Promise.all([
          fetchJSON(`${SLEEPER_API}/league/${league.id}/matchups/${week}`),
          buildRosterMap(league.id),
          fetchJSON(`${SLEEPER_API}/league/${league.id}`),
        ]);
        return { cupKey, league, matchups, rosterMap, leagueInfo };
      }),
    ]);
    for (const ld of leagueResults) leagueData[ld.cupKey] = ld;

    // ── Step 2: Build position map ──
    let positionMap = await getPlayerPositions(kv);
    let posSource = positionMap ? 'kv-cache' : null;

    if (!positionMap) {
      // Build from all leagues' current-week starters (non-FLEX slots)
      const leagueMatchups = Object.values(leagueData).map(ld => {
        const rp = ld.leagueInfo.roster_positions || [];
        const benchTypes = new Set(['BN', 'IR', 'TAXI']);
        return { matchups: ld.matchups, starterSlots: rp.filter(p => !benchTypes.has(p)) };
      });

      // Also fetch up to 3 previous weeks for better coverage (players on bench now may have started before)
      const histWeeks = Math.min(3, week - 1);
      if (histWeeks > 0) {
        const histFetches = [];
        for (const ld of Object.values(leagueData)) {
          const rp = ld.leagueInfo.roster_positions || [];
          const benchTypes = new Set(['BN', 'IR', 'TAXI']);
          const slots = rp.filter(p => !benchTypes.has(p));
          for (let w = week - histWeeks; w < week; w++) {
            histFetches.push(
              fetchJSON(`${SLEEPER_API}/league/${ld.league.id}/matchups/${w}`)
                .then(m => ({ matchups: m, starterSlots: slots }))
                .catch(() => null)
            );
          }
        }
        const histResults = (await Promise.all(histFetches)).filter(Boolean);
        leagueMatchups.push(...histResults);
      }

      positionMap = buildPositionMapFromStarters(leagueMatchups);
      posSource = `starters-${Object.keys(positionMap).length}`;
    }

    // ── Step 2b: Load player names from KV (for display) ──
    let playerNames = null;
    try {
      playerNames = kv ? await kv.get('player-names', 'json') : null;
    } catch {}

    // ── Step 2c: Find overall top scorer across ALL leagues (Sleeper's own scoring) ──
    // Cross-reference players_points from all three leagues to find the single
    // highest-scoring player. Used for the FA check: if this player isn't rostered
    // in a given league, a free agent outscored all rostered players → no award.
    let overallTopScorer = { playerId: null, points: 0, fromCup: null };
    for (const [cupKey, data] of Object.entries(leagueData)) {
      for (const m of data.matchups) {
        const pp = m.players_points || {};
        for (const [playerId, pts] of Object.entries(pp)) {
          if (pts > overallTopScorer.points) {
            overallTopScorer = { playerId, points: pts, fromCup: cupKey };
          }
        }
      }
    }

    // ── Step 3: Process each league ──
    const results = {};

    for (const [cupKey, data] of Object.entries(leagueData)) {
      const { league, matchups, rosterMap, leagueInfo } = data;

      if (!matchups || matchups.length === 0) {
        results[cupKey] = { noData: true };
        continue;
      }

      const scoringSettings = leagueInfo.scoring_settings || {};
      const rosterPositions = leagueInfo.roster_positions || [];
      const isBestBall = league.type === 'bestball';

      // ── Criterion 1: Largest Margin of Victory ──
      const matchupGroups = {};
      matchups.forEach(m => {
        if (m.matchup_id == null) return;
        if (!matchupGroups[m.matchup_id]) matchupGroups[m.matchup_id] = [];
        matchupGroups[m.matchup_id].push(m);
      });

      let biggestMargin = { margin: 0, tied: [] };
      Object.values(matchupGroups).forEach(pair => {
        if (pair.length !== 2) return;
        const [a, b] = pair;
        const margin = Math.abs((a.points || 0) - (b.points || 0));
        const winnerId = (a.points || 0) > (b.points || 0) ? a.roster_id : b.roster_id;
        const winner = rosterMap[winnerId] || null;
        if (winner && margin > biggestMargin.margin) {
          biggestMargin = { margin, tied: [winner] };
        } else if (winner && margin === biggestMargin.margin && margin > 0) {
          biggestMargin.tied.push(winner);
        }
      });
      const marginPick = biggestMargin.tied.length > 0
        ? biggestMargin.tied[Math.floor(Math.random() * biggestMargin.tied.length)]
        : null;
      const marginTied = biggestMargin.tied.length > 1
        ? biggestMargin.tied.map(t => ({ ownerId: t.ownerId, character: t.character, ownerName: t.ownerName }))
        : null;

      // ── Criterion 2: Top Player Scorer (including bench) ──
      // Uses Sleeper's actual scoring from players_points (accurate, no recomputation)
      let topPlayer = { points: 0, tied: [] };
      matchups.forEach(m => {
        const pp = m.players_points || {};
        Object.entries(pp).forEach(([playerId, pts]) => {
          if (pts > topPlayer.points) {
            topPlayer = { points: pts, tied: [{ playerId, roster: rosterMap[m.roster_id] || null }] };
          } else if (pts === topPlayer.points && pts > 0) {
            topPlayer.tied.push({ playerId, roster: rosterMap[m.roster_id] || null });
          }
        });
      });
      const topPlayerPick = topPlayer.tied.length > 0
        ? topPlayer.tied[Math.floor(Math.random() * topPlayer.tied.length)]
        : null;
      const topPlayerTied = topPlayer.tied.length > 1
        ? topPlayer.tied.filter(t => t.roster).map(t => ({ ownerId: t.roster.ownerId, character: t.roster.character, ownerName: t.roster.ownerName, playerId: t.playerId, playerName: playerNames?.[t.playerId] || null }))
        : null;

      let topPlayerScorerResult = topPlayerPick?.roster ? {
        ownerId: topPlayerPick.roster.ownerId,
        character: topPlayerPick.roster.character,
        ownerName: topPlayerPick.roster.ownerName,
        points: Math.round(topPlayer.points * 100) / 100,
        playerId: topPlayerPick.playerId,
        playerName: playerNames?.[topPlayerPick.playerId] || null,
        ...(topPlayerTied ? { tiedWith: topPlayerTied } : {}),
      } : null;

      // FA check: cross-reference against the overall top scorer found across ALL leagues.
      // If the highest-scoring player (from any league's players_points) is NOT rostered
      // in THIS league, then a free agent outscored all rostered players → nullify award.
      // Uses only Sleeper's own scoring data — no recomputation from raw NFL stats.
      let faNote = null;
      if (overallTopScorer.playerId && topPlayerScorerResult) {
        const rosteredIds = new Set();
        matchups.forEach(m => {
          (m.players || []).forEach(pid => rosteredIds.add(String(pid)));
        });

        if (!rosteredIds.has(String(overallTopScorer.playerId))) {
          const faPlayerName = playerNames?.[overallTopScorer.playerId] || overallTopScorer.playerId;
          faNote = `FA ${faPlayerName} (${overallTopScorer.points} pts in ${overallTopScorer.fromCup}) not rostered here — no award`;
          // Return FA info so the frontend can display "FA (Player Name - pts)"
          topPlayerScorerResult = {
            isFA: true,
            playerName: faPlayerName,
            playerId: overallTopScorer.playerId,
            points: Math.round(overallTopScorer.points * 100) / 100,
          };
        }
      }

      // ── Criterion 3: Best Roster Accuracy (skip for Best Ball) ──
      let bestAccuracyResult = null;
      if (!isBestBall) {
        let bestAccuracy = { accuracy: 0, tied: [] };
        matchups.forEach(m => {
          const starterPts = (m.starters_points || []).reduce((s, p) => s + (p || 0), 0);
          const pp = m.players_points || {};
          const optimalPts = computePositionalOptimal(pp, positionMap, rosterPositions, nflStats);

          if (optimalPts > 0) {
            const accuracy = starterPts / optimalPts;
            const entry = { roster: rosterMap[m.roster_id] || null, actual: starterPts, optimal: optimalPts };
            if (accuracy > bestAccuracy.accuracy) {
              bestAccuracy = { accuracy, tied: [entry] };
            } else if (accuracy === bestAccuracy.accuracy && accuracy > 0) {
              bestAccuracy.tied.push(entry);
            }
          }
        });
        const accuracyPick = bestAccuracy.tied.length > 0
          ? bestAccuracy.tied[Math.floor(Math.random() * bestAccuracy.tied.length)]
          : null;
        const accuracyTied = bestAccuracy.tied.length > 1
          ? bestAccuracy.tied.filter(t => t.roster).map(t => ({ ownerId: t.roster.ownerId, character: t.roster.character, ownerName: t.roster.ownerName }))
          : null;

        bestAccuracyResult = accuracyPick?.roster ? {
          ownerId: accuracyPick.roster.ownerId,
          character: accuracyPick.roster.character,
          ownerName: accuracyPick.roster.ownerName,
          accuracy: Math.round(bestAccuracy.accuracy * 10000) / 100,
          actual: Math.round(accuracyPick.actual * 100) / 100,
          optimal: Math.round(accuracyPick.optimal * 100) / 100,
          ...(accuracyTied ? { tiedWith: accuracyTied } : {}),
        } : null;
      }

      // ── Criterion 4: Worst Optimal Score (skip for Best Ball) ──
      // The team with the LOWEST optimal lineup — worst possible MPF.
      let worstOptimalResult = null;
      if (!isBestBall) {
        let worstOptimal = { optimal: Infinity, tied: [] };
        matchups.forEach(m => {
          const pp = m.players_points || {};
          const optimalPts = computePositionalOptimal(pp, positionMap, rosterPositions, nflStats);

          const entry = { roster: rosterMap[m.roster_id] || null, optimal: optimalPts };
          if (optimalPts > 0 && optimalPts < worstOptimal.optimal) {
            worstOptimal = { optimal: optimalPts, tied: [entry] };
          } else if (optimalPts > 0 && optimalPts === worstOptimal.optimal) {
            worstOptimal.tied.push(entry);
          }
        });
        const worstPick = worstOptimal.tied.length > 0
          ? worstOptimal.tied[Math.floor(Math.random() * worstOptimal.tied.length)]
          : null;
        const worstTied = worstOptimal.tied.length > 1
          ? worstOptimal.tied.filter(t => t.roster).map(t => ({ ownerId: t.roster.ownerId, character: t.roster.character, ownerName: t.roster.ownerName }))
          : null;

        worstOptimalResult = worstPick?.roster ? {
          ownerId: worstPick.roster.ownerId,
          character: worstPick.roster.character,
          ownerName: worstPick.roster.ownerName,
          optimal: Math.round(worstOptimal.optimal * 100) / 100,
          ...(worstTied ? { tiedWith: worstTied } : {}),
        } : null;
      }

      results[cupKey] = {
        marginOfVictory: marginPick ? {
          ownerId: marginPick.ownerId,
          character: marginPick.character,
          ownerName: marginPick.ownerName,
          margin: Math.round(biggestMargin.margin * 100) / 100,
          ...(marginTied ? { tiedWith: marginTied } : {}),
        } : null,
        topPlayerScorer: topPlayerScorerResult,
        bestRosterAccuracy: bestAccuracyResult,
        worstOptimalScore: worstOptimalResult,
        ...(faNote ? { _faNote: faNote } : {}),
        ...(isBestBall ? { _bestBallSkipped: ['bestRosterAccuracy', 'worstOptimalScore'] } : {}),
        _positionSource: posSource,
      };
    }

    // ── Step 4: Aggregate eligible owners ──
    const eligible = {};
    Object.entries(results).forEach(([cupKey, cup]) => {
      if (cup.noData) return;
      const criteria = [
        { key: 'marginOfVictory', label: `${cupKey} — Largest Margin of Victory` },
        { key: 'topPlayerScorer', label: `${cupKey} — Top Player Scorer` },
        { key: 'bestRosterAccuracy', label: `${cupKey} — Best Roster Accuracy` },
        { key: 'worstOptimalScore', label: `${cupKey} — Worst Optimized Score (Consolation)` },
      ];
      criteria.forEach(({ key, label }) => {
        const winner = cup[key];
        if (winner?.ownerId) {
          if (!eligible[winner.ownerId]) {
            eligible[winner.ownerId] = {
              ownerId: winner.ownerId,
              character: winner.character,
              ownerName: winner.ownerName,
              reasons: [],
            };
          }
          eligible[winner.ownerId].reasons.push(label);
        }
      });
    });

    Object.values(eligible).forEach(e => {
      e.rollsEarned = Math.min(e.reasons.length, 3);
    });

    return json({ week, perCup: results, eligible: Object.values(eligible) });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
