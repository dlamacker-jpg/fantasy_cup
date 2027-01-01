import { useState, useMemo } from 'react';
import { OWNERS, LEAGUE_META, CHARACTER_THEMES, DEPARTED_OWNER_IDS } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSound } from '../hooks/useSoundEffects';

// ═══════════════════════════════════════════════
// Algorithmic Power Rankings — composite weekly rankings
// ═══════════════════════════════════════════════

const CUP_KEYS = ['mushroom', 'flower', 'star'];

/**
 * Compute power rankings from Sleeper data.
 * Composite score = weighted blend of:
 *   - Win % across all cups (30%)
 *   - Avg points per week (25%)
 *   - Recent form — last 3 weeks avg (20%)
 *   - Consistency (inverse of std dev) (10%)
 *   - Strength of schedule (opponent avg pts) (15%)
 */
function computePowerRankings(cupData, aggregateH2H) {
  const ownerStats = {};

  // Gather per-owner weekly scores, wins, and schedule
  for (const [cupKey, cd] of Object.entries(cupData)) {
    for (let week = 1; week <= cd.lastWeek; week++) {
      const weekData = cd.allMatchups[week];
      if (!weekData || weekData.length === 0) continue;

      const groups = {};
      weekData.forEach(m => {
        if (m.matchup_id == null) return;
        if (!groups[m.matchup_id]) groups[m.matchup_id] = [];
        groups[m.matchup_id].push(m);
      });

      Object.values(groups).forEach(pair => {
        if (pair.length !== 2) return;
        const [a, b] = pair;
        const infoA = cd.rosterToOwner[a.roster_id];
        const infoB = cd.rosterToOwner[b.roster_id];
        if (!infoA || !infoB) return;
        if (DEPARTED_OWNER_IDS.has(infoA.ownerId) || DEPARTED_OWNER_IDS.has(infoB.ownerId)) return;

        // Record stats for both teams
        [
          { info: infoA, pts: a.points || 0, oppPts: b.points || 0, won: (a.points || 0) > (b.points || 0) },
          { info: infoB, pts: b.points || 0, oppPts: a.points || 0, won: (b.points || 0) > (a.points || 0) },
        ].forEach(({ info, pts, oppPts, won }) => {
          if (!ownerStats[info.ownerId]) {
            ownerStats[info.ownerId] = {
              ownerId: info.ownerId,
              character: info.character,
              ownerName: info.ownerName,
              weeklyScores: [],
              wins: 0,
              losses: 0,
              oppScores: [],
            };
          }
          const s = ownerStats[info.ownerId];
          s.weeklyScores.push({ week, pts, cupKey });
          s.oppScores.push(oppPts);
          if (won) s.wins++;
          else s.losses++;
        });
      });
    }
  }

  // Compute composite scores
  const rankings = Object.values(ownerStats).map(s => {
    const totalGames = s.wins + s.losses;
    const winPct = totalGames > 0 ? s.wins / totalGames : 0;
    const allPts = s.weeklyScores.map(w => w.pts);
    const avgPts = allPts.length > 0 ? allPts.reduce((a, b) => a + b, 0) / allPts.length : 0;

    // Recent form (last 3 weeks by week number)
    const sorted = [...s.weeklyScores].sort((a, b) => b.week - a.week);
    const recent = sorted.slice(0, Math.min(9, sorted.length)); // up to 3 weeks × 3 cups
    const recentAvg = recent.length > 0 ? recent.reduce((a, b) => a + b.pts, 0) / recent.length : 0;

    // Consistency (lower std dev = more consistent)
    const mean = avgPts;
    const variance = allPts.length > 1 ? allPts.reduce((sum, p) => sum + (p - mean) ** 2, 0) / allPts.length : 0;
    const stdDev = Math.sqrt(variance);
    const maxStdDev = 50; // Normalize: 50 pts std dev = 0 consistency, 0 = perfect
    const consistency = Math.max(0, 1 - stdDev / maxStdDev);

    // Strength of schedule
    const avgOppPts = s.oppScores.length > 0 ? s.oppScores.reduce((a, b) => a + b, 0) / s.oppScores.length : 0;
    const maxAvgOpp = 130;
    const minAvgOpp = 70;
    const sosNorm = Math.max(0, Math.min(1, (avgOppPts - minAvgOpp) / (maxAvgOpp - minAvgOpp)));

    // Composite (normalize each component to 0-1, then weight)
    const maxAvg = 150;
    const composite = (
      winPct * 0.30 +
      Math.min(avgPts / maxAvg, 1) * 0.25 +
      Math.min(recentAvg / maxAvg, 1) * 0.20 +
      consistency * 0.10 +
      sosNorm * 0.15
    ) * 100;

    return {
      ...s,
      winPct,
      avgPts,
      recentAvg,
      consistency,
      sosScore: avgOppPts,
      composite,
      totalGames,
    };
  });

  // Sort by composite descending
  rankings.sort((a, b) => b.composite - a.composite);
  return rankings.map((r, i) => ({ ...r, rank: i + 1 }));
}

function getTierInfo(rank, total) {
  const pct = rank / total;
  if (pct <= 0.2) return { label: 'S', color: '#FBBE00', bg: 'bg-yellow-500/10 border-yellow-500/30' };
  if (pct <= 0.4) return { label: 'A', color: '#43B047', bg: 'bg-green-500/10 border-green-500/30' };
  if (pct <= 0.6) return { label: 'B', color: '#049CD8', bg: 'bg-blue-500/10 border-blue-500/30' };
  if (pct <= 0.8) return { label: 'C', color: '#E58821', bg: 'bg-orange-500/10 border-orange-500/30' };
  return { label: 'D', color: '#E52521', bg: 'bg-red-500/10 border-red-500/30' };
}

function StatBar({ label, value, max = 1, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-gray-500 w-16 text-right shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-[10px] text-gray-400 w-10 font-mono">{typeof value === 'number' ? (value > 1 ? value.toFixed(1) : (value * 100).toFixed(0) + '%') : value}</span>
    </div>
  );
}

function RankCard({ entry, total, expanded, onToggle }) {
  const { play } = useSound();
  const tier = getTierInfo(entry.rank, total);
  const theme = CHARACTER_THEMES[entry.character] || {};

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all hover:border-white/20 ${tier.bg}`}>
      <button onClick={() => { play('coin'); onToggle(); }} className="w-full px-4 py-4 text-left">
        <div className="flex items-center gap-4">
          {/* Rank */}
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display text-lg shrink-0"
            style={{ background: `${tier.color}20`, color: tier.color, border: `1px solid ${tier.color}40` }}>
            {entry.rank}
          </div>

          {/* Character */}
          <CharacterBadge character={entry.character} size="sm" noLink />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="font-body font-bold text-sm text-white truncate">{entry.character}</p>
            <p className="text-[10px] text-gray-500">{entry.ownerName} · {entry.wins}W-{entry.losses}L</p>
          </div>

          {/* Composite Score */}
          <div className="text-right shrink-0">
            <p className="font-display text-xl" style={{ color: tier.color }}>{entry.composite.toFixed(1)}</p>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${tier.color}20`, color: tier.color }}>
              Tier {tier.label}
            </span>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-2 border-t border-white/5 pt-3">
          <StatBar label="Win %" value={entry.winPct} color={tier.color} />
          <StatBar label="Avg Pts" value={entry.avgPts} max={150} color="#049CD8" />
          <StatBar label="Recent" value={entry.recentAvg} max={150} color="#43B047" />
          <StatBar label="Consist." value={entry.consistency} color="#FBBE00" />
          <StatBar label="SOS" value={entry.sosScore} max={130} color="#E58821" />
          <div className="mt-2 pt-2 border-t border-white/5">
            <p className="text-[10px] text-gray-500">
              🏎️ {entry.totalGames} total matchups across {CUP_KEYS.length} cups
              {entry.recentAvg > entry.avgPts ? ' · 📈 Trending up' : entry.recentAvg < entry.avgPts * 0.9 ? ' · 📉 Cooling off' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AlgoPowerRankings({ sleeper }) {
  const { play } = useSound();
  const [expandedIdx, setExpandedIdx] = useState(null);

  const { cupData, aggregateH2H } = sleeper.data || {};

  const rankings = useMemo(() => {
    if (!cupData) return [];
    return computePowerRankings(cupData, aggregateH2H);
  }, [cupData, aggregateH2H]);

  if (sleeper.loading || !sleeper.data) return <LoadingSpinner text="Calculating rankings..." />;

  // Top 3 for podium
  const podium = rankings.slice(0, 3);
  const rest = rankings.slice(3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">⚡ POWER RANKINGS</h1>
        <p className="text-sm text-gray-400 font-body">Algorithmic rankings based on wins, scoring, consistency, and schedule</p>
      </div>

      {/* Formula Legend */}
      <div className="flex justify-center gap-3 flex-wrap text-[10px] text-gray-500">
        <span>🏆 Win% 30%</span>
        <span>📊 Avg Pts 25%</span>
        <span>📈 Recent 20%</span>
        <span>🎯 SOS 15%</span>
        <span>🔒 Consistency 10%</span>
      </div>

      {/* Podium */}
      {podium.length >= 3 && (
        <div className="flex items-end justify-center gap-3 sm:gap-6 py-4">
          {/* 2nd Place */}
          <div className="text-center">
            <CharacterBadge character={podium[1].character} size="md" noLink />
            <p className="font-body font-bold text-xs text-gray-300 mt-1">{podium[1].character}</p>
            <div className="mt-2 w-16 sm:w-20 h-20 bg-gradient-to-t from-gray-600/20 to-gray-400/10 rounded-t-lg flex items-center justify-center border border-white/10 border-b-0">
              <span className="font-display text-2xl text-gray-400">2</span>
            </div>
          </div>
          {/* 1st Place */}
          <div className="text-center">
            <span className="text-2xl">👑</span>
            <CharacterBadge character={podium[0].character} size="lg" noLink />
            <p className="font-body font-bold text-sm text-mk-gold mt-1">{podium[0].character}</p>
            <div className="mt-2 w-16 sm:w-20 h-28 bg-gradient-to-t from-yellow-600/20 to-yellow-400/10 rounded-t-lg flex items-center justify-center border border-mk-gold/30 border-b-0">
              <span className="font-display text-3xl text-mk-gold">1</span>
            </div>
          </div>
          {/* 3rd Place */}
          <div className="text-center">
            <CharacterBadge character={podium[2].character} size="md" noLink />
            <p className="font-body font-bold text-xs text-gray-300 mt-1">{podium[2].character}</p>
            <div className="mt-2 w-16 sm:w-20 h-14 bg-gradient-to-t from-orange-600/20 to-orange-400/10 rounded-t-lg flex items-center justify-center border border-white/10 border-b-0">
              <span className="font-display text-xl text-orange-400">3</span>
            </div>
          </div>
        </div>
      )}

      {/* Full Rankings */}
      <div className="space-y-2">
        {rankings.map((entry, i) => (
          <RankCard
            key={entry.ownerId}
            entry={entry}
            total={rankings.length}
            expanded={expandedIdx === i}
            onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
          />
        ))}
      </div>

      {/* Methodology */}
      <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4 text-xs text-gray-500 font-body">
        <p className="font-display text-gray-400 text-[11px] mb-1">📐 METHODOLOGY</p>
        <p>Rankings use a composite score blending win percentage (30%), average weekly points (25%), recent 3-week form (20%), strength of schedule based on opponent scoring (15%), and scoring consistency (10%). All metrics are aggregated across Mushroom, Flower, and Star cups.</p>
      </div>
    </div>
  );
}
