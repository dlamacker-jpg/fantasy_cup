import { useState, useMemo } from 'react';
import { useSound } from '../../hooks/useSoundEffects';
import { LEAGUE_META, OWNERS, DEPARTED_OWNER_IDS } from '../../data/leagueConfig';
import CharacterBadge from '../CharacterBadge';

/**
 * StackingAnalysis — detects QB+WR/TE stacks from same NFL team across a manager's cups.
 * A "stack" = owning a QB and at least one pass catcher (WR/TE) from the same NFL team.
 */
export default function StackingAnalysis({ allPlayers }) {
  const { play } = useSound();
  const [selectedManager, setSelectedManager] = useState(null);

  const managerStacks = useMemo(() => {
    if (!allPlayers) return [];

    // Build per-manager player list with cup info
    const managers = {};
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = { character: info.character, name: info.name, players: [], stacks: [] };
    }

    for (const p of allPlayers) {
      if (!p.ownersByCup || p.ownersByCup.length === 0) continue;
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }
      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        managers[character].players.push({
          playerId: p.playerId,
          name: p.name,
          position: p.position,
          team: p.team,
          totalPts: p.totalPts,
          avgPts: p.avgPts,
          cups,
        });
      }
    }

    // Find stacks per manager
    for (const m of Object.values(managers)) {
      const byTeam = {};
      for (const p of m.players) {
        if (!p.team || p.team === 'FA') continue;
        if (!byTeam[p.team]) byTeam[p.team] = [];
        byTeam[p.team].push(p);
      }

      for (const [team, teamPlayers] of Object.entries(byTeam)) {
        const qbs = teamPlayers.filter(p => p.position === 'QB');
        const catchers = teamPlayers.filter(p => p.position === 'WR' || p.position === 'TE');
        if (qbs.length === 0 || catchers.length === 0) continue;

        // Each QB+catcher pair is a stack
        for (const qb of qbs) {
          for (const catcher of catchers) {
            // Check if they share any cups (correlated in same lineup)
            const sharedCups = qb.cups.filter(c => catcher.cups.includes(c));
            const combinedPts = qb.totalPts + catcher.totalPts;
            m.stacks.push({
              team,
              qb,
              catcher,
              sharedCups,
              separateCups: sharedCups.length === 0,
              combinedPts,
              correlation: sharedCups.length > 0 ? 'correlated' : 'diversified',
            });
          }
        }
      }
      m.stacks.sort((a, b) => b.combinedPts - a.combinedPts);
    }

    return Object.values(managers)
      .filter(m => m.stacks.length > 0)
      .sort((a, b) => b.stacks.length - a.stacks.length);
  }, [allPlayers]);

  const selected = selectedManager ? managerStacks.find(m => m.character === selectedManager) : null;

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-2xl font-display text-mk-gold">
            {managerStacks.reduce((s, m) => s + m.stacks.filter(st => st.sharedCups.length > 0).length, 0)}
          </p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Correlated Stacks</p>
          <p className="text-[8px] text-gray-600 mt-0.5">Same QB+WR/TE in same cup</p>
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-2xl font-display text-blue-400">
            {managerStacks.reduce((s, m) => s + m.stacks.filter(st => st.sharedCups.length === 0).length, 0)}
          </p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Diversified Stacks</p>
          <p className="text-[8px] text-gray-600 mt-0.5">QB in one cup, target in another</p>
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-2xl font-display text-white">
            {managerStacks.reduce((s, m) => s + m.stacks.length, 0)}
          </p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Total Stacks</p>
          <p className="text-[8px] text-gray-600 mt-0.5">All QB+pass-catcher pairs</p>
        </div>
      </div>

      {/* Manager selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {managerStacks.map(m => {
          const correlated = m.stacks.filter(s => s.sharedCups.length > 0).length;
          return (
            <button
              key={m.character}
              onClick={() => { setSelectedManager(selectedManager === m.character ? null : m.character); play('tab'); }}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition ${
                selectedManager === m.character
                  ? 'bg-mk-blue/20 border-mk-blue/40 shadow-lg shadow-mk-blue/10'
                  : 'bg-mk-dark border-white/10 hover:border-white/20'
              }`}
            >
              <CharacterBadge character={m.character} size="md" />
              <span className="text-xs text-white font-semibold">{m.character}</span>
              <div className="flex gap-1">
                {correlated > 0 && <span className="text-[9px] font-bold text-mk-gold bg-mk-gold/10 px-1 rounded">{correlated} corr</span>}
                <span className="text-[9px] font-bold text-gray-400 bg-gray-500/10 px-1 rounded">{m.stacks.length} total</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stack detail */}
      {selected && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CharacterBadge character={selected.character} size="sm" />
            <div>
              <h3 className="text-white font-bold text-sm">{selected.character}'s Stacks</h3>
              <p className="text-[10px] text-gray-500">{selected.stacks.length} QB+pass-catcher combinations</p>
            </div>
          </div>

          <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
            <div className="grid grid-cols-[4rem_1fr_1fr_5rem_auto] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
              <span>Team</span>
              <span>QB</span>
              <span>Target</span>
              <span>Pts</span>
              <span>Type</span>
            </div>

            {selected.stacks.map((s, i) => (
              <div key={i} className="grid grid-cols-[4rem_1fr_1fr_5rem_auto] gap-2 px-4 py-3 border-b border-white/5 items-center hover:bg-white/[0.03] transition">
                <span className="text-xs text-white font-bold">{s.team}</span>
                <div className="min-w-0">
                  <p className="text-xs text-white font-semibold truncate">{s.qb.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[9px] text-red-400 bg-red-500/10 px-1 rounded border border-red-500/20 font-bold">QB</span>
                    <span className="text-[9px] text-gray-500">{s.qb.totalPts.toFixed(1)} pts</span>
                    <div className="flex gap-0.5">
                      {s.qb.cups.map(c => <span key={c} className="text-[10px]">{LEAGUE_META[c]?.emoji}</span>)}
                    </div>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-white font-semibold truncate">{s.catcher.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-[9px] font-bold px-1 rounded border ${
                      s.catcher.position === 'WR' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20' : 'text-purple-400 bg-purple-500/10 border-purple-500/20'
                    }`}>{s.catcher.position}</span>
                    <span className="text-[9px] text-gray-500">{s.catcher.totalPts.toFixed(1)} pts</span>
                    <div className="flex gap-0.5">
                      {s.catcher.cups.map(c => <span key={c} className="text-[10px]">{LEAGUE_META[c]?.emoji}</span>)}
                    </div>
                  </div>
                </div>
                <span className="text-sm text-white font-bold">{s.combinedPts.toFixed(1)}</span>
                <div className="flex flex-col items-end gap-0.5">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                    s.correlation === 'correlated'
                      ? 'text-mk-gold bg-mk-gold/10 border border-mk-gold/20'
                      : 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  }`}>
                    {s.correlation === 'correlated' ? '⚡ Correlated' : '🔀 Diversified'}
                  </span>
                  {s.sharedCups.length > 0 && (
                    <span className="text-[8px] text-gray-500">
                      Same cup: {s.sharedCups.map(c => LEAGUE_META[c]?.emoji).join(' ')}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!selected && managerStacks.length > 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Select a manager to see their QB+pass-catcher stacks
        </div>
      )}

      <p className="text-center text-[10px] text-gray-600">
        Correlated stacks (same cup) amplify variance — boom weeks are huge, bust weeks hurt everywhere.
        Diversified stacks spread the risk across cups.
      </p>
    </div>
  );
}
