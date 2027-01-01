import { useState, useMemo } from 'react';
import { OWNERS, LEAGUE_META, CHARACTER_THEMES, DEPARTED_OWNER_IDS } from '../data/leagueConfig';
import CharacterBadge, { CharacterInline } from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSound } from '../hooks/useSoundEffects';

// ═══════════════════════════════════════════════
// Matchup Center — Weekly matchup cards + H2H deep dive
// ═══════════════════════════════════════════════

const CUP_KEYS = ['mushroom', 'flower', 'star'];

function getMarginLabel(margin) {
  if (margin <= 2) return { text: '📸 Photo Finish', color: 'text-yellow-400' };
  if (margin <= 10) return { text: '🏎️ Tight Race', color: 'text-orange-400' };
  if (margin >= 50) return { text: '💀 Demolition', color: 'text-red-400' };
  if (margin >= 30) return { text: '🔥 Blowout', color: 'text-red-300' };
  return null;
}

function KpiCard({ label, value, sub, emoji }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center min-w-[140px]">
      <p className="text-2xl mb-0.5">{emoji}</p>
      <p className="font-display text-lg text-white">{value}</p>
      <p className="text-[10px] text-gray-400 font-body uppercase tracking-wider">{label}</p>
      {sub && <p className="text-[10px] text-gray-500 font-body mt-0.5 truncate">{sub}</p>}
    </div>
  );
}

function CupBadge({ cupKey, small = false }) {
  const meta = LEAGUE_META[cupKey];
  if (!meta) return null;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${small ? 'text-[10px]' : 'text-xs'} font-bold`}
      style={{ borderColor: `${meta.color}40`, background: `${meta.color}15`, color: meta.color }}>
      {meta.emoji} {meta.name.replace(' Cup', '')}
    </span>
  );
}

function H2HPanel({ ownerA, ownerB, aggregateH2H, onClose }) {
  const charA = OWNERS[ownerA]?.character || '?';
  const charB = OWNERS[ownerB]?.character || '?';
  const rec = aggregateH2H?.[ownerA]?.[ownerB];
  if (!rec) return null;

  const avgDiff = rec.matchups.length > 0 ? (rec.pf - rec.pa) / rec.matchups.length : 0;
  const sorted = [...rec.matchups].sort((a, b) => b.week - a.week || (a.cup || '').localeCompare(b.cup || ''));

  return (
    <div className="bg-mk-dark/90 border border-white/10 rounded-xl p-4 mt-2 animate-in slide-in-from-top-2">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-display text-sm text-white">🏁 ALL-TIME RIVALRY</h4>
        <button onClick={onClose} className="text-gray-500 hover:text-white text-lg leading-none">✕</button>
      </div>
      <div className="flex items-center justify-center gap-6 mb-4">
        <div className="text-center">
          <CharacterBadge character={charA} size="sm" noLink />
          <p className="text-xs text-gray-300 mt-1 font-bold">{charA}</p>
        </div>
        <div className="text-center">
          <p className="font-display text-2xl text-white">
            <span className={rec.wins > rec.losses ? 'text-green-400' : rec.wins < rec.losses ? 'text-red-400' : 'text-gray-400'}>{rec.wins}</span>
            <span className="text-gray-600 mx-1">-</span>
            <span className={rec.losses > rec.wins ? 'text-green-400' : rec.losses < rec.wins ? 'text-red-400' : 'text-gray-400'}>{rec.losses}</span>
            {rec.ties > 0 && <><span className="text-gray-600 mx-1">-</span><span className="text-gray-400">{rec.ties}</span></>}
          </p>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider">Head to Head</p>
        </div>
        <div className="text-center">
          <CharacterBadge character={charB} size="sm" noLink />
          <p className="text-xs text-gray-300 mt-1 font-bold">{charB}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <p className="font-display text-sm text-white">{rec.pf.toFixed(1)}</p>
          <p className="text-[10px] text-gray-500">Total PF</p>
        </div>
        <div className="bg-white/5 rounded-lg p-2 text-center">
          <p className={`font-display text-sm ${avgDiff > 0 ? 'text-green-400' : avgDiff < 0 ? 'text-red-400' : 'text-gray-400'}`}>
            {avgDiff > 0 ? '+' : ''}{avgDiff.toFixed(1)}
          </p>
          <p className="text-[10px] text-gray-500">Avg Margin</p>
        </div>
      </div>
      <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Recent Matchups</p>
        {sorted.map((m, i) => {
          const won = m.scoreA > m.scoreB;
          const margin = Math.abs(m.scoreA - m.scoreB);
          return (
            <div key={i} className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition text-xs">
              <div className="flex items-center gap-2">
                {m.cup && <CupBadge cupKey={m.cup} small />}
                <span className="text-gray-500">Wk {m.week}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={won ? 'text-green-400 font-bold' : 'text-gray-400'}>{m.scoreA.toFixed(1)}</span>
                <span className="text-gray-600">-</span>
                <span className={!won && m.scoreB > m.scoreA ? 'text-green-400 font-bold' : 'text-gray-400'}>{m.scoreB.toFixed(1)}</span>
                {margin <= 5 && <span className="text-yellow-500 text-[10px]">📸</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MatchupCard({ teamA, teamB, cupKey, week, aggregateH2H, expanded, onToggle }) {
  const { play } = useSound();
  const winner = teamA.points > teamB.points ? 'A' : teamB.points > teamA.points ? 'B' : null;
  const margin = Math.abs(teamA.points - teamB.points);
  const marginLabel = getMarginLabel(margin);
  const gameFinished = teamA.points > 0 || teamB.points > 0;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
      <button
        onClick={() => { play('coin'); onToggle(); }}
        className="w-full px-4 py-4 text-left"
      >
        <div className="flex items-center justify-between mb-2">
          <CupBadge cupKey={cupKey} />
          {marginLabel && gameFinished && (
            <span className={`text-[10px] font-bold ${marginLabel.color}`}>{marginLabel.text}</span>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          {/* Team A */}
          <div className={`flex items-center gap-3 flex-1 min-w-0 ${winner === 'A' ? '' : 'opacity-70'}`}>
            <CharacterBadge character={teamA.character} size="sm" noLink />
            <div className="min-w-0">
              <p className={`font-body font-bold text-sm truncate ${winner === 'A' ? 'text-mk-gold' : 'text-white'}`}>
                {teamA.character}
              </p>
              <p className="text-[10px] text-gray-500 truncate">{teamA.ownerName}</p>
            </div>
          </div>
          {/* Scores */}
          <div className="flex items-center gap-2 shrink-0">
            {gameFinished ? (
              <>
                <span className={`font-display text-xl ${winner === 'A' ? 'text-mk-gold' : 'text-gray-400'}`}>
                  {teamA.points.toFixed(1)}
                </span>
                <span className="text-gray-600 text-sm">-</span>
                <span className={`font-display text-xl ${winner === 'B' ? 'text-mk-gold' : 'text-gray-400'}`}>
                  {teamB.points.toFixed(1)}
                </span>
              </>
            ) : (
              <span className="font-display text-sm text-gray-500">vs</span>
            )}
          </div>
          {/* Team B */}
          <div className={`flex items-center gap-3 flex-1 min-w-0 justify-end ${winner === 'B' ? '' : 'opacity-70'}`}>
            <div className="min-w-0 text-right">
              <p className={`font-body font-bold text-sm truncate ${winner === 'B' ? 'text-mk-gold' : 'text-white'}`}>
                {teamB.character}
              </p>
              <p className="text-[10px] text-gray-500 truncate">{teamB.ownerName}</p>
            </div>
            <CharacterBadge character={teamB.character} size="sm" noLink />
          </div>
        </div>
        {winner && gameFinished && (
          <div className="flex justify-center mt-2">
            <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
              🏁 {winner === 'A' ? teamA.character : teamB.character} wins by {margin.toFixed(1)}
            </span>
          </div>
        )}
      </button>
      {expanded && (
        <div className="px-4 pb-4">
          <H2HPanel
            ownerA={teamA.ownerId}
            ownerB={teamB.ownerId}
            aggregateH2H={aggregateH2H}
            onClose={onToggle}
          />
        </div>
      )}
    </div>
  );
}

export default function MatchupCenter({ sleeper }) {
  const { play } = useSound();
  const [selectedCup, setSelectedCup] = useState('all');
  const [expandedIdx, setExpandedIdx] = useState(null);

  const { cupData, aggregateH2H } = sleeper.data || {};

  // Find the most recent week with scored data
  const maxWeek = useMemo(() => {
    if (!cupData) return 1;
    let max = 1;
    for (const cd of Object.values(cupData)) {
      for (let w = cd.lastWeek; w >= 1; w--) {
        const wd = cd.allMatchups[w];
        if (wd && wd.some(m => (m.points || 0) > 0)) { max = Math.max(max, w); break; }
      }
    }
    return max;
  }, [cupData]);

  const [selectedWeek, setSelectedWeek] = useState(null);
  const week = selectedWeek ?? maxWeek;

  // Build matchup pairs for selected week
  const matchups = useMemo(() => {
    if (!cupData) return [];
    const pairs = [];
    const cups = selectedCup === 'all' ? CUP_KEYS : [selectedCup];

    for (const cupKey of cups) {
      const cd = cupData[cupKey];
      if (!cd) continue;
      const weekData = cd.allMatchups[week];
      if (!weekData) continue;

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
        pairs.push({
          cupKey,
          week,
          teamA: { ...infoA, points: a.points || 0 },
          teamB: { ...infoB, points: b.points || 0 },
        });
      });
    }

    // Sort: highest combined score first
    return pairs.sort((a, b) => (b.teamA.points + b.teamB.points) - (a.teamA.points + a.teamB.points));
  }, [cupData, selectedCup, week]);

  // KPIs
  const kpis = useMemo(() => {
    if (matchups.length === 0) return null;
    const scored = matchups.filter(m => m.teamA.points > 0 || m.teamB.points > 0);
    const allScores = scored.flatMap(m => [
      { pts: m.teamA.points, char: m.teamA.character },
      { pts: m.teamB.points, char: m.teamB.character },
    ]);
    const highest = allScores.reduce((best, s) => s.pts > (best?.pts || 0) ? s : best, null);
    const closest = scored.reduce((best, m) => {
      const margin = Math.abs(m.teamA.points - m.teamB.points);
      return margin > 0 && (!best || margin < best.margin) ? { margin, teamA: m.teamA, teamB: m.teamB } : best;
    }, null);

    return {
      total: matchups.length,
      highestScore: highest,
      closestGame: closest,
    };
  }, [matchups]);

  // Total weeks for pagination
  const totalWeeks = useMemo(() => {
    if (!cupData) return 0;
    return Math.max(...Object.values(cupData).map(cd => cd.lastWeek || 0));
  }, [cupData]);

  if (sleeper.loading || !sleeper.data) return <LoadingSpinner text="Loading matchups..." />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">🏟️ MATCHUP CENTER</h1>
        <p className="text-sm text-gray-400 font-body">Every battle. Every score. Every rivalry.</p>
      </div>

      {/* KPI Rail */}
      {kpis && (
        <div className="flex justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <KpiCard emoji="🎮" label="Matchups" value={kpis.total} />
          <KpiCard emoji="🚀" label="Highest Score" value={kpis.highestScore?.pts.toFixed(1) || '—'} sub={kpis.highestScore?.char} />
          <KpiCard emoji="📸" label="Closest Game" value={kpis.closestGame ? kpis.closestGame.margin.toFixed(1) + ' pts' : '—'}
            sub={kpis.closestGame ? `${kpis.closestGame.teamA.character} vs ${kpis.closestGame.teamB.character}` : ''} />
        </div>
      )}

      {/* Week Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
        {Array.from({ length: totalWeeks }, (_, i) => i + 1).map(w => (
          <button
            key={w}
            onClick={() => { play('coin'); setSelectedWeek(w); setExpandedIdx(null); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
              w === week
                ? 'bg-mk-blue text-white shadow-lg shadow-mk-blue/30'
                : w > maxWeek
                  ? 'text-gray-600 bg-white/[0.02] cursor-not-allowed'
                  : 'text-gray-400 bg-white/5 hover:bg-white/10 hover:text-white'
            }`}
            disabled={w > maxWeek}
          >
            Wk {w}
          </button>
        ))}
      </div>

      {/* Cup Filter */}
      <div className="flex justify-center gap-2">
        {[{ key: 'all', label: '🏆 All Cups' }, ...CUP_KEYS.map(k => ({
          key: k, label: `${LEAGUE_META[k].emoji} ${LEAGUE_META[k].name.replace(' Cup', '')}`
        }))].map(tab => (
          <button
            key={tab.key}
            onClick={() => { play('coin'); setSelectedCup(tab.key); setExpandedIdx(null); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedCup === tab.key
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Matchup Grid */}
      {matchups.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🏁</p>
          <p className="font-display text-lg text-gray-400">No matchups for Week {week}</p>
          <p className="text-sm text-gray-600 font-body mt-1">The race hasn't started yet!</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matchups.map((m, i) => (
            <MatchupCard
              key={`${m.cupKey}-${m.teamA.ownerId}-${m.teamB.ownerId}`}
              teamA={m.teamA}
              teamB={m.teamB}
              cupKey={m.cupKey}
              week={m.week}
              aggregateH2H={aggregateH2H}
              expanded={expandedIdx === i}
              onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
