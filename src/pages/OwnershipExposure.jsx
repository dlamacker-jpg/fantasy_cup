import { useState, useMemo } from 'react';
import { useSeason } from '../hooks/SeasonContext';
import { useSound } from '../hooks/useSoundEffects';
import { usePlayerPerformances } from '../hooks/usePlayerPerformances';
import { LEAGUE_META, OWNERS, DEPARTED_OWNER_IDS } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';

// Analysis views
import StackingAnalysis from '../components/analysis/StackingAnalysis';
import RosterOverlap from '../components/analysis/RosterOverlap';
import WeeklyImpact from '../components/analysis/WeeklyImpact';
import UniquenessScore from '../components/analysis/UniquenessScore';
import ByeWeekGrid from '../components/analysis/ByeWeekGrid';
import PositionalRadar from '../components/analysis/PositionalRadar';
import RivalryMatrix from '../components/analysis/RivalryMatrix';
import ConcentrationRisk from '../components/analysis/ConcentrationRisk';
import DraftStyleFingerprint from '../components/analysis/DraftStyleFingerprint';

// ─── Position badge (reused from TopPerformers) ───
const POS_COLORS = {
  QB:  'bg-red-500/20 text-red-400 border-red-500/30',
  RB:  'bg-green-500/20 text-green-400 border-green-500/30',
  WR:  'bg-blue-500/20 text-blue-400 border-blue-500/30',
  TE:  'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

function PosBadge({ pos }) {
  const cls = POS_COLORS[pos] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${cls}`}>
      {pos}
    </span>
  );
}

// ─── Shares badge ───
function SharesBadge({ count, size = 'sm' }) {
  const cls = count >= 3 ? 'bg-mk-gold/20 text-mk-gold border-mk-gold/30' :
              count >= 2 ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
              count >= 1 ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
              'bg-gray-800/50 text-gray-600 border-gray-700/30';
  const textSize = size === 'lg' ? 'text-sm' : 'text-[10px]';
  return (
    <span className={`${textSize} font-bold px-1.5 py-0.5 rounded border ${cls}`}>
      {count}x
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

// ─── Player View ───
function PlayerView({ seasonTop }) {
  const { play } = useSound();
  const [sortBy, setSortBy] = useState('shares'); // shares | points | name
  const [posFilter, setPosFilter] = useState('ALL');
  const [sharesFilter, setSharesFilter] = useState('all'); // all | 3 | 2 | 1
  // Only include rostered players
  const playersWithShares = useMemo(() => {
    return seasonTop.filter(p => p.shares > 0);
  }, [seasonTop]);

  const filtered = useMemo(() => {
    let list = playersWithShares;
    if (posFilter !== 'ALL') list = list.filter(p => p.position === posFilter);
    if (sharesFilter !== 'all') list = list.filter(p => p.shares === parseInt(sharesFilter, 10));

    list = [...list].sort((a, b) => {
      if (sortBy === 'shares') return b.shares - a.shares || b.totalPts - a.totalPts;
      if (sortBy === 'points') return b.totalPts - a.totalPts;
      return a.name.localeCompare(b.name);
    });
    return list.slice(0, 100);
  }, [playersWithShares, posFilter, sharesFilter, sortBy]);

  // Stats summary
  const stats = useMemo(() => {
    const three = playersWithShares.filter(p => p.shares === 3).length;
    const two = playersWithShares.filter(p => p.shares === 2).length;
    const one = playersWithShares.filter(p => p.shares === 1).length;
    return { three, two, one, total: playersWithShares.length };
  }, [playersWithShares]);

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Rostered', value: stats.total, color: 'text-white' },
          { label: '3x Exposure', value: stats.three, color: 'text-mk-gold' },
          { label: '2x Exposure', value: stats.two, color: 'text-blue-400' },
          { label: '1x Only', value: stats.one, color: 'text-gray-400' },
        ].map(s => (
          <div key={s.label} className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
            <p className={`text-2xl font-display ${s.color}`}>{s.value}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Sort */}
        <div className="flex gap-1 bg-mk-dark rounded-lg border border-white/10 p-0.5">
          {[
            { key: 'shares', label: 'By Shares' },
            { key: 'points', label: 'By Points' },
            { key: 'name', label: 'A-Z' },
          ].map(s => (
            <button
              key={s.key}
              onClick={() => { setSortBy(s.key); play('click'); }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold transition ${
                sortBy === s.key ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Position */}
        <div className="flex gap-1">
          {['ALL', 'QB', 'RB', 'WR', 'TE'].map(pos => (
            <button
              key={pos}
              onClick={() => { setPosFilter(pos); play('click'); }}
              className={`px-2 py-1 rounded text-[10px] font-bold transition border ${
                posFilter === pos
                  ? 'bg-white/10 text-white border-white/20'
                  : 'text-gray-500 border-transparent hover:text-gray-300'
              }`}
            >
              {pos}
            </button>
          ))}
        </div>

        {/* Shares filter */}
        <div className="flex gap-1 bg-mk-dark rounded-lg border border-white/10 p-0.5">
          {[
            { key: 'all', label: 'All' },
            { key: '3', label: '3x' },
            { key: '2', label: '2x' },
            { key: '1', label: '1x' },
          ].map(s => (
            <button
              key={s.key}
              onClick={() => { setSharesFilter(s.key); play('click'); }}
              className={`px-2 py-1 rounded text-[10px] font-bold transition ${
                sharesFilter === s.key ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-mk-dark rounded-2xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[2rem_1fr_3rem_3rem_5rem_5rem] sm:grid-cols-[2.5rem_1fr_3.5rem_3.5rem_5.5rem_4.5rem] gap-2 px-4 py-2.5 border-b border-white/10 text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-wider">
          <span>#</span>
          <span>Player</span>
          <span>Pos</span>
          <span>Own</span>
          <span>Pts</span>
          <span>Avg</span>
        </div>

        {/* Sub-header for cup columns */}
        <div className="hidden sm:grid grid-cols-[2.5rem_1fr_3.5rem_3.5rem_5.5rem_4.5rem] gap-2 px-4 pb-2 -mt-1 border-b border-white/10">
          <span />
          <div className="flex items-center gap-4 pl-0">
            <span className="text-[9px] text-gray-600 uppercase tracking-wider">Rostered by:</span>
            {['mushroom', 'flower', 'star'].map(ck => (
              <span key={ck} className="text-[9px] text-gray-600">{LEAGUE_META[ck]?.emoji} {LEAGUE_META[ck]?.name?.replace(' Cup', '')}</span>
            ))}
          </div>
          <span /><span /><span /><span />
        </div>

        {filtered.length === 0 && (
          <div className="px-4 py-8 text-center text-gray-500 text-sm">No players match filters</div>
        )}

        {filtered.map((p, i) => (
          <div
            key={p.playerId}
            className="grid grid-cols-[2rem_1fr_3rem_3rem_5rem_5rem] sm:grid-cols-[2.5rem_1fr_3.5rem_3.5rem_5.5rem_4.5rem] gap-2 px-4 py-2.5 border-b border-white/5 items-center hover:bg-white/[0.03] transition"
          >
            <span className="text-xs text-gray-500 font-bold">{i + 1}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-white text-sm font-semibold truncate">{p.name}</p>
                <span className="text-[10px] text-gray-500">{p.team}</span>
              </div>
              {/* Cup-by-cup ownership row */}
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                {['mushroom', 'flower', 'star'].map(cupKey => {
                  const owner = p.ownersByCup?.find(o => o.cupKey === cupKey);
                  const meta = LEAGUE_META[cupKey];
                  return (
                    <div
                      key={cupKey}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] ${
                        owner
                          ? 'bg-white/[0.04] border-white/10 text-gray-300'
                          : 'bg-white/[0.01] border-white/5 text-gray-600'
                      }`}
                    >
                      <span className="text-xs">{meta?.emoji}</span>
                      {owner ? (
                        <>
                          <CharacterBadge character={owner.character} size="xs" />
                          <span className="font-medium hidden sm:inline">{owner.character}</span>
                        </>
                      ) : (
                        <span className="hidden sm:inline">—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <PosBadge pos={p.position} />
            <SharesBadge count={p.shares} />
            <span className="text-sm text-white font-bold">{p.totalPts.toFixed(1)}</span>
            <span className="text-xs text-gray-300">{p.avgPts.toFixed(1)}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-[10px] text-gray-600">
        Showing {filtered.length} players
      </p>
    </div>
  );
}

// ─── Points Breakdown Component ───
function PointsBreakdown({ players }) {
  const { play } = useSound();
  const [view, setView] = useState('position'); // position | player

  // Position breakdown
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
    // Sort players within each position by pts desc
    for (const group of Object.values(byPos)) {
      group.players.sort((a, b) => b.totalPts - a.totalPts);
      group.pct = total > 0 ? (group.pts / total) * 100 : 0;
    }
    const sorted = Object.values(byPos).sort((a, b) => b.pts - a.pts);
    return { groups: sorted, total };
  }, [players]);

  // Top players by points
  const topPlayers = useMemo(() => {
    return [...players].sort((a, b) => b.totalPts - a.totalPts).slice(0, 15);
  }, [players]);

  const maxPts = topPlayers.length > 0 ? topPlayers[0].totalPts : 1;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          Points Breakdown
        </p>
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
            const color = POS_COLORS[g.pos]?.split(' ')[1] || 'text-gray-400'; // extract text color
            const barColor = g.pos === 'QB' ? 'bg-red-500' :
                             g.pos === 'RB' ? 'bg-green-500' :
                             g.pos === 'WR' ? 'bg-blue-500' :
                             g.pos === 'TE' ? 'bg-purple-500' :
                             'bg-gray-500';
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
                {/* Bar */}
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-500`}
                    style={{ width: `${g.pct}%` }}
                  />
                </div>
                {/* Top 3 players in this position */}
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
          {/* Total */}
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
                {/* Background bar */}
                <div
                  className="absolute inset-y-0 left-0 bg-white/[0.02] transition-all duration-500"
                  style={{ width: `${barWidth}%` }}
                />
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
          {/* Total */}
          <div className="px-4 py-2.5 bg-white/[0.02] flex items-center justify-between">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
              Top {topPlayers.length} of {players.length} players
            </span>
            <span className="text-sm text-white font-bold">{posBreakdown.total.toFixed(1)} pts</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Manager View ───
function ManagerView({ seasonTop }) {
  const { play } = useSound();
  const [selectedManager, setSelectedManager] = useState(null);
  const [sharesFilter, setSharesFilter] = useState('multi'); // multi | all

  // Build per-manager data
  const managerData = useMemo(() => {
    const managers = {};

    // Initialize active managers
    for (const [oid, info] of Object.entries(OWNERS)) {
      if (DEPARTED_OWNER_IDS.has(oid)) continue;
      managers[info.character] = {
        character: info.character,
        name: info.name,
        ownerId: oid,
        players: [],     // all rostered players with cup breakdown
        multiCup: [],    // players rostered in 2+ cups
        threeCup: [],    // players rostered in all 3 cups
      };
    }

    // Go through all season players with ownership data
    for (const p of seasonTop) {
      if (!p.ownersByCup || p.ownersByCup.length === 0) continue;

      // Group by character: which cups does each manager have this player in?
      const byChar = {};
      for (const o of p.ownersByCup) {
        if (!byChar[o.character]) byChar[o.character] = [];
        byChar[o.character].push(o.cupKey);
      }

      for (const [character, cups] of Object.entries(byChar)) {
        if (!managers[character]) continue;
        const entry = {
          playerId: p.playerId,
          name: p.name,
          position: p.position,
          team: p.team,
          totalPts: p.totalPts,
          avgPts: p.avgPts,
          cups,
          cupCount: cups.length,
        };
        managers[character].players.push(entry);
        if (cups.length >= 2) managers[character].multiCup.push(entry);
        if (cups.length >= 3) managers[character].threeCup.push(entry);
      }
    }

    // Sort each manager's players by cup count desc, then points
    for (const m of Object.values(managers)) {
      m.players.sort((a, b) => b.cupCount - a.cupCount || b.totalPts - a.totalPts);
      m.multiCup.sort((a, b) => b.cupCount - a.cupCount || b.totalPts - a.totalPts);
    }

    return Object.values(managers).sort((a, b) => b.multiCup.length - a.multiCup.length);
  }, [seasonTop]);

  const selected = selectedManager ? managerData.find(m => m.character === selectedManager) : null;
  const displayList = selected
    ? (sharesFilter === 'multi' ? selected.multiCup : selected.players)
    : [];

  return (
    <div className="space-y-4">
      {/* Manager grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {managerData.map(m => (
          <button
            key={m.character}
            onClick={() => { setSelectedManager(selectedManager === m.character ? null : m.character); play('tab'); }}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition ${
              selectedManager === m.character
                ? 'bg-mk-blue/20 border-mk-blue/40 shadow-lg shadow-mk-blue/10'
                : 'bg-mk-dark border-white/10 hover:border-white/20 hover:bg-white/[0.03]'
            }`}
          >
            <CharacterBadge character={m.character} size="md" />
            <span className="text-xs text-white font-semibold truncate w-full text-center">{m.character}</span>
            <div className="flex items-center gap-1">
              {m.threeCup.length > 0 && (
                <span className="text-[9px] font-bold text-mk-gold bg-mk-gold/10 px-1 rounded">
                  {m.threeCup.length}×3
                </span>
              )}
              {m.multiCup.filter(p => p.cupCount === 2).length > 0 && (
                <span className="text-[9px] font-bold text-blue-400 bg-blue-500/10 px-1 rounded">
                  {m.multiCup.filter(p => p.cupCount === 2).length}×2
                </span>
              )}
            </div>
            <span className="text-[9px] text-gray-500">{m.players.length} players</span>
          </button>
        ))}
      </div>

      {/* Selected manager detail */}
      {selected && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CharacterBadge character={selected.character} size="sm" />
              <div>
                <h3 className="text-white font-bold text-sm">{selected.character}</h3>
                <p className="text-[10px] text-gray-500">{selected.name} · {selected.players.length} total players rostered</p>
              </div>
            </div>
            <div className="flex gap-1 bg-mk-dark rounded-lg border border-white/10 p-0.5">
              <button
                onClick={() => { setSharesFilter('multi'); play('click'); }}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition ${
                  sharesFilter === 'multi' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Multi-Cup ({selected.multiCup.length})
              </button>
              <button
                onClick={() => { setSharesFilter('all'); play('click'); }}
                className={`px-2.5 py-1 rounded text-[10px] font-bold transition ${
                  sharesFilter === 'all' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                All ({selected.players.length})
              </button>
            </div>
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-xl font-display text-mk-gold">{selected.threeCup.length}</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">3-Cup Players</p>
            </div>
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-xl font-display text-blue-400">{selected.multiCup.filter(p => p.cupCount === 2).length}</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">2-Cup Players</p>
            </div>
            <div className="bg-mk-dark rounded-xl border border-white/10 p-3 text-center">
              <p className="text-xl font-display text-gray-400">{selected.players.filter(p => p.cupCount === 1).length}</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">1-Cup Only</p>
            </div>
          </div>

          {/* Points breakdown */}
          <PointsBreakdown players={selected.players} />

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
      )}

      {!selected && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Select a manager above to see their roster exposure across cups
        </div>
      )}
    </div>
  );
}

// ─── Main Page ───
export default function OwnershipExposure({ sleeper }) {
  const { season } = useSeason();
  const { play } = useSound();
  const cupData = sleeper.data?.cupData;
  const { loading: playerLoading, allPlayers, weeklyTop, weeks } = usePlayerPerformances(cupData);

  const [tab, setTab] = useState('players');

  if (sleeper.loading || !sleeper.data || playerLoading) return <LoadingSpinner />;

  const TABS = [
    { key: 'players',       label: '👤 By Player',         group: 'core' },
    { key: 'managers',      label: '🏁 By Manager',        group: 'core' },
    { key: 'stacking',      label: '🔗 Stacking',          group: 'analysis' },
    { key: 'overlap',       label: '🔄 Roster Overlap',    group: 'analysis' },
    { key: 'weekly',        label: '📊 Weekly Impact',     group: 'analysis' },
    { key: 'uniqueness',    label: '🎰 Uniqueness',        group: 'analysis' },
    { key: 'bye',           label: '📅 Bye Weeks',         group: 'analysis' },
    { key: 'positional',    label: '🕸 Positional',        group: 'analysis' },
    { key: 'rivalry',       label: '🔥 Rivalries',         group: 'analysis' },
    { key: 'concentration', label: '⚠️ Concentration',     group: 'analysis' },
    { key: 'fingerprint',   label: '🧬 Fingerprint',       group: 'analysis' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">
          🎯 Ownership & Analysis
        </h1>
        <p className="text-gray-400 text-sm">
          Player shares, roster overlap, and advanced analytics across all three cups — {season} season
        </p>
      </div>

      {/* Tab navigation — scrollable pill bar */}
      <div className="flex justify-center">
        <div className="w-full overflow-x-auto scrollbar-hide">
          <div className="flex gap-1 bg-mk-dark rounded-xl border border-white/10 p-1 min-w-max mx-auto w-fit">
            {TABS.map((t, i) => (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); play('tab'); }}
                className={`px-3 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                  tab === t.key
                    ? 'bg-mk-blue text-white shadow-lg shadow-mk-blue/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                } ${i === 1 ? 'border-r border-white/10 mr-1 pr-4' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      {tab === 'players'       && <PlayerView seasonTop={allPlayers} />}
      {tab === 'managers'      && <ManagerView seasonTop={allPlayers} />}
      {tab === 'stacking'      && <StackingAnalysis allPlayers={allPlayers} />}
      {tab === 'overlap'       && <RosterOverlap allPlayers={allPlayers} />}
      {tab === 'weekly'        && <WeeklyImpact allPlayers={allPlayers} weeklyTop={weeklyTop} weeks={weeks} />}
      {tab === 'uniqueness'    && <UniquenessScore allPlayers={allPlayers} />}
      {tab === 'bye'           && <ByeWeekGrid allPlayers={allPlayers} />}
      {tab === 'positional'    && <PositionalRadar allPlayers={allPlayers} />}
      {tab === 'rivalry'       && <RivalryMatrix allPlayers={allPlayers} />}
      {tab === 'concentration' && <ConcentrationRisk allPlayers={allPlayers} />}
      {tab === 'fingerprint'   && <DraftStyleFingerprint allPlayers={allPlayers} />}
    </div>
  );
}
