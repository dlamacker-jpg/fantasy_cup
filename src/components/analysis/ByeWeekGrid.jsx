import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { usePlayerDB } from '../../hooks/usePlayerDB';
import { OWNERS, DEPARTED_OWNER_IDS, LEAGUE_META } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

const POS_COLORS = {
  QB: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  RB: { text: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
  WR: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  TE: { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
};

/**
 * ByeWeekGrid — points-weighted bye week exposure analysis.
 * Ranks managers by total avg pts at risk on bye weeks, not headcount.
 * Cells are clickable to reveal player-level detail.
 */
export default function ByeWeekGrid({ allPlayers }) {
  const { play } = useSound();
  const { playerDB } = usePlayerDB();
  const [selected, setSelected] = useState(null); // { character, week }

  const { managerByes, byeWeeks, maxWeekPts, heaviestWeek } = useMemo(() => {
    if (!allPlayers || !playerDB) return { managerByes: [], byeWeeks: [], maxWeekPts: 0, heaviestWeek: null };

    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        weekMap: {},   // week → { players: [], totalPts, multiCupPts, multiCount }
        totalByePts: 0,        // sum of avg pts across ALL bye weeks
        worstWeekPts: 0,       // single worst bye week by pts
        worstWeek: 0,
        dangerWeeks: 0,        // weeks where pts at risk > threshold
      };
    }

    const weekSet = new Set();

    for (const p of allPlayers) {
      if (!p.ownersByCup || p.ownersByCup.length === 0) continue;
      const db = playerDB[p.playerId];
      if (!db?.bye) continue;
      const bye = db.bye;
      weekSet.add(bye);

      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }

      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        if (!managers[character].weekMap[bye]) {
          managers[character].weekMap[bye] = { players: [], totalPts: 0, multiCupPts: 0, multiCount: 0 };
        }
        const entry = managers[character].weekMap[bye];
        entry.players.push({ name: p.name, position: p.position, team: p.team, totalPts: p.totalPts, avgPts: p.avgPts, cups, cupCount: cups.length });
        entry.totalPts += p.avgPts;
        if (cups.length >= 2) {
          entry.multiCupPts += p.avgPts;
          entry.multiCount++;
        }
      }
    }

    // Compute per-manager totals and find max
    let maxPts = 0;
    let heaviest = null;
    for (const m of Object.values(managers)) {
      for (const [weekStr, data] of Object.entries(m.weekMap)) {
        const week = parseInt(weekStr, 10);
        m.totalByePts += data.totalPts;
        if (data.totalPts > m.worstWeekPts) {
          m.worstWeekPts = data.totalPts;
          m.worstWeek = week;
        }
        // "Danger" = a bye week costing 40+ avg pts (meaningful production loss)
        if (data.totalPts >= 40) m.dangerWeeks++;
        if (data.totalPts > maxPts) maxPts = data.totalPts;
        if (!heaviest || data.totalPts > heaviest.pts) {
          heaviest = { character: m.character, week, pts: data.totalPts, players: data.players.length };
        }
      }
    }

    const sortedWeeks = Array.from(weekSet).sort((a, b) => a - b);
    // Sort by total bye pts at risk (points-first ranking)
    const sortedManagers = Object.values(managers).sort((a, b) => b.totalByePts - a.totalByePts);

    return { managerByes: sortedManagers, byeWeeks: sortedWeeks, maxWeekPts: maxPts, heaviestWeek: heaviest };
  }, [allPlayers, playerDB]);

  if (byeWeeks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 text-sm">
        Bye week data not yet available for this season
      </div>
    );
  }

  // Color cell by points severity
  function cellColor(pts, multiCount) {
    if (!pts || pts === 0) return 'bg-white/[0.02] text-gray-700';
    // High-impact thresholds based on actual points leaving
    if (pts >= 80) return 'bg-red-500/30 text-red-300 border-red-500/20';
    if (pts >= 50) return multiCount >= 2 ? 'bg-red-500/20 text-red-400 border-red-500/15' : 'bg-yellow-500/25 text-yellow-300 border-yellow-500/15';
    if (pts >= 30) return 'bg-yellow-500/15 text-yellow-400 border-yellow-500/10';
    if (pts >= 15) return 'bg-white/[0.06] text-gray-300 border-white/10';
    return 'bg-white/[0.03] text-gray-500 border-white/5';
  }

  const isSelected = (char, w) => selected?.character === char && selected?.week === w;

  const handleCellClick = (character, week, data) => {
    if (!data || data.players.length === 0) return;
    if (isSelected(character, week)) {
      setSelected(null);
    } else {
      setSelected({ character, week, data });
    }
    play('tab');
  };

  const detail = selected
    ? managerByes.find(m => m.character === selected.character)?.weekMap[selected.week]
    : null;

  return (
    <div className="space-y-4">
      {/* KPI rail — points-weighted */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-mk-gold" />
            <span className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">Most Exposed</span>
          </div>
          <p className="text-lg font-display text-mk-gold truncate">{managerByes[0]?.character || '—'}</p>
          <p className="text-[8px] text-gray-600 mt-0.5">{managerByes[0]?.totalByePts.toFixed(1) || 0} total avg pts on byes</p>
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">Heaviest Bye</span>
          </div>
          {heaviestWeek ? (
            <>
              <p className="text-2xl font-display text-red-400">{heaviestWeek.pts.toFixed(0)}<span className="text-sm text-gray-500 ml-1">pts</span></p>
              <p className="text-[8px] text-gray-600 mt-0.5">{heaviestWeek.character} · Wk {heaviestWeek.week} · {heaviestWeek.players} players</p>
            </>
          ) : (
            <p className="text-2xl font-display text-gray-600">—</p>
          )}
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">High-Impact Byes</span>
          </div>
          <p className="text-2xl font-display text-white">
            {managerByes.reduce((s, m) => s + m.dangerWeeks, 0)}
          </p>
          <p className="text-[8px] text-gray-600 mt-0.5">Manager-weeks losing 40+ avg pts</p>
        </div>
      </div>

      {/* Heatmap grid */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-3 py-2.5 text-[9px] text-gray-500 font-bold uppercase tracking-wider w-28">Manager</th>
              {byeWeeks.map(w => (
                <th key={w} className="px-1 py-2.5 text-[9px] text-gray-500 font-bold text-center w-14">Wk {w}</th>
              ))}
              <th className="px-3 py-2.5 text-[9px] text-gray-500 font-bold uppercase tracking-wider text-right w-20">Total Pts</th>
            </tr>
          </thead>
          <tbody>
            {managerByes.map(m => (
              <tr key={m.character} className="border-b border-white/5 hover:bg-white/[0.02] transition">
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <CharacterBadge character={m.character} size="xs" />
                    <span className="text-[10px] text-white font-medium truncate">{m.character}</span>
                  </div>
                </td>
                {byeWeeks.map(w => {
                  const data = m.weekMap[w];
                  if (!data || data.players.length === 0) {
                    return <td key={w} className="px-1 py-2"><div className="h-9 rounded bg-white/[0.02]" /></td>;
                  }
                  const active = isSelected(m.character, w);
                  return (
                    <td key={w} className="px-1 py-2">
                      <button
                        onClick={() => handleCellClick(m.character, w, data)}
                        className={`w-full h-9 rounded border flex flex-col items-center justify-center cursor-pointer transition-all ${cellColor(data.totalPts, data.multiCount)} ${
                          active ? 'ring-2 ring-mk-blue ring-offset-1 ring-offset-mk-dark scale-110' : 'hover:scale-105 hover:brightness-125'
                        }`}
                      >
                        <span className="text-[10px] font-bold">{data.totalPts.toFixed(0)}p</span>
                        <span className="text-[7px] opacity-60">{data.players.length} plyr{data.players.length !== 1 ? 's' : ''}</span>
                      </button>
                    </td>
                  );
                })}
                <td className="px-3 py-2 text-right">
                  <div className="flex flex-col items-end gap-0.5">
                    <span className={`text-xs font-bold ${
                      m.totalByePts >= 300 ? 'text-red-400' : m.totalByePts >= 200 ? 'text-yellow-400' : 'text-gray-300'
                    }`}>
                      {m.totalByePts.toFixed(0)}
                    </span>
                    {m.dangerWeeks > 0 && (
                      <span className="text-[8px] font-bold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">
                        {m.dangerWeeks} heavy
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail panel — shown when a cell is clicked */}
      {selected && detail && (
        <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <CharacterBadge character={selected.character} size="sm" />
              <div>
                <h3 className="text-sm text-white font-bold">{selected.character} — Week {selected.week} Bye</h3>
                <p className="text-[10px] text-gray-500">
                  {detail.totalPts.toFixed(1)} avg pts at risk across {detail.players.length} player{detail.players.length !== 1 ? 's' : ''}
                  {detail.multiCount > 0 && (
                    <span className="text-red-400 ml-1">· {detail.multiCupPts.toFixed(1)} pts from multi-cup players</span>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => { setSelected(null); play('click'); }}
              className="text-gray-500 hover:text-white text-xs px-2 py-1 rounded hover:bg-white/5 transition"
            >
              ✕
            </button>
          </div>

          {/* Player list sorted by avg pts (highest impact first) */}
          <div className="divide-y divide-white/5">
            {detail.players
              .sort((a, b) => b.avgPts - a.avgPts)
              .map((p, i) => {
                const posStyle = POS_COLORS[p.position] || { text: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/20' };
                const pctOfTotal = detail.totalPts > 0 ? (p.avgPts / detail.totalPts) * 100 : 0;
                return (
                  <div key={i} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.02] transition">
                    {/* Position badge */}
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${posStyle.text} ${posStyle.bg} ${posStyle.border}`}>
                      {p.position}
                    </span>

                    {/* Player name + team */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white font-semibold truncate">{p.name}</p>
                      <p className="text-[9px] text-gray-500">{p.team}</p>
                    </div>

                    {/* Cup badges */}
                    <div className="flex items-center gap-1">
                      {p.cups.map(c => (
                        <span key={c} className="text-[10px]" title={LEAGUE_META[c]?.name}>
                          {LEAGUE_META[c]?.emoji}
                        </span>
                      ))}
                      {p.cupCount >= 2 && (
                        <span className="text-[8px] font-bold text-mk-gold bg-mk-gold/10 px-1 py-0.5 rounded border border-mk-gold/20 ml-0.5">
                          {p.cupCount}x
                        </span>
                      )}
                    </div>

                    {/* Avg pts + share of impact */}
                    <div className="text-right w-20">
                      <p className="text-xs text-white font-bold">{p.avgPts.toFixed(1)} <span className="text-[8px] text-gray-500 font-normal">avg</span></p>
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-mk-blue/60" style={{ width: `${Math.min(pctOfTotal, 100)}%` }} />
                        </div>
                        <span className="text-[8px] text-gray-500">{pctOfTotal.toFixed(0)}%</span>
                      </div>
                    </div>

                    {/* Season total */}
                    <div className="text-right w-14">
                      <p className="text-xs text-gray-400">{p.totalPts.toFixed(0)}</p>
                      <p className="text-[8px] text-gray-600">season</p>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Summary footer */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-black/20">
            <span className="text-[9px] text-gray-500 uppercase tracking-wider font-bold">Total weekly impact</span>
            <span className="text-sm text-white font-bold">{detail.totalPts.toFixed(1)} <span className="text-[9px] text-gray-500 font-normal">avg pts lost</span></span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/30 border border-red-500/20" /> 80+ pts</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-500/10" /> 30–79 pts</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-white/[0.04] border border-white/5" /> &lt;30 pts</span>
      </div>
      <p className="text-center text-[10px] text-gray-600">
        Click any cell to see which players are on bye. Ranked by avg weekly points lost, not headcount.
      </p>
    </div>
  );
}
