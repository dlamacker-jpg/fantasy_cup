import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { LEAGUE_META, OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

const POS_COLORS = {
  QB: 'text-red-400', RB: 'text-green-400', WR: 'text-blue-400',
  TE: 'text-purple-400', K: 'text-yellow-400', DEF: 'text-orange-400',
};

/**
 * RosterOverlap — side-by-side comparison of two managers' rosters across all 3 cups.
 * Shows shared players, unique edges, and overlap percentage.
 */
export default function RosterOverlap({ allPlayers }) {
  const { play } = useSound();
  const [managerA, setManagerA] = useState(null);
  const [managerB, setManagerB] = useState(null);

  const activeManagers = useMemo(() => {
    const list = [];
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      list.push(info.character);
    }
    return list.sort();
  }, []);

  // Build per-manager player sets
  const managerPlayers = useMemo(() => {
    if (!allPlayers) return {};
    const managers = {};
    for (const char of activeManagers) managers[char] = new Map();

    for (const p of allPlayers) {
      if (!p.ownersByCup) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        managers[character].set(p.playerId, { ...p, myCups: cups });
      }
    }
    return managers;
  }, [allPlayers, activeManagers]);

  const comparison = useMemo(() => {
    if (!managerA || !managerB || managerA === managerB) return null;
    const aPlayers = managerPlayers[managerA] || new Map();
    const bPlayers = managerPlayers[managerB] || new Map();

    const shared = [];
    const uniqueA = [];
    const uniqueB = [];

    for (const [pid, p] of aPlayers) {
      if (bPlayers.has(pid)) {
        const bp = bPlayers.get(pid);
        shared.push({ ...p, cupsA: p.myCups, cupsB: bp.myCups });
      } else {
        uniqueA.push(p);
      }
    }
    for (const [pid, p] of bPlayers) {
      if (!aPlayers.has(pid)) uniqueB.push(p);
    }

    shared.sort((a, b) => b.totalPts - a.totalPts);
    uniqueA.sort((a, b) => b.totalPts - a.totalPts);
    uniqueB.sort((a, b) => b.totalPts - a.totalPts);

    const totalUnion = new Set([...aPlayers.keys(), ...bPlayers.keys()]).size;
    const overlapPct = totalUnion > 0 ? (shared.length / totalUnion) * 100 : 0;
    const sharedPts = shared.reduce((s, p) => s + p.totalPts, 0);
    const uniqueAPts = uniqueA.reduce((s, p) => s + p.totalPts, 0);
    const uniqueBPts = uniqueB.reduce((s, p) => s + p.totalPts, 0);

    return { shared, uniqueA, uniqueB, overlapPct, sharedPts, uniqueAPts, uniqueBPts };
  }, [managerA, managerB, managerPlayers]);

  return (
    <div className="space-y-4">
      {/* Manager selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: 'Manager A', value: managerA, setter: setManagerA, color: 'mk-blue' },
          { label: 'Manager B', value: managerB, setter: setManagerB, color: 'purple-500' },
        ].map(({ label, value, setter, color }) => (
          <div key={label}>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2">{label}</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {activeManagers.map(char => (
                <button
                  key={char}
                  onClick={() => { setter(value === char ? null : char); play('click'); }}
                  disabled={(label === 'Manager A' && char === managerB) || (label === 'Manager B' && char === managerA)}
                  className={`flex items-center gap-1.5 p-2 rounded-lg border text-left transition ${
                    value === char
                      ? `bg-${color}/20 border-${color}/40`
                      : char === managerA || char === managerB
                        ? 'opacity-30 cursor-not-allowed bg-mk-dark border-white/5'
                        : 'bg-mk-dark border-white/10 hover:border-white/20'
                  }`}
                >
                  <CharacterBadge character={char} size="xs" />
                  <span className="text-[10px] text-white font-medium truncate">{char}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Comparison */}
      {comparison && (
        <div className="space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-2xl font-display text-mk-gold">{comparison.overlapPct.toFixed(0)}%</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Roster Overlap</p>
            </div>
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-2xl font-display text-white">{comparison.shared.length}</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Shared Players</p>
            </div>
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-2xl font-display text-gray-400">{comparison.sharedPts.toFixed(0)}</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Shared Pts (cancel out)</p>
            </div>
          </div>

          {/* Overlap bar */}
          <div className="bg-mk-dark rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between text-[10px] text-gray-400 mb-2">
              <span>{managerA} unique ({comparison.uniqueA.length})</span>
              <span>Shared ({comparison.shared.length})</span>
              <span>{managerB} unique ({comparison.uniqueB.length})</span>
            </div>
            <div className="flex h-4 rounded-full overflow-hidden">
              <div className="bg-mk-blue transition-all" style={{ width: `${comparison.uniqueA.length / (comparison.uniqueA.length + comparison.shared.length + comparison.uniqueB.length) * 100}%` }} />
              <div className="bg-mk-gold/60 transition-all" style={{ width: `${comparison.shared.length / (comparison.uniqueA.length + comparison.shared.length + comparison.uniqueB.length) * 100}%` }} />
              <div className="bg-purple-500 transition-all" style={{ width: `${comparison.uniqueB.length / (comparison.uniqueA.length + comparison.shared.length + comparison.uniqueB.length) * 100}%` }} />
            </div>
          </div>

          {/* Three columns: unique A, shared, unique B */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Unique A */}
            <div>
              <p className="text-[10px] font-bold text-mk-blue uppercase tracking-wider mb-2">
                {managerA}'s Edge ({comparison.uniqueA.length} · {comparison.uniqueAPts.toFixed(0)} pts)
              </p>
              <div className="bg-mk-dark rounded-xl border border-mk-blue/20 overflow-hidden max-h-80 overflow-y-auto scrollbar-thin">
                {comparison.uniqueA.slice(0, 20).map(p => (
                  <div key={p.playerId} className="flex items-center justify-between px-3 py-2 border-b border-white/5">
                    <div className="min-w-0">
                      <p className="text-xs text-white font-medium truncate">{p.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={`text-[9px] font-bold ${POS_COLORS[p.position] || 'text-gray-400'}`}>{p.position}</span>
                        <span className="text-[9px] text-gray-600">{p.team}</span>
                        <div className="flex gap-0.5">{p.myCups.map(c => <span key={c} className="text-[9px]">{LEAGUE_META[c]?.emoji}</span>)}</div>
                      </div>
                    </div>
                    <span className="text-xs text-white font-bold">{p.totalPts.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared */}
            <div>
              <p className="text-[10px] font-bold text-mk-gold uppercase tracking-wider mb-2">
                Shared ({comparison.shared.length} · {comparison.sharedPts.toFixed(0)} pts)
              </p>
              <div className="bg-mk-dark rounded-xl border border-mk-gold/20 overflow-hidden max-h-80 overflow-y-auto scrollbar-thin">
                {comparison.shared.slice(0, 20).map(p => (
                  <div key={p.playerId} className="flex items-center justify-between px-3 py-2 border-b border-white/5">
                    <div className="min-w-0">
                      <p className="text-xs text-white font-medium truncate">{p.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={`text-[9px] font-bold ${POS_COLORS[p.position] || 'text-gray-400'}`}>{p.position}</span>
                        <span className="text-[9px] text-gray-600">{p.team}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[8px] text-mk-blue">{p.cupsA.map(c => LEAGUE_META[c]?.emoji).join('')}</span>
                        <span className="text-[8px] text-gray-600">vs</span>
                        <span className="text-[8px] text-purple-400">{p.cupsB.map(c => LEAGUE_META[c]?.emoji).join('')}</span>
                      </div>
                    </div>
                    <span className="text-xs text-white font-bold">{p.totalPts.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Unique B */}
            <div>
              <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-2">
                {managerB}'s Edge ({comparison.uniqueB.length} · {comparison.uniqueBPts.toFixed(0)} pts)
              </p>
              <div className="bg-mk-dark rounded-xl border border-purple-500/20 overflow-hidden max-h-80 overflow-y-auto scrollbar-thin">
                {comparison.uniqueB.slice(0, 20).map(p => (
                  <div key={p.playerId} className="flex items-center justify-between px-3 py-2 border-b border-white/5">
                    <div className="min-w-0">
                      <p className="text-xs text-white font-medium truncate">{p.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={`text-[9px] font-bold ${POS_COLORS[p.position] || 'text-gray-400'}`}>{p.position}</span>
                        <span className="text-[9px] text-gray-600">{p.team}</span>
                        <div className="flex gap-0.5">{p.myCups.map(c => <span key={c} className="text-[9px]">{LEAGUE_META[c]?.emoji}</span>)}</div>
                      </div>
                    </div>
                    <span className="text-xs text-white font-bold">{p.totalPts.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {!comparison && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Pick two managers above to compare their roster overlap
        </div>
      )}
    </div>
  );
}
