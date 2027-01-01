import { useState, useMemo } from 'react';
import { useSound } from '../hooks/useSoundEffects';
import { usePlayerPerformances } from '../hooks/usePlayerPerformances';
import { LEAGUE_META } from '../data/leagueConfig';
import CharacterBadge from './CharacterBadge';

// ─── Position badge ───
const POS_COLORS = {
  QB:  'bg-red-500/20 text-red-400 border-red-500/30',
  RB:  'bg-green-500/20 text-green-400 border-green-500/30',
  WR:  'bg-blue-500/20 text-blue-400 border-blue-500/30',
  TE:  'bg-purple-500/20 text-purple-400 border-purple-500/30',
  K:   'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  DEF: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};

function PosBadge({ pos }) {
  const cls = POS_COLORS[pos] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${cls}`}>
      {pos}
    </span>
  );
}

// ─── Cup pill ───
function CupPill({ cupKey }) {
  const meta = LEAGUE_META[cupKey];
  return (
    <span className="inline-flex items-center gap-1 text-[10px] text-gray-400 bg-white/5 rounded px-1.5 py-0.5">
      <span>{meta?.emoji}</span>
      <span className="hidden sm:inline">{meta?.name?.replace(' Cup', '')}</span>
    </span>
  );
}

// ─── Shares badge ───
function SharesBadge({ count }) {
  const cls = count >= 3 ? 'bg-mk-gold/20 text-mk-gold border-mk-gold/30' :
              count >= 2 ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
              count >= 1 ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
              'bg-gray-800/50 text-gray-600 border-gray-700/30';
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${cls}`}>
      {count}x
    </span>
  );
}

// ─── Points Breakdown (position bars + player ranking) ───
function PointsBreakdown({ players }) {
  const { play } = useSound();
  const [view, setView] = useState('position');

  const posBreakdown = useMemo(() => {
    const byPos = {};
    let total = 0;
    for (const p of players) {
      const pos = p.position || 'OTHER';
      if (!byPos[pos]) byPos[pos] = { pos, pts: 0, count: 0, players: [] };
      byPos[pos].pts += p.totalPts;
      byPos[pos].count++;
      byPos[pos].players.push(p);
      total += p.totalPts;
    }
    for (const group of Object.values(byPos)) {
      group.players.sort((a, b) => b.totalPts - a.totalPts);
      group.pct = total > 0 ? (group.pts / total) * 100 : 0;
    }
    return { groups: Object.values(byPos).sort((a, b) => b.pts - a.pts), total };
  }, [players]);

  const topPlayers = useMemo(() => {
    return [...players].sort((a, b) => b.totalPts - a.totalPts).slice(0, 15);
  }, [players]);

  const maxPts = topPlayers.length > 0 ? topPlayers[0].totalPts : 1;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Points Breakdown</p>
        <div className="flex gap-1 bg-black/30 rounded-lg border border-white/10 p-0.5">
          {[
            { key: 'position', label: 'By Position' },
            { key: 'player', label: 'By Player' },
          ].map(v => (
            <button
              key={v.key}
              onClick={() => { setView(v.key); play('click'); }}
              className={`px-2 py-1 rounded text-[10px] font-bold transition ${
                view === v.key ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'position' ? (
        <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
          {posBreakdown.groups.map(g => {
            const color = POS_COLORS[g.pos]?.split(' ')[1] || 'text-gray-400';
            const barColor = g.pos === 'QB' ? 'bg-red-500' :
                             g.pos === 'RB' ? 'bg-green-500' :
                             g.pos === 'WR' ? 'bg-blue-500' :
                             g.pos === 'TE' ? 'bg-purple-500' :
                             g.pos === 'K' ? 'bg-yellow-500' :
                             g.pos === 'DEF' ? 'bg-orange-500' : 'bg-gray-500';
            return (
              <div key={g.pos} className="px-4 py-3 border-b border-white/5 last:border-0">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <PosBadge pos={g.pos} />
                    <span className="text-xs text-gray-400">{g.count} player{g.count !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-white font-bold">{g.pts.toFixed(1)}</span>
                    <span className={`text-[10px] font-bold ${color}`}>{g.pct.toFixed(1)}%</span>
                  </div>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${barColor} rounded-full transition-all duration-500`} style={{ width: `${g.pct}%` }} />
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5">
                  {g.players.slice(0, 3).map(p => (
                    <span key={p.playerId} className="text-[10px] text-gray-500">
                      {p.name.split(' ').pop()} <span className="text-gray-600">{p.totalPts.toFixed(1)}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="px-4 py-2.5 bg-white/[0.02] flex items-center justify-between">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Total</span>
            <span className="text-sm text-white font-bold">{posBreakdown.total.toFixed(1)} pts</span>
          </div>
        </div>
      ) : (
        <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
          <div className="grid grid-cols-[1.5rem_1fr_3rem_5rem_auto] gap-2 px-4 py-2 border-b border-white/10 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
            <span>#</span>
            <span>Player</span>
            <span>Pos</span>
            <span className="text-right">Points</span>
            <span className="text-right">Share</span>
          </div>
          {topPlayers.map((p, i) => {
            const pctOfTotal = posBreakdown.total > 0 ? (p.totalPts / posBreakdown.total) * 100 : 0;
            const barWidth = maxPts > 0 ? (p.totalPts / maxPts) * 100 : 0;
            return (
              <div key={p.playerId} className="relative px-4 py-2 border-b border-white/5 last:border-0">
                <div className="absolute inset-y-0 left-0 bg-white/[0.02] transition-all duration-500" style={{ width: `${barWidth}%` }} />
                <div className="relative grid grid-cols-[1.5rem_1fr_3rem_5rem_auto] gap-2 items-center">
                  <span className="text-[10px] text-gray-600 font-bold">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-xs text-white font-semibold truncate">{p.name}</p>
                    <p className="text-[9px] text-gray-500">{p.team}</p>
                  </div>
                  <PosBadge pos={p.position} />
                  <span className="text-xs text-white font-bold text-right">{p.totalPts.toFixed(1)}</span>
                  <span className="text-[10px] text-gray-400 font-medium text-right w-10">{pctOfTotal.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
          <div className="px-4 py-2.5 bg-white/[0.02] flex items-center justify-between">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Top {topPlayers.length} of {players.length} players</span>
            <span className="text-sm text-white font-bold">{posBreakdown.total.toFixed(1)} pts</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * ManagerExposure — shows a manager's cross-cup ownership exposure.
 * Used on RacerPage and in MyRostersTab.
 *
 * @param {{ cupData: object, character: string }} props
 *   - cupData: sleeper.data.cupData
 *   - character: the manager's character name (e.g. "Mario")
 */
export default function ManagerExposure({ cupData, character }) {
  const { play } = useSound();
  const { loading, allPlayers } = usePlayerPerformances(cupData);
  const [sharesFilter, setSharesFilter] = useState('multi');

  // Build this manager's player list from allPlayers ownership data
  const managerPlayers = useMemo(() => {
    if (!allPlayers || !character) return { all: [], multi: [], three: [] };
    const all = [];
    const multi = [];
    const three = [];

    for (const p of allPlayers) {
      if (!p.ownersByCup || p.ownersByCup.length === 0) continue;

      // Find cups where THIS character owns the player
      const myCups = p.ownersByCup.filter(o => o.character === character).map(o => o.cupKey);
      if (myCups.length === 0) continue;

      const entry = {
        playerId: p.playerId,
        name: p.name,
        position: p.position,
        team: p.team,
        totalPts: p.totalPts,
        avgPts: p.avgPts,
        cups: myCups,
        cupCount: myCups.length,
      };
      all.push(entry);
      if (myCups.length >= 2) multi.push(entry);
      if (myCups.length >= 3) three.push(entry);
    }

    all.sort((a, b) => b.cupCount - a.cupCount || b.totalPts - a.totalPts);
    multi.sort((a, b) => b.cupCount - a.cupCount || b.totalPts - a.totalPts);

    return { all, multi, three };
  }, [allPlayers, character]);

  if (loading) return <p className="text-gray-500 text-sm text-center py-4">Loading exposure data...</p>;
  if (managerPlayers.all.length === 0) return null;

  const displayList = sharesFilter === 'multi' ? managerPlayers.multi : managerPlayers.all;

  return (
    <div className="space-y-3">
      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-xl font-display text-mk-gold">{managerPlayers.three.length}</p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">3-Cup Players</p>
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-xl font-display text-blue-400">{managerPlayers.multi.filter(p => p.cupCount === 2).length}</p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">2-Cup Players</p>
        </div>
        <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
          <p className="text-xl font-display text-gray-400">{managerPlayers.all.filter(p => p.cupCount === 1).length}</p>
          <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">1-Cup Only</p>
        </div>
      </div>

      {/* Points breakdown */}
      <PointsBreakdown players={managerPlayers.all} />

      {/* Player list header */}
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Rostered Players</p>
        <div className="flex gap-1 bg-black/30 rounded-lg border border-white/10 p-0.5">
          <button
            onClick={() => { setSharesFilter('multi'); play('click'); }}
            className={`px-2.5 py-1 rounded text-[10px] font-bold transition ${
              sharesFilter === 'multi' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            Multi-Cup ({managerPlayers.multi.length})
          </button>
          <button
            onClick={() => { setSharesFilter('all'); play('click'); }}
            className={`px-2.5 py-1 rounded text-[10px] font-bold transition ${
              sharesFilter === 'all' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            All ({managerPlayers.all.length})
          </button>
        </div>
      </div>

      {/* Player list */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[1fr_3rem_3rem_5rem_5rem_auto] sm:grid-cols-[1fr_3.5rem_3.5rem_6rem_6rem_auto] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          <span>Player</span>
          <span>Pos</span>
          <span>Own</span>
          <span>Total</span>
          <span>Avg</span>
          <span>Cups</span>
        </div>

        {displayList.length === 0 && (
          <div className="px-4 py-6 text-center text-gray-500 text-sm">
            {sharesFilter === 'multi' ? 'No multi-cup players' : 'No players'}
          </div>
        )}

        {displayList.map(p => (
          <div
            key={p.playerId}
            className="grid grid-cols-[1fr_3rem_3rem_5rem_5rem_auto] sm:grid-cols-[1fr_3.5rem_3.5rem_6rem_6rem_auto] gap-2 px-4 py-2.5 border-b border-white/5 items-center hover:bg-white/[0.03] transition"
          >
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{p.name}</p>
              <p className="text-[10px] text-gray-500">{p.team}</p>
            </div>
            <PosBadge pos={p.position} />
            <SharesBadge count={p.cupCount} />
            <span className="text-sm text-white font-bold">{p.totalPts.toFixed(1)}</span>
            <span className="text-xs text-gray-300">{p.avgPts.toFixed(1)}</span>
            <div className="flex gap-1">
              {p.cups.map(c => <CupPill key={c} cupKey={c} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
