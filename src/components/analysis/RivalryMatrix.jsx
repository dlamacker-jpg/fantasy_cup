import { useMemo } from 'react';
import { OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

/**
 * RivalryMatrix — cohort-style heatmap showing roster overlap %
 * between every pair of managers. High overlap = natural rival.
 */
export default function RivalryMatrix({ allPlayers }) {
  const { matrix, managers, topRivalries } = useMemo(() => {
    if (!allPlayers) return { matrix: {}, managers: [], topRivalries: [] };

    // Build per-manager player sets
    const mgrs = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      mgrs[info.character] = new Set();
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const chars = new Set();
      for (const o of p.ownersByCup) chars.add(o.character);
      for (const c of chars) {
        if (mgrs[c]) mgrs[c].add(p.playerId);
      }
    }

    const charList = Object.keys(mgrs).sort();
    const mat = {};
    const rivalries = [];

    for (const a of charList) {
      mat[a] = {};
      for (const b of charList) {
        if (a === b) { mat[a][b] = { overlap: 100, shared: mgrs[a].size, union: mgrs[a].size }; continue; }
        const shared = [...mgrs[a]].filter(pid => mgrs[b].has(pid)).length;
        const union = new Set([...mgrs[a], ...mgrs[b]]).size;
        const overlap = union > 0 ? (shared / union) * 100 : 0;
        mat[a][b] = { overlap, shared, union };

        // Track top rivalries (only add once per pair)
        if (a < b) {
          rivalries.push({ a, b, overlap, shared });
        }
      }
    }

    rivalries.sort((x, y) => y.overlap - x.overlap);

    return { matrix: mat, managers: charList, topRivalries: rivalries.slice(0, 5) };
  }, [allPlayers]);

  function cellBg(pct) {
    if (pct >= 30) return 'bg-red-500/40 text-white';
    if (pct >= 20) return 'bg-orange-500/30 text-orange-200';
    if (pct >= 15) return 'bg-yellow-500/20 text-yellow-300';
    if (pct >= 10) return 'bg-blue-500/15 text-blue-300';
    if (pct > 0) return 'bg-white/[0.04] text-gray-400';
    return 'bg-white/[0.01] text-gray-700';
  }

  if (managers.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Top rivalries */}
      <div className="bg-mk-dark rounded-xl border border-white/10 p-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">🔥 Top Rivalries (highest roster overlap)</p>
        <div className="space-y-2">
          {topRivalries.map(({ a, b, overlap, shared }, i) => (
            <div key={`${a}-${b}`} className="flex items-center gap-3 p-2 rounded-lg bg-black/20">
              <span className={`text-xs font-bold w-5 ${i === 0 ? 'text-mk-gold' : 'text-gray-500'}`}>{i + 1}</span>
              <div className="flex items-center gap-1.5">
                <CharacterBadge character={a} size="xs" />
                <span className="text-xs text-white font-medium">{a}</span>
              </div>
              <span className="text-[10px] text-gray-500">vs</span>
              <div className="flex items-center gap-1.5">
                <CharacterBadge character={b} size="xs" />
                <span className="text-xs text-white font-medium">{b}</span>
              </div>
              <div className="flex-1 flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500/60 rounded-full" style={{ width: `${overlap}%` }} />
                </div>
                <span className="text-xs text-white font-bold">{overlap.toFixed(0)}%</span>
              </div>
              <span className="text-[9px] text-gray-500">{shared} shared</span>
            </div>
          ))}
        </div>
      </div>

      {/* Heatmap matrix */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-x-auto">
        <table className="w-full" style={{ minWidth: `${managers.length * 52 + 100}px` }}>
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-2 py-2 w-24" />
              {managers.map(char => (
                <th key={char} className="px-0.5 py-2 text-center">
                  <div className="flex flex-col items-center gap-0.5">
                    <CharacterBadge character={char} size="xs" />
                    <span className="text-[7px] text-gray-500 font-medium" style={{ writingMode: 'horizontal-tb' }}>
                      {char.length > 6 ? char.slice(0, 5) + '…' : char}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {managers.map(row => (
              <tr key={row} className="border-b border-white/5">
                <td className="px-2 py-1.5">
                  <div className="flex items-center gap-1">
                    <CharacterBadge character={row} size="xs" />
                    <span className="text-[9px] text-white font-medium truncate">{row}</span>
                  </div>
                </td>
                {managers.map(col => {
                  const { overlap, shared } = matrix[row]?.[col] || { overlap: 0, shared: 0 };
                  const isSelf = row === col;
                  return (
                    <td key={col} className="px-0.5 py-1.5">
                      <div
                        className={`h-9 w-full rounded flex items-center justify-center text-[10px] font-bold ${
                          isSelf ? 'bg-white/[0.08] text-gray-500' : cellBg(overlap)
                        }`}
                        title={isSelf ? `${row}: ${shared} total players` : `${row} vs ${col}: ${shared} shared players (${overlap.toFixed(1)}% overlap)`}
                      >
                        {isSelf ? '—' : overlap >= 1 ? `${overlap.toFixed(0)}` : ''}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 text-[10px] text-gray-500">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/40" /> 30%+</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-500/30" /> 20-30%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500/20" /> 15-20%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500/15" /> 10-15%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-white/[0.04]" /> &lt;10%</span>
      </div>
      <p className="text-center text-[10px] text-gray-600">
        Jaccard overlap: shared players ÷ total unique players between two managers. Higher = more correlated outcomes in H2H matchups.
      </p>
    </div>
  );
}
