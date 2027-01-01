import { useState, useMemo } from 'react';
import { OWNERS, LEAGUE_META, CHARACTER_THEMES, DEPARTED_OWNER_IDS } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSound } from '../hooks/useSoundEffects';
import { useAllTimeStats } from '../hooks/useAllTimeStats';

// ═══════════════════════════════════════════════
// Rivalry Index — Head-to-head rivalry analysis
// ═══════════════════════════════════════════════

/**
 * Compute rivalry intensity between each pair of owners.
 * Factors:
 *   - Number of matchups (more history = more rivalry)
 *   - Closeness of record (even W/L = higher intensity)
 *   - Average margin (closer games = more intense)
 *   - Recent activity (played recently = bonus)
 *   - Drama moments (close games under 5 pts)
 */
function computeRivalries(aggregateH2H) {
  const pairs = [];
  const processed = new Set();

  for (const [idA, opponents] of Object.entries(aggregateH2H)) {
    if (DEPARTED_OWNER_IDS.has(idA)) continue;
    for (const [idB, rec] of Object.entries(opponents)) {
      if (DEPARTED_OWNER_IDS.has(idB)) continue;
      const key = [idA, idB].sort().join('-');
      if (processed.has(key)) continue;
      processed.add(key);

      const totalGames = rec.wins + rec.losses + rec.ties;
      if (totalGames === 0) continue;

      const charA = OWNERS[idA]?.character || '?';
      const charB = OWNERS[idB]?.character || '?';

      // Record balance (0 = perfectly even, 1 = completely one-sided)
      const dominance = Math.abs(rec.wins - rec.losses) / totalGames;
      const balance = 1 - dominance; // Higher = more balanced

      // Average margin
      const margins = rec.matchups.map(m => Math.abs(m.scoreA - m.scoreB));
      const avgMargin = margins.reduce((a, b) => a + b, 0) / margins.length;
      const closeness = Math.max(0, 1 - avgMargin / 40); // Normalize: 40+ margin = no closeness

      // Photo finishes (games decided by < 5 pts)
      const photoFinishes = margins.filter(m => m < 5).length;

      // Blowouts (margin > 40)
      const blowouts = margins.filter(m => m > 40).length;

      // Recent activity boost
      const maxWeek = Math.max(...rec.matchups.map(m => m.week));

      // Drama score: composite
      const dramaScore = (
        Math.min(totalGames / 20, 1) * 25 +     // History depth (max at 20 games)
        balance * 30 +                             // Even record
        closeness * 25 +                           // Close games
        Math.min(photoFinishes / 5, 1) * 20        // Photo finishes
      );

      // Find biggest moment
      let biggestMoment = null;
      let smallestMargin = Infinity;
      rec.matchups.forEach(m => {
        const margin = Math.abs(m.scoreA - m.scoreB);
        if (margin < smallestMargin && margin > 0) {
          smallestMargin = margin;
          biggestMoment = m;
        }
      });

      // Revenge tracker: who won most recently
      const sortedMatchups = [...rec.matchups].sort((a, b) => b.week - a.week);
      const lastResult = sortedMatchups[0];
      const revengeOwed = lastResult
        ? (lastResult.scoreA > lastResult.scoreB ? idB : idA)
        : null;

      pairs.push({
        idA, idB, charA, charB,
        nameA: OWNERS[idA]?.name || '?',
        nameB: OWNERS[idB]?.name || '?',
        record: rec,
        totalGames,
        balance,
        avgMargin,
        closeness,
        photoFinishes,
        blowouts,
        dramaScore,
        biggestMoment,
        smallestMargin: smallestMargin === Infinity ? null : smallestMargin,
        revengeOwed,
        lastResult,
        matchups: sortedMatchups,
      });
    }
  }

  return pairs.sort((a, b) => b.dramaScore - a.dramaScore);
}

function getDramaLabel(score) {
  if (score >= 80) return { text: '🔥 HEATED', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' };
  if (score >= 60) return { text: '⚡ INTENSE', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' };
  if (score >= 40) return { text: '🏎️ COMPETITIVE', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' };
  if (score >= 20) return { text: '🤝 FRIENDLY', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' };
  return { text: '😴 DORMANT', color: 'text-gray-500', bg: 'bg-gray-500/10 border-gray-500/30' };
}

function CupBadge({ cupKey }) {
  const meta = LEAGUE_META[cupKey];
  if (!meta) return null;
  return (
    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold" style={{ color: meta.color }}>
      {meta.emoji}
    </span>
  );
}

function RivalryCard({ rivalry, expanded, onToggle }) {
  const { play } = useSound();
  const drama = getDramaLabel(rivalry.dramaScore);
  const themeA = CHARACTER_THEMES[rivalry.charA] || { primary: '#666' };
  const themeB = CHARACTER_THEMES[rivalry.charB] || { primary: '#666' };

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all hover:border-white/20 ${drama.bg}`}>
      <button onClick={() => { play('coin'); onToggle(); }} className="w-full px-4 py-4 text-left">
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-bold ${drama.color}`}>{drama.text}</span>
          <span className="font-display text-lg" style={{ color: rivalry.dramaScore >= 60 ? '#FBBE00' : '#666' }}>
            {rivalry.dramaScore.toFixed(0)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          {/* Player A */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <CharacterBadge character={rivalry.charA} size="sm" noLink />
            <div className="min-w-0">
              <p className="font-body font-bold text-sm text-white truncate">{rivalry.charA}</p>
              <p className="text-[10px] text-gray-500 truncate">{rivalry.nameA}</p>
            </div>
          </div>

          {/* Record */}
          <div className="text-center shrink-0 px-2">
            <p className="font-display text-xl text-white">
              <span className={rivalry.record.wins > rivalry.record.losses ? 'text-green-400' : 'text-gray-300'}>
                {rivalry.record.wins}
              </span>
              <span className="text-gray-600 mx-0.5">-</span>
              <span className={rivalry.record.losses > rivalry.record.wins ? 'text-green-400' : 'text-gray-300'}>
                {rivalry.record.losses}
              </span>
              {rivalry.record.ties > 0 && <>
                <span className="text-gray-600 mx-0.5">-</span>
                <span className="text-gray-400">{rivalry.record.ties}</span>
              </>}
            </p>
            <p className="text-[10px] text-gray-500">{rivalry.totalGames} games</p>
          </div>

          {/* Player B */}
          <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
            <div className="min-w-0 text-right">
              <p className="font-body font-bold text-sm text-white truncate">{rivalry.charB}</p>
              <p className="text-[10px] text-gray-500 truncate">{rivalry.nameB}</p>
            </div>
            <CharacterBadge character={rivalry.charB} size="sm" noLink />
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex justify-center gap-4 mt-3 text-[10px]">
          {rivalry.photoFinishes > 0 && (
            <span className="text-yellow-400">📸 {rivalry.photoFinishes} photo finish{rivalry.photoFinishes > 1 ? 'es' : ''}</span>
          )}
          <span className="text-gray-500">Avg margin: {rivalry.avgMargin.toFixed(1)} pts</span>
          {rivalry.revengeOwed && (
            <span className="text-red-400">
              ⚔️ {OWNERS[rivalry.revengeOwed]?.character} wants revenge
            </span>
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-white/5 pt-3 space-y-3">
          {/* Rivalry Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <p className="font-display text-sm text-white">{rivalry.balance >= 0.7 ? '⚖️' : '💪'} {(rivalry.balance * 100).toFixed(0)}%</p>
              <p className="text-[10px] text-gray-500">Balance</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <p className="font-display text-sm text-white">{rivalry.avgMargin.toFixed(1)}</p>
              <p className="text-[10px] text-gray-500">Avg Margin</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <p className="font-display text-sm text-yellow-400">{rivalry.photoFinishes}</p>
              <p className="text-[10px] text-gray-500">Photo Finishes</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <p className="font-display text-sm text-red-400">{rivalry.blowouts}</p>
              <p className="text-[10px] text-gray-500">Blowouts</p>
            </div>
          </div>

          {/* Closest game */}
          {rivalry.biggestMoment && (
            <div className="bg-white/[0.03] rounded-lg p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">📸 Closest Moment</p>
              <p className="text-sm text-white font-body">
                {rivalry.biggestMoment.season && <>{rivalry.biggestMoment.season} </>}
                Week {rivalry.biggestMoment.week}
                {rivalry.biggestMoment.cup && <> · <CupBadge cupKey={rivalry.biggestMoment.cup} /></>}
                {' '} — {rivalry.biggestMoment.scoreA.toFixed(1)} vs {rivalry.biggestMoment.scoreB.toFixed(1)}
                <span className="text-yellow-400 ml-1">({rivalry.smallestMargin.toFixed(1)} pts)</span>
              </p>
            </div>
          )}

          {/* Match History */}
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">📋 Match History</p>
            <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
              {rivalry.matchups.map((m, i) => {
                const wonA = m.scoreA > m.scoreB;
                const margin = Math.abs(m.scoreA - m.scoreB);
                return (
                  <div key={i} className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition text-xs">
                    <div className="flex items-center gap-2">
                      {m.season && <span className="text-gray-600 text-[10px]">{m.season}</span>}
                      {m.cup && <CupBadge cupKey={m.cup} />}
                      <span className="text-gray-500">Wk {m.week}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={wonA ? 'text-green-400 font-bold' : 'text-gray-400'}>{m.scoreA.toFixed(1)}</span>
                      <span className="text-gray-600">-</span>
                      <span className={!wonA ? 'text-green-400 font-bold' : 'text-gray-400'}>{m.scoreB.toFixed(1)}</span>
                      {margin < 5 && <span className="text-[10px] text-yellow-500">📸</span>}
                      {margin > 40 && <span className="text-[10px] text-red-500">💥</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RivalryIndex() {
  const { play } = useSound();
  const allTime = useAllTimeStats();
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [filter, setFilter] = useState('all'); // all | heated | balanced | lopsided

  const h2h = allTime.data?.h2h;

  const allRivalries = useMemo(() => {
    if (!h2h) return [];
    return computeRivalries(h2h);
  }, [h2h]);

  // Dynamic thresholds — adapt to the actual data so filters are never empty
  const thresholds = useMemo(() => {
    if (allRivalries.length === 0) return { heated: 60, balanced: 0.6, lopsidedBal: 0.3, lopsidedGames: 3 };
    const scores = allRivalries.map(r => r.dramaScore).sort((a, b) => b - a);
    // "Heated" = top ~25% of drama scores (at least show something)
    const heatedCut = scores[Math.max(0, Math.floor(scores.length * 0.25) - 1)] || scores[0];
    return { heated: Math.max(heatedCut, 1), balanced: 0.4, lopsidedBal: 0.35, lopsidedGames: 2 };
  }, [allRivalries]);

  const filtered = useMemo(() => {
    switch (filter) {
      case 'heated': return allRivalries.filter(r => r.dramaScore >= thresholds.heated);
      case 'balanced': return allRivalries.filter(r => r.balance >= thresholds.balanced);
      case 'lopsided': return allRivalries.filter(r => r.balance < thresholds.lopsidedBal && r.totalGames >= thresholds.lopsidedGames);
      default: return allRivalries;
    }
  }, [allRivalries, filter, thresholds]);

  // Top rivalry stats
  const topStats = useMemo(() => {
    if (allRivalries.length === 0) return null;
    const mostGames = [...allRivalries].sort((a, b) => b.totalGames - a.totalGames)[0];
    const mostPhotoFinishes = [...allRivalries].sort((a, b) => b.photoFinishes - a.photoFinishes)[0];
    const mostBalanced = [...allRivalries].filter(r => r.totalGames >= 3).sort((a, b) => b.balance - a.balance)[0];
    return { mostGames, mostPhotoFinishes, mostBalanced };
  }, [allRivalries]);

  if (allTime.loading || !allTime.data) return <LoadingSpinner text="Loading all-time rivalry history..." />;
  if (allTime.error) return <div className="text-center py-16 text-red-400">Error: {allTime.error}</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">⚔️ RIVALRY INDEX</h1>
        <p className="text-sm text-gray-400 font-body">All-time rivalries ranked by drama, intensity, and history</p>
      </div>

      {/* KPI Rail */}
      {topStats && (
        <div className="flex justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center min-w-[140px]">
            <p className="text-lg mb-0.5">🏟️</p>
            <p className="font-display text-sm text-white">{topStats.mostGames.charA} vs {topStats.mostGames.charB}</p>
            <p className="text-[10px] text-gray-400">Most Matchups ({topStats.mostGames.totalGames})</p>
          </div>
          {topStats.mostPhotoFinishes.photoFinishes > 0 && (
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center min-w-[140px]">
              <p className="text-lg mb-0.5">📸</p>
              <p className="font-display text-sm text-white">{topStats.mostPhotoFinishes.charA} vs {topStats.mostPhotoFinishes.charB}</p>
              <p className="text-[10px] text-gray-400">{topStats.mostPhotoFinishes.photoFinishes} Photo Finishes</p>
            </div>
          )}
          {topStats.mostBalanced && (
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center min-w-[140px]">
              <p className="text-lg mb-0.5">⚖️</p>
              <p className="font-display text-sm text-white">{topStats.mostBalanced.charA} vs {topStats.mostBalanced.charB}</p>
              <p className="text-[10px] text-gray-400">Most Balanced</p>
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="flex justify-center gap-2 flex-wrap">
        {[
          { key: 'all', label: '🏆 All Rivalries' },
          { key: 'heated', label: '🔥 Heated' },
          { key: 'balanced', label: '⚖️ Balanced' },
          { key: 'lopsided', label: '💪 Lopsided' },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => { play('coin'); setFilter(f.key); setExpandedIdx(null); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filter === f.key
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-center text-xs text-gray-500">{filtered.length} rivalr{filtered.length === 1 ? 'y' : 'ies'}</p>

      {/* Rivalry Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🤷</p>
          <p className="font-display text-lg text-gray-400">No rivalries match this filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rivalry, i) => (
            <RivalryCard
              key={`${rivalry.idA}-${rivalry.idB}`}
              rivalry={rivalry}
              expanded={expandedIdx === i}
              onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
