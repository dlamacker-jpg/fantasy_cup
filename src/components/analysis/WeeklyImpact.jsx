import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

/**
 * WeeklyImpact — After each week, break down how much of a manager's points
 * came from 3-cup players vs 2-cup vs 1-cup only. Trend it over the season.
 */
export default function WeeklyImpact({ allPlayers, weeklyTop, weeks }) {
  const { play } = useSound();
  const [selectedManager, setSelectedManager] = useState(null);

  // Build per-manager ownership map (player → cupCount)
  const ownershipMap = useMemo(() => {
    if (!allPlayers) return {};
    const map = {}; // character → { playerId → { cups, cupCount } }

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!map[character]) map[character] = {};
        map[character][p.playerId] = { cups, cupCount: cups.length };
      }
    }
    return map;
  }, [allPlayers]);

  // Build weekly breakdown per manager
  const managerWeekly = useMemo(() => {
    if (!weeklyTop || !weeks || weeks.length === 0) return [];

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        weeklyData: [],
        seasonTotals: { three: 0, two: 0, one: 0, zero: 0, total: 0 },
      };
    }

    for (const week of weeks) {
      const weekPlayers = weeklyTop[week] || [];

      // Accumulate per manager per tier per week
      const weekTotals = {};
      for (const char of Object.keys(managers)) {
        weekTotals[char] = { three: 0, two: 0, one: 0, zero: 0, total: 0 };
      }

      for (const p of weekPlayers) {
        if (!p.ownersByCup) continue;
        const byChar = {};
        for (const o of p.ownersByCup) {
          if (!byChar[o.character]) byChar[o.character] = [];
          byChar[o.character].push(o.cupKey);
        }

        for (const [character, cups] of Object.entries(byChar)) {
          if (!weekTotals[character]) continue;
          const tier = cups.length >= 3 ? 'three' : cups.length === 2 ? 'two' : 'one';
          weekTotals[character][tier] += p.points;
          weekTotals[character].total += p.points;
        }
      }

      for (const [char, totals] of Object.entries(weekTotals)) {
        if (!managers[char]) continue;
        managers[char].weeklyData.push({ week, ...totals });
        managers[char].seasonTotals.three += totals.three;
        managers[char].seasonTotals.two += totals.two;
        managers[char].seasonTotals.one += totals.one;
        managers[char].seasonTotals.total += totals.total;
      }
    }

    return Object.values(managers).sort((a, b) => {
      const aPct = a.seasonTotals.total > 0 ? (a.seasonTotals.three + a.seasonTotals.two) / a.seasonTotals.total : 0;
      const bPct = b.seasonTotals.total > 0 ? (b.seasonTotals.three + b.seasonTotals.two) / b.seasonTotals.total : 0;
      return bPct - aPct;
    });
  }, [weeklyTop, weeks]);

  const selected = selectedManager ? managerWeekly.find(m => m.character === selectedManager) : null;

  return (
    <div className="space-y-4">
      {/* Leaderboard: multi-cup pts % */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-white/10">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Multi-Cup Points Concentration</p>
          <p className="text-[9px] text-gray-600 mt-0.5">% of total player points from 2+ cup players — higher = more correlated exposure</p>
        </div>
        {managerWeekly.map((m, i) => {
          const multiPct = m.seasonTotals.total > 0
            ? ((m.seasonTotals.three + m.seasonTotals.two) / m.seasonTotals.total) * 100 : 0;
          const threePct = m.seasonTotals.total > 0
            ? (m.seasonTotals.three / m.seasonTotals.total) * 100 : 0;
          return (
            <button
              key={m.character}
              onClick={() => { setSelectedManager(selectedManager === m.character ? null : m.character); play('tab'); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 border-b border-white/5 transition hover:bg-white/[0.03] ${
                selectedManager === m.character ? 'bg-mk-blue/10' : ''
              }`}
            >
              <span className="text-[10px] text-gray-500 font-bold w-5">{i + 1}</span>
              <CharacterBadge character={m.character} size="xs" />
              <span className="text-xs text-white font-semibold w-28 text-left truncate">{m.character}</span>
              <div className="flex-1 flex items-center gap-2">
                <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden flex">
                  <div className="bg-mk-gold h-full transition-all" style={{ width: `${threePct}%` }} title="3-cup" />
                  <div className="bg-blue-500 h-full transition-all" style={{ width: `${multiPct - threePct}%` }} title="2-cup" />
                </div>
                <span className="text-xs text-white font-bold w-12 text-right">{multiPct.toFixed(0)}%</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Weekly trend for selected manager */}
      {selected && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CharacterBadge character={selected.character} size="sm" />
            <div>
              <h3 className="text-white font-bold text-sm">{selected.character} — Weekly Impact</h3>
              <p className="text-[10px] text-gray-500">Points breakdown by ownership tier each week</p>
            </div>
          </div>

          {/* Week-by-week bars */}
          <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
            <div className="grid grid-cols-[3rem_1fr_4rem_4rem_4rem_4rem] gap-2 px-4 py-2 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
              <span>Week</span>
              <span>Distribution</span>
              <span className="text-right text-mk-gold">3x</span>
              <span className="text-right text-blue-400">2x</span>
              <span className="text-right text-gray-400">1x</span>
              <span className="text-right">Total</span>
            </div>
            {selected.weeklyData.map(w => {
              const t = w.total || 1;
              return (
                <div key={w.week} className="grid grid-cols-[3rem_1fr_4rem_4rem_4rem_4rem] gap-2 px-4 py-2 border-b border-white/5 items-center">
                  <span className="text-xs text-gray-400 font-bold">Wk {w.week}</span>
                  <div className="h-4 rounded-full overflow-hidden flex bg-white/5">
                    {w.three > 0 && <div className="bg-mk-gold/70 h-full" style={{ width: `${(w.three / t) * 100}%` }} />}
                    {w.two > 0 && <div className="bg-blue-500/70 h-full" style={{ width: `${(w.two / t) * 100}%` }} />}
                    {w.one > 0 && <div className="bg-gray-500/50 h-full" style={{ width: `${(w.one / t) * 100}%` }} />}
                  </div>
                  <span className="text-[10px] text-mk-gold text-right font-medium">{w.three > 0 ? w.three.toFixed(0) : '—'}</span>
                  <span className="text-[10px] text-blue-400 text-right font-medium">{w.two > 0 ? w.two.toFixed(0) : '—'}</span>
                  <span className="text-[10px] text-gray-400 text-right font-medium">{w.one > 0 ? w.one.toFixed(0) : '—'}</span>
                  <span className="text-xs text-white text-right font-bold">{w.total.toFixed(0)}</span>
                </div>
              );
            })}
            {/* Season total */}
            <div className="grid grid-cols-[3rem_1fr_4rem_4rem_4rem_4rem] gap-2 px-4 py-2.5 bg-white/[0.02]">
              <span className="text-[10px] text-gray-500 font-bold">SZN</span>
              <span />
              <span className="text-[10px] text-mk-gold text-right font-bold">{selected.seasonTotals.three.toFixed(0)}</span>
              <span className="text-[10px] text-blue-400 text-right font-bold">{selected.seasonTotals.two.toFixed(0)}</span>
              <span className="text-[10px] text-gray-400 text-right font-bold">{selected.seasonTotals.one.toFixed(0)}</span>
              <span className="text-xs text-white text-right font-bold">{selected.seasonTotals.total.toFixed(0)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-[10px]">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-mk-gold/70" /> 3-Cup Players</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500/70" /> 2-Cup Players</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gray-500/50" /> 1-Cup Only</span>
      </div>
    </div>
  );
}
