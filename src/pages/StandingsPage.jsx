import { useState, useMemo } from 'react';
import { computeCupAnalytics, computeAggregateAnalytics, TIER_META } from '../utils/standingsAnalytics';
import { LEAGUES, OWNERS, CHARACTER_IMAGES, CHARACTER_THEMES } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';

// ─── Heatmap cell color ───
function heatColor(rank, total) {
  const pct = (rank - 1) / (total - 1);
  if (pct <= 0.25) return 'bg-green-500/70 text-white';
  if (pct <= 0.5) return 'bg-green-800/50 text-green-200';
  if (pct <= 0.75) return 'bg-red-900/40 text-red-300';
  return 'bg-red-600/60 text-white';
}

// ─── Stat cell with +/- coloring ───
function LuckCell({ value }) {
  const color = value > 0 ? 'text-emerald-400' : value < 0 ? 'text-red-400' : 'text-gray-400';
  return <span className={`font-mono text-xs font-black ${color}`}>{value > 0 ? '+' : ''}{value.toFixed(1)}</span>;
}

// ─── Team Tiers Section ───
function TeamTiers({ standings }) {
  const tiers = {};
  standings.forEach(t => {
    if (!tiers[t.tier]) tiers[t.tier] = [];
    tiers[t.tier].push(t);
  });
  const tierOrder = ['elite', 'contender', 'mid', 'struggling', 'dumpster'];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
      {tierOrder.map(tk => {
        const meta = TIER_META[tk];
        const teams = tiers[tk] || [];
        if (teams.length === 0) return null;
        return (
          <div key={tk} className={`rounded-xl border p-4 ${meta.bg} ${meta.border}`}>
            <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${meta.color}`}>
              {meta.icon ? <img src={meta.icon} alt="" className="inline-block w-4 h-4 mr-1 align-text-bottom" /> : meta.emoji} {meta.label} ({teams.length})
            </p>
            <div className="space-y-2">
              {teams.map(t => (
                <div key={t.ownerId} className="flex items-center gap-2">
                  <CharacterBadge character={t.character} size="xs" />
                  <span className="text-sm text-white font-bold">{t.character}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Weekly Heatmap ───
function WeeklyHeatmap({ weeklyRanks, standings }) {
  if (!weeklyRanks || standings.length === 0) return null;
  const weeks = [...new Set(Object.values(weeklyRanks).flat().map(r => r.week))].sort((a, b) => a - b);
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-[10px]">
        <thead>
          <tr>
            <th className="text-left text-gray-500 py-1 pr-2 sticky left-0 z-10" style={{ background: '#1b2340' }}>Team</th>
            {weeks.map(w => <th key={w} className="text-center text-gray-600 px-1 w-8">{w}</th>)}
          </tr>
        </thead>
        <tbody>
          {standings.map(team => {
            const ranks = weeklyRanks[team.ownerId] || [];
            const rankMap = {};
            ranks.forEach(r => { rankMap[r.week] = r; });
            return (
              <tr key={team.ownerId}>
                <td className="text-left text-white py-1 pr-2 font-bold sticky left-0 z-10 whitespace-nowrap" style={{ background: '#1b2340' }}>
                  <div className="flex items-center gap-1.5">
                    <CharacterBadge character={team.character} size="xs" />
                    <span className="hidden sm:inline">{team.character}</span>
                  </div>
                </td>
                {weeks.map(w => {
                  const r = rankMap[w];
                  return (
                    <td key={w} className={`text-center py-1 px-1 rounded ${r ? heatColor(r.rank, r.totalTeams) : 'bg-gray-800/30'}`}>
                      {r ? r.rank : '—'}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="flex gap-3 mt-2 text-[10px] text-gray-500">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/70 inline-block" /> Top 25%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-800/50 inline-block" /> 50%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-900/40 inline-block" /> 75%</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-600/60 inline-block" /> Bottom</span>
      </div>
    </div>
  );
}

// ─── Weekly High/Low Scorer Table ───
function HighLowTable({ weeklyHighLow }) {
  if (!weeklyHighLow || weeklyHighLow.length === 0) return null;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-xs">
        <thead>
          <tr className="text-gray-500 text-left">
            <th className="py-2 pr-3">High Scorer</th>
            <th className="py-2 px-2 text-center">Week</th>
            <th className="py-2 pl-3 text-right">Low Scorer</th>
          </tr>
        </thead>
        <tbody>
          {weeklyHighLow.map(({ week, high, low }) => (
            <tr key={week} className="border-t border-white/5">
              <td className="py-2 pr-3">
                <div className="flex items-center gap-2">
                  <CharacterBadge character={high.character} size="xs" />
                  <span className="text-white font-bold">{high.character}</span>
                  <span className="text-green-400 font-mono">{high.points.toFixed(1)}</span>
                </div>
              </td>
              <td className="py-2 px-2 text-center text-gray-500">{week}</td>
              <td className="py-2 pl-3 text-right">
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-red-400 font-mono">{low.points.toFixed(1)}</span>
                  <span className="text-white font-bold">{low.character}</span>
                  <CharacterBadge character={low.character} size="xs" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Luck Meter Bars (new visual from prototype) ───
function LuckMeter({ standings }) {
  const sorted = [...standings].sort((a, b) => {
    const aLuck = a.luckNet ?? a.totalLuckIndex ?? 0;
    const bLuck = b.luckNet ?? b.totalLuckIndex ?? 0;
    return bLuck - aLuck;
  });
  return (
    <div className="space-y-3 px-1">
      {sorted.map(t => {
        const luck = t.luckNet ?? t.totalLuckIndex ?? 0;
        const offset = Math.max(-45, Math.min(45, luck / 1.5 * 45));
        return (
          <div key={t.ownerId} className="grid items-center gap-2.5 text-xs font-extrabold" style={{ gridTemplateColumns: '120px 1fr 46px' }}>
            <div className="flex items-center gap-2 min-w-0">
              <CharacterBadge character={t.character} size="xs" />
              <span className="text-white truncate">{t.character}</span>
            </div>
            <div className="h-[15px] rounded-full relative opacity-40"
              style={{ background: 'linear-gradient(90deg, #ff6170 0% 50%, #44d4a0 50% 100%)' }}>
              <i className="absolute top-[-4px] w-[6px] h-[23px] bg-white rounded-[5px]"
                style={{ left: `calc(50% + ${offset}%)`, boxShadow: '0 0 10px #fff' }} />
            </div>
            <strong className={luck >= 0 ? 'text-emerald-400' : 'text-red-400'}>
              {luck > 0 ? '+' : ''}{luck.toFixed(1)}
            </strong>
          </div>
        );
      })}
      <p className="text-[10px] text-gray-600 mt-3">
        Lucky: Won matchup scoring in bottom half. Unlucky: Lost matchup scoring in top half.
      </p>
    </div>
  );
}

// ─── Notable Matchups ───
function NotableMatchups({ notableMatchups }) {
  const [activeTab, setActiveTab] = useState('topScores');
  const tabs = [
    { key: 'topScores', label: '🔥 Top', title: 'Top Individual Scores' },
    { key: 'worstScores', label: '💀 Bottom', title: 'Worst Scores in a Loss' },
    { key: 'blowouts', label: '💥 Blowouts', title: 'Biggest Blowouts' },
    { key: 'nailbiters', label: '😰 Nail-Biters', title: 'Closest Games' },
    { key: 'slugfests', label: '🥊 Slugfests', title: 'Highest Combined Scores' },
    { key: 'pillowfights', label: '🛏️ Pillow Fights', title: 'Lowest Combined Scores' },
  ];
  const games = notableMatchups[activeTab] || [];
  return (
    <div>
      <div className="flex gap-1.5 flex-wrap mb-4">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`px-3 py-1.5 rounded-[9px] text-[10px] font-extrabold border transition ${
              activeTab === t.key
                ? 'bg-[#178fce] text-white border-[#70dbff] shadow-[0_3px_12px_rgba(20,141,204,0.4)]'
                : 'border-[#38517c] bg-[#0c1733] text-[#dce7ff] hover:border-[#70dbff]/60'
            }`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {games.map((g, i) => (
          <div key={i} className="rounded-xl p-3 flex items-center gap-3 border border-white/[.06]" style={{ background: 'rgba(21,28,55,0.6)' }}>
            <span className="text-xs text-gray-600 w-5 text-right font-mono">{i + 1}</span>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <CharacterBadge character={g.winner.character} size="xs" />
              <span className="text-white font-bold text-xs">{g.winner.character}</span>
              <span className="text-emerald-400 font-mono text-xs">{g.winPts.toFixed(1)}</span>
            </div>
            <div className="text-center">
              <span className="text-[10px] text-gray-500">W{g.week}</span>
              <span className="text-[10px] text-gray-600 block">Δ{g.margin.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
              <span className="text-red-400 font-mono text-xs">{g.losePts.toFixed(1)}</span>
              <span className="text-gray-400 text-xs">{g.loser.character}</span>
              <CharacterBadge character={g.loser.character} size="xs" />
            </div>
          </div>
        ))}
        {games.length === 0 && <p className="text-gray-600 text-xs text-center">No matchups in this category yet.</p>}
      </div>
    </div>
  );
}

// ─── Team Inspector Sidebar ───
function TeamInspector({ team, isCup }) {
  if (!team) {
    return (
      <aside
        className="self-start rounded-[17px] border border-[#36466f] p-5 lg:sticky lg:top-4"
        style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
      >
        <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-3">Team Telemetry</h2>
        <p className="text-[11px] text-gray-400 leading-relaxed">Select a team from the table to view detailed stats.</p>
      </aside>
    );
  }

  const avatarUrl = CHARACTER_IMAGES[team.character] || '/characters/mario.webp';
  const theme = CHARACTER_THEMES[team.character] || { primary: '#347fd3' };

  // Build metrics depending on cup vs aggregate view
  const metrics = isCup
    ? [
        { label: 'Record', value: team.actualRecord },
        { label: 'Power record', value: team.powerRecord },
        { label: 'vs Median', value: team.medianRecord },
        { label: 'Combined', value: team.combinedRecord },
        { label: 'Points for', value: team.pf?.toFixed(1) },
        { label: 'Points against', value: team.pa?.toFixed(1) },
        { label: 'Points per game', value: team.ppg?.toFixed(1) },
        { label: 'Luck', value: team.luckIndex, isLuck: true },
      ]
    : [
        { label: 'Record', value: `${team.totalWins}-${team.totalLosses}` },
        { label: 'Power record', value: `${team.totalPowerWins}-${team.totalPowerLosses}` },
        { label: 'vs Median', value: `${team.totalMedianWins}-${team.totalMedianLosses}` },
        { label: 'Points for', value: team.totalPF?.toFixed(1) },
        { label: 'Points per game', value: team.totalPPG?.toFixed(1) },
        { label: 'Luck', value: team.totalLuckIndex, isLuck: true },
      ];

  return (
    <aside
      className="self-start rounded-[17px] border border-[#36466f] p-5 lg:sticky lg:top-4"
      style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
    >
      <h2 className="text-base uppercase tracking-[.12em] font-bold text-white">Team Telemetry</h2>

      {/* Identity */}
      <div className="flex items-center gap-3 my-4">
        <div
          className="w-[50px] h-[50px] rounded-full border-2 border-white/[.28] overflow-hidden grid place-items-center"
          style={{ background: theme.primary }}
        >
          <img src={avatarUrl} alt="" className="w-full h-full object-cover rounded-full" />
        </div>
        <div>
          <strong className="text-lg text-white block leading-tight">{team.character}</strong>
          <small className="text-[12px] text-gray-400">{team.ownerName}</small>
        </div>
      </div>

      {/* Metrics */}
      {metrics.map((m, i) => (
        <div key={i} className="flex justify-between py-2.5 border-t border-white/[.08] text-xs">
          <span className="text-gray-400">{m.label}</span>
          {m.isLuck ? (
            <LuckCell value={m.value ?? 0} />
          ) : (
            <strong className="text-white tabular-nums">{m.value ?? '—'}</strong>
          )}
        </div>
      ))}

      <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
        Click any team row to update this panel.
      </p>
    </aside>
  );
}

// ════════════════════════════════════════════
// MAIN PAGE
// ════════════════════════════════════════════
export default function StandingsPage({ sleeper }) {
  const { data, loading } = sleeper;
  const [selectedCup, setSelectedCup] = useState('all');
  const [section, setSection] = useState('standings');
  const [sortKey, setSortKey] = useState('rank');
  const [sortDir, setSortDir] = useState(1); // 1 = desc, -1 = asc
  const [selectedTeam, setSelectedTeam] = useState(null);

  const analytics = useMemo(() => {
    if (!data?.cupData) return null;
    return computeAggregateAnalytics(data.cupData);
  }, [data]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 animate-pulse">Loading analytics...</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center py-20">
        <span className="text-5xl block mb-4">📊</span>
        <h2 className="font-display text-lg text-white mb-2">STATS LOADING ZONE</h2>
        <p className="text-gray-400 text-sm font-body max-w-md mx-auto">Advanced stats will populate once the season begins. Heatmaps, luck analysis, and tier breakdowns are on the way!</p>
      </div>
    );
  }

  const cupKeys = Object.keys(LEAGUES);
  const isCup = selectedCup !== 'all';
  const currentCupAnalytics = isCup ? analytics.perCup[selectedCup] : null;
  const standings = isCup
    ? currentCupAnalytics?.standings || []
    : analytics.aggregateStandings;

  // Column sorting for the standings table
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => -d);
    } else {
      setSortKey(key);
      setSortDir(1);
    }
  };

  const sortedStandings = useMemo(() => {
    if (sortKey === 'rank') return standings;
    const arr = [...standings];
    arr.sort((a, b) => {
      let av, bv;
      if (isCup) {
        const getVal = (t, k) => {
          switch (k) {
            case 'record': return Number(t.actualRecord?.split(/[–-]/)[0]) || 0;
            case 'power': return Number(t.powerRecord?.split(/[–-]/)[0]) || 0;
            case 'median': return Number(t.medianRecord?.split(/[–-]/)[0]) || 0;
            case 'pf': return t.pf || 0;
            case 'ppg': return t.ppg || 0;
            case 'luck': return t.luckIndex || 0;
            default: return 0;
          }
        };
        av = getVal(a, sortKey);
        bv = getVal(b, sortKey);
      } else {
        const getVal = (t, k) => {
          switch (k) {
            case 'record': return t.totalWins || 0;
            case 'power': return t.totalPowerWins || 0;
            case 'median': return t.totalMedianWins || 0;
            case 'pf': return t.totalPF || 0;
            case 'ppg': return t.totalPPG || 0;
            case 'luck': return t.totalLuckIndex || 0;
            default: return 0;
          }
        };
        av = getVal(a, sortKey);
        bv = getVal(b, sortKey);
      }
      return (bv - av) * sortDir || (a.character || '').localeCompare(b.character || '');
    });
    return arr;
  }, [standings, sortKey, sortDir, isCup]);

  // Find selected team data for inspector
  const inspectorTeam = selectedTeam
    ? standings.find(t => t.ownerId === selectedTeam) || null
    : (standings.length > 0 ? standings[0] : null);

  const sections = [
    { key: 'standings', label: 'Standings' },
    { key: 'heatmap',   label: 'Heatmap' },
    { key: 'highlow',   label: 'High/Low' },
    { key: 'luck',      label: 'Luck' },
    { key: 'matchups',  label: 'Matchups' },
    { key: 'tiers',     label: 'Tiers' },
  ];

  const SortHeader = ({ col, children }) => (
    <button
      onClick={() => handleSort(col)}
      className={`border-0 bg-transparent text-[11px] font-extrabold whitespace-nowrap p-0.5 transition-colors ${
        sortKey === col ? 'text-[#49c9ff]' : 'text-[#aab9d4] hover:text-white'
      }`}
    >
      {children} {sortKey === col ? (sortDir === 1 ? '▼' : '▲') : ''}
    </button>
  );

  return (
    <div className="space-y-0 max-w-[1280px] mx-auto">
      {/* ─── Hero (illustrated pit wall background) ─── */}
      <section
        className="rounded-[19px] border border-[#49659a] overflow-hidden flex items-center px-8 py-8"
        style={{
          background: "linear-gradient(90deg, #07132de8 0%, #07132db8 48%, #07132d10 100%), url(/standings/pit-wall.webp) center / cover no-repeat",
          minHeight: '225px',
          boxShadow: '0 20px 50px rgba(0,0,0,.44)',
        }}
      >
        <div style={{ textShadow: '0 2px 12px #000' }}>
          <p className="text-[11px] text-[#49c9ff] font-black tracking-[.2em] uppercase mb-2">
            Pit Wall / League Analytics
          </p>
          <h1 className="font-display text-[clamp(31px,4.3vw,55px)] leading-none tracking-[-0.05em] text-white mb-2">
            Advanced Standings
          </h1>
          <p className="text-base text-[#d6e1f5]">Power records, luck analysis, and the numbers behind the race.</p>
        </div>
      </section>

      {/* ─── Control Panel ─── */}
      <section
        className="rounded-[17px] border border-[#42547f] relative z-[2] -mt-5 mx-4 px-5 py-4"
        style={{ background: 'linear-gradient(150deg, #192342, #10172e)', boxShadow: '0 12px 35px rgba(0,0,0,.44)' }}
      >
        {/* Cup filter row */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <strong className="text-[11px] uppercase tracking-[.15em] text-[#b6c8e8]">Cup</strong>
          <div className="flex gap-1.5 flex-wrap">
            <button
              onClick={() => { setSelectedCup('all'); setSelectedTeam(null); }}
              className={`px-3 py-2 rounded-[9px] text-xs font-black border transition-all ${
                selectedCup === 'all'
                  ? 'bg-gradient-to-b from-[#6c37b1] to-[#4b248a] border-[#b387ff] text-white shadow-[0_3px_18px_rgba(108,55,177,0.4)]'
                  : 'border-[#38517c] bg-[#0c1733] text-[#dce7ff] hover:border-[#b387ff]/60'
              }`}
            >
              All Cups
            </button>
            {cupKeys.map(ck => (
              <button key={ck}
                onClick={() => { setSelectedCup(ck); setSelectedTeam(null); }}
                className={`px-3 py-2 rounded-[9px] text-xs font-black border transition-all ${
                  selectedCup === ck
                    ? 'bg-gradient-to-b from-[#6c37b1] to-[#4b248a] border-[#b387ff] text-white shadow-[0_3px_18px_rgba(108,55,177,0.4)]'
                    : 'border-[#38517c] bg-[#0c1733] text-[#dce7ff] hover:border-[#b387ff]/60'
                }`}
              >
                {LEAGUES[ck].emoji} {LEAGUES[ck].name}
              </button>
            ))}
          </div>
        </div>

        {/* Telemetry view row */}
        <div className="flex items-center justify-between gap-3 flex-wrap border-t border-white/[.08] pt-3 mt-3">
          <strong className="text-[11px] uppercase tracking-[.15em] text-[#b6c8e8]">Telemetry</strong>
          <div className="flex gap-1.5 flex-wrap">
            {sections.map(s => (
              <button key={s.key}
                onClick={() => setSection(s.key)}
                className={`px-3 py-2 rounded-[9px] text-xs font-black border transition-all ${
                  section === s.key
                    ? 'bg-gradient-to-b from-[#178fce] to-[#0b69a2] border-[#70dbff] text-white shadow-[0_3px_18px_rgba(20,143,206,0.4)]'
                    : 'border-[#38517c] bg-[#0c1733] text-[#dce7ff] hover:border-[#70dbff]/60'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Main grid: surface + inspector ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_274px] gap-4 mt-5">

        {/* ─── STANDINGS TABLE ─── */}
        {section === 'standings' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-3 gap-3 flex-wrap sm:flex-nowrap">
                <h2 className="text-base uppercase tracking-[.12em] font-bold text-white whitespace-nowrap">
                  Championship Telemetry
                </h2>
                <small className="text-[12px] text-gray-400">Select a column to sort. Select a team for details.</small>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse" style={{ minWidth: '810px' }}>
                  <thead>
                    <tr>
                      <th className="text-center text-[#aab9d4] text-[11px] font-extrabold py-3 px-2 border-b border-white/15">#</th>
                      <th className="text-left text-[#aab9d4] text-[11px] font-extrabold py-3 px-2 border-b border-white/15">Team</th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="record">Record</SortHeader></th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="power">Power</SortHeader></th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="median">vs Median</SortHeader></th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="pf">PF</SortHeader></th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="ppg">PPG</SortHeader></th>
                      <th className="text-right py-3 px-2 border-b border-white/15"><SortHeader col="luck">Luck</SortHeader></th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedStandings.map((t, i) => {
                      const rank = sortKey === 'rank' ? (isCup ? t.rank : i + 1) : i + 1;
                      const isSelected = t.ownerId === (selectedTeam || standings[0]?.ownerId);
                      const avatarUrl = CHARACTER_IMAGES[t.character] || '/characters/mario.webp';
                      const theme = CHARACTER_THEMES[t.character] || { primary: '#347fd3' };
                      const pf = isCup ? t.pf : t.totalPF;
                      const maxPF = Math.max(1, ...standings.map(s => isCup ? (s.pf || 0) : (s.totalPF || 0)));

                      return (
                        <tr key={t.ownerId}
                          onClick={() => setSelectedTeam(t.ownerId)}
                          tabIndex={0}
                          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedTeam(t.ownerId); } }}
                          className={`cursor-pointer border-b border-white/[.05] transition-colors ${
                            isSelected ? 'bg-[#26365f]' : 'hover:bg-[#26365f]'
                          }`}
                        >
                          <td className={`text-center py-3 px-2 text-[13px] font-black ${rank <= 3 ? 'text-[#ffd235]' : 'text-[#9daacd]'}`}>
                            {rank}
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2.5 min-w-[150px]">
                              <div
                                className="w-[35px] h-[35px] rounded-full border-2 border-white/[.28] overflow-hidden grid place-items-center shrink-0"
                                style={{ background: theme.primary }}
                              >
                                <img src={avatarUrl} alt="" className="w-full h-full object-cover rounded-full" />
                              </div>
                              <div>
                                <strong className="text-[13px] text-white block leading-tight">{t.character}</strong>
                                <small className="text-[10px] text-[#a5b0cd]">{t.ownerName}</small>
                              </div>
                            </div>
                          </td>
                          <td className="text-right py-3 px-2 text-[13px] tabular-nums text-white">
                            {isCup ? t.actualRecord : `${t.totalWins}-${t.totalLosses}`}
                          </td>
                          <td className="text-right py-3 px-2 text-[13px] tabular-nums text-gray-300">
                            {isCup ? t.powerRecord : `${t.totalPowerWins}-${t.totalPowerLosses}`}
                          </td>
                          <td className="text-right py-3 px-2 text-[13px] tabular-nums text-gray-300">
                            {isCup ? t.medianRecord : `${t.totalMedianWins}-${t.totalMedianLosses}`}
                          </td>
                          <td className="text-right py-3 px-2 text-[13px] tabular-nums text-gray-300">
                            {pf?.toFixed(1)}
                            <div className="h-[5px] bg-[#273553] rounded-full overflow-hidden mt-1">
                              <i className="block h-full rounded-full"
                                style={{
                                  width: `${Math.round((pf || 0) / maxPF * 100)}%`,
                                  background: 'linear-gradient(90deg, #187bb5, #62dcff)',
                                }} />
                            </div>
                          </td>
                          <td className="text-right py-3 px-2 text-[13px] tabular-nums text-gray-300">
                            {(isCup ? t.ppg : t.totalPPG)?.toFixed(1)}
                          </td>
                          <td className="text-right py-3 px-2">
                            <LuckCell value={(isCup ? t.luckIndex : t.totalLuckIndex) ?? 0} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}

        {/* ─── HEATMAP ─── */}
        {section === 'heatmap' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] p-5"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-1">Weekly Performance Heatmap</h2>
              <p className="text-[10px] text-gray-500 mb-4">Each cell shows weekly rank (1 = highest scorer)</p>
              {isCup && currentCupAnalytics ? (
                <WeeklyHeatmap weeklyRanks={currentCupAnalytics.weeklyRanks} standings={currentCupAnalytics.standings} />
              ) : (
                <div className="space-y-6">
                  {cupKeys.map(ck => {
                    const ca = analytics.perCup[ck];
                    if (!ca) return null;
                    return (
                      <div key={ck}>
                        <h3 className="text-sm font-bold text-white mb-2">{LEAGUES[ck].emoji} {LEAGUES[ck].name}</h3>
                        <WeeklyHeatmap weeklyRanks={ca.weeklyRanks} standings={ca.standings} />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}

        {/* ─── HIGH/LOW ─── */}
        {section === 'highlow' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] p-5"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-4">Weekly High & Low Scorer</h2>
              {isCup && currentCupAnalytics ? (
                <HighLowTable weeklyHighLow={currentCupAnalytics.weeklyHighLow} />
              ) : (
                <div className="space-y-6">
                  {cupKeys.map(ck => {
                    const ca = analytics.perCup[ck];
                    if (!ca) return null;
                    return (
                      <div key={ck}>
                        <h3 className="text-sm font-bold text-white mb-2">{LEAGUES[ck].emoji} {LEAGUES[ck].name}</h3>
                        <HighLowTable weeklyHighLow={ca.weeklyHighLow} />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}

        {/* ─── LUCK METER ─── */}
        {section === 'luck' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] p-5"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-1">Luck Meter</h2>
              <p className="text-[10px] text-gray-500 mb-4">Who has the right to complain?</p>
              {isCup && currentCupAnalytics ? (
                <LuckMeter standings={currentCupAnalytics.standings.map(t => ({
                  ...t, luckNet: t.luckNet ?? t.luckIndex ?? 0,
                }))} />
              ) : (
                <LuckMeter standings={analytics.aggregateStandings.map(t => ({
                  ...t, luckNet: t.totalLuckNet ?? t.totalLuckIndex ?? 0,
                }))} />
              )}
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}

        {/* ─── MATCHUPS ─── */}
        {section === 'matchups' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] p-5"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-1">Notable Matchup Stats</h2>
              <p className="text-[10px] text-gray-500 mb-4">The most interesting and extreme matchup outcomes</p>
              {isCup && currentCupAnalytics ? (
                <NotableMatchups notableMatchups={currentCupAnalytics.notableMatchups} />
              ) : (
                <div className="space-y-6">
                  {cupKeys.map(ck => {
                    const ca = analytics.perCup[ck];
                    if (!ca) return null;
                    return (
                      <div key={ck}>
                        <h3 className="text-sm font-bold text-white mb-2">{LEAGUES[ck].emoji} {LEAGUES[ck].name}</h3>
                        <NotableMatchups notableMatchups={ca.notableMatchups} />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}

        {/* ─── TIERS ─── */}
        {section === 'tiers' && (
          <>
            <section
              className="rounded-[17px] border border-[#36466f] p-5"
              style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
            >
              <h2 className="text-base uppercase tracking-[.12em] font-bold text-white mb-4">Team Tiers</h2>
              {isCup && currentCupAnalytics ? (
                <TeamTiers standings={currentCupAnalytics.standings} />
              ) : (
                <div className="space-y-6">
                  {cupKeys.map(ck => {
                    const ca = analytics.perCup[ck];
                    if (!ca) return null;
                    return (
                      <div key={ck}>
                        <h3 className="text-sm font-bold text-white mb-3">{LEAGUES[ck].emoji} {LEAGUES[ck].name}</h3>
                        <TeamTiers standings={ca.standings} />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            <TeamInspector team={inspectorTeam} isCup={isCup} />
          </>
        )}
      </div>
    </div>
  );
}
