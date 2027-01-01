import { useState, useMemo, useEffect, useCallback } from 'react';
import { LEAGUE_META, CHARACTER_THEMES, getLeaguesForSeason } from '../data/leagueConfig';
import { useSeason } from '../hooks/SeasonContext';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSound } from '../hooks/useSoundEffects';
import { buildPredictions, SIMULATIONS, PLAYOFF_SPOTS } from '../utils/playoffModel';

// ═══════════════════════════════════════════════
// Playoff Predictor — Monte Carlo sim + SOS
// ═══════════════════════════════════════════════

const CUP_TABS = ['mushroom', 'flower', 'star'];
const API = 'https://api.sleeper.app/v1';
const fetchJSON = (url) => fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status}`); return r.json(); });

// ─── Sub-components ───

function PlayoffBar({ pct, color, label }) {
  return (
    <div className="flex items-center gap-2 flex-1">
      <span className="text-[10px] text-gray-500 w-8 text-right shrink-0">{label}</span>
      <div className="flex-1 h-3 bg-white/[0.05] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.max(pct, 1)}%`, background: color }}
        />
      </div>
      <span className="text-[10px] font-bold w-12 text-right" style={{ color }}>
        {pct.toFixed(1)}%
      </span>
    </div>
  );
}

function PredictionCard({ entry, expanded, onToggle, hasRealSchedule }) {
  const { play } = useSound();
  const theme = CHARACTER_THEMES[entry.character] || { primary: '#666' };

  const statusColor =
    entry.playoffPct >= 90 ? '#43B047' :
    entry.playoffPct >= 60 ? '#049CD8' :
    entry.playoffPct >= 30 ? '#FBBE00' :
    entry.playoffPct >= 10 ? '#E58821' :
    '#E52521';

  const statusLabel =
    entry.playoffPct >= 99 ? 'CLINCHED' :
    entry.playoffPct >= 90 ? 'LIKELY' :
    entry.playoffPct >= 60 ? 'PROBABLE' :
    entry.playoffPct >= 30 ? 'POSSIBLE' :
    entry.playoffPct >= 10 ? 'LONG SHOT' :
    entry.playoffPct > 0 ? 'UNLIKELY' :
    'ELIMINATED';

  return (
    <div className="border border-white/10 rounded-2xl overflow-hidden transition-all hover:border-white/20 bg-white/[0.02]">
      <button onClick={() => { play('coin'); onToggle(); }} className="w-full px-4 py-4 text-left">
        <div className="flex items-center gap-3">
          {/* Rank */}
          <span className="w-7 text-center font-display text-sm text-gray-500 shrink-0">
            {entry.regRank}
          </span>

          {/* Character */}
          <CharacterBadge character={entry.character} size="sm" noLink />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="font-body font-bold text-sm text-white truncate">{entry.character}</p>
            <p className="text-[10px] text-gray-500">
              {entry.currentWins}W-{entry.currentLosses}L · {entry.avgPPG.toFixed(1)} PPG
            </p>
          </div>

          {/* Playoff % */}
          <div className="text-right shrink-0">
            <p className="font-display text-xl" style={{ color: statusColor }}>
              {entry.playoffPct.toFixed(0)}%
            </p>
            <span
              className="text-[9px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: `${statusColor}20`, color: statusColor }}
            >
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Mini playoff bar */}
        <div className="mt-2">
          <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${Math.max(entry.playoffPct, 1)}%`,
                background: `linear-gradient(90deg, ${theme.primary}80, ${theme.primary})`,
              }}
            />
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
          {/* Detailed bars */}
          <PlayoffBar pct={entry.playoffPct} color="#43B047" label="In" />
          <PlayoffBar pct={entry.byePct} color="#049CD8" label="Bye" />

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="bg-white/[0.03] rounded-lg p-2 text-center">
              <p className="text-[10px] text-gray-500">Proj. Wins</p>
              <p className="font-display text-sm text-white">{entry.avgProjectedWins.toFixed(1)}</p>
            </div>
            <div className="bg-white/[0.03] rounded-lg p-2 text-center">
              <p className="text-[10px] text-gray-500">Rem. SOS</p>
              <p className="font-display text-sm text-white">
                {hasRealSchedule && entry.remainingSOS > 0 ? entry.remainingSOS.toFixed(1) : '—'}
              </p>
            </div>
            <div className="bg-white/[0.03] rounded-lg p-2 text-center">
              <p className="text-[10px] text-gray-500">Avg PPG</p>
              <p className="font-display text-sm text-white">{entry.avgPPG.toFixed(1)}</p>
            </div>
            <div className="bg-white/[0.03] rounded-lg p-2 text-center">
              <p className="text-[10px] text-gray-500">Consistency</p>
              <p className="font-display text-sm text-white">±{entry.consistency.toFixed(1)}</p>
            </div>
          </div>

          {/* Projected finish distribution */}
          <div className="mt-2 pt-2 border-t border-white/5">
            <p className="text-[10px] text-gray-500 mb-1.5">Projected Finish Distribution</p>
            <div className="flex gap-0.5">
              {Array.from({ length: 12 }, (_, i) => i + 1).map(rank => {
                const pct = ((entry.rankDist[rank] || 0) / SIMULATIONS) * 100;
                const isPlayoff = rank <= PLAYOFF_SPOTS;
                return (
                  <div key={rank} className="flex-1 text-center">
                    <div className="h-12 flex items-end justify-center">
                      <div
                        className="w-full rounded-t transition-all"
                        style={{
                          height: `${Math.max(pct * 1.2, 1)}%`,
                          background: isPlayoff
                            ? `${theme.primary}${pct > 5 ? 'CC' : '40'}`
                            : `#ffffff${pct > 5 ? '20' : '08'}`,
                        }}
                      />
                    </div>
                    <span className={`text-[8px] ${isPlayoff ? 'text-gray-400' : 'text-gray-600'}`}>
                      {rank}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-between mt-0.5">
              <span className="text-[8px] text-gray-600">← Playoff</span>
              <span className="text-[8px] text-gray-600">Out →</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SOSTable({ results }) {
  const withSOS = results.filter(r => r.remainingSOS > 0);
  if (withSOS.length === 0) return null;

  const sorted = [...withSOS].sort((a, b) => a.remainingSOS - b.remainingSOS);
  const maxSOS = Math.max(...sorted.map(s => s.remainingSOS));
  const minSOS = Math.min(...sorted.map(s => s.remainingSOS));
  const range = maxSOS - minSOS || 1;

  return (
    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
      <h3 className="font-display text-xs text-gray-400 mb-3">📅 REMAINING STRENGTH OF SCHEDULE</h3>
      <div className="space-y-1.5">
        {sorted.map((entry, i) => {
          const pct = ((entry.remainingSOS - minSOS) / range) * 100;
          const difficulty = pct > 66 ? '#E52521' : pct > 33 ? '#FBBE00' : '#43B047';

          return (
            <div key={entry.rosterId} className="flex items-center gap-2">
              <span className="text-[10px] text-gray-600 w-5 text-right">{i + 1}</span>
              <CharacterBadge character={entry.character} size="xs" noLink />
              <span className="text-xs text-gray-300 w-24 truncate">{entry.character}</span>
              <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.max(pct, 5)}%`, background: difficulty }}
                />
              </div>
              <span className="text-[10px] font-mono w-10 text-right" style={{ color: difficulty }}>
                {entry.remainingSOS.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>
      <p className="text-[9px] text-gray-600 mt-2">Lower = easier remaining schedule (opponent avg PPG)</p>
    </div>
  );
}

// ─── Main component ───

export default function PlayoffPredictor({ sleeper }) {
  const { play } = useSound();
  const { season } = useSeason();
  const [activeCup, setActiveCup] = useState('mushroom');
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [futureMatchups, setFutureMatchups] = useState({}); // cupKey → { week: data[] }
  const [fetchingFuture, setFetchingFuture] = useState(false);

  const { cupData } = sleeper.data || {};

  // Fetch future week matchups that useSleeper doesn't include
  const fetchFutureMatchups = useCallback(async () => {
    if (!cupData) return;
    setFetchingFuture(true);
    try {
      const seasonLeagues = getLeaguesForSeason(season);
      const newFuture = {};

      for (const cupKey of CUP_TABS) {
        const cd = cupData[cupKey];
        const league = seasonLeagues[cupKey];
        if (!cd || !league) continue;

        // Find last scored week
        let lastScored = 0;
        for (let w = 1; w < cd.playoffWeekStart; w++) {
          const wd = cd.allMatchups[w];
          if (wd && wd.some(m => (m.points || 0) > 0)) lastScored = w;
        }

        // Fetch weeks beyond lastScored up to playoffWeekStart
        const weeksToFetch = [];
        for (let w = lastScored + 1; w < cd.playoffWeekStart; w++) {
          if (!cd.allMatchups[w] || cd.allMatchups[w].length === 0) {
            weeksToFetch.push(w);
          }
        }

        if (weeksToFetch.length === 0) {
          newFuture[cupKey] = {};
          continue;
        }

        const responses = await Promise.all(
          weeksToFetch.map(w =>
            fetchJSON(`${API}/league/${league.id}/matchups/${w}`).catch(() => [])
          )
        );

        const cupFuture = {};
        weeksToFetch.forEach((w, idx) => {
          if (responses[idx] && responses[idx].length > 0) {
            cupFuture[w] = responses[idx];
          }
        });
        newFuture[cupKey] = cupFuture;
      }

      setFutureMatchups(newFuture);
    } catch (err) {
      console.error('Failed to fetch future matchups:', err);
    } finally {
      setFetchingFuture(false);
    }
  }, [cupData, season]);

  useEffect(() => {
    if (cupData && Object.keys(futureMatchups).length === 0) {
      fetchFutureMatchups();
    }
  }, [cupData, fetchFutureMatchups]);

  // Run predictions for active cup
  const predictions = useMemo(() => {
    if (!cupData || !cupData[activeCup]) return null;
    return buildPredictions(cupData[activeCup], futureMatchups[activeCup] || {});
  }, [cupData, activeCup, futureMatchups]);

  if (sleeper.loading || !sleeper.data || fetchingFuture) {
    return <LoadingSpinner text="Running simulations..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">🔮 PLAYOFF PREDICTOR</h1>
        <p className="text-sm text-gray-400 font-body">
          Monte Carlo simulation based on remaining SOS and current standings
        </p>
      </div>

      {/* Cup Tabs */}
      <div className="flex justify-center gap-2">
        {CUP_TABS.map(cup => {
          const meta = LEAGUE_META[cup];
          const isActive = activeCup === cup;
          return (
            <button
              key={cup}
              onClick={() => { setActiveCup(cup); setExpandedIdx(null); play('coin'); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'text-white shadow-lg'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
              style={isActive ? { background: meta.color, boxShadow: `0 4px 15px ${meta.color}40` } : {}}
            >
              {meta.emoji} {meta.name}
            </button>
          );
        })}
      </div>

      {!predictions ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🏁</p>
          <p className="font-display text-lg text-gray-400">No data yet</p>
          <p className="text-sm text-gray-600 font-body">The season hasn't started for this cup!</p>
        </div>
      ) : (
        <>
          {/* KPI Rail */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Week</p>
              <p className="font-display text-xl text-white">{predictions.currentWeek}</p>
              <p className="text-[10px] text-gray-500">of {predictions.playoffWeekStart - 1}</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Remaining</p>
              <p className="font-display text-xl text-mk-gold">{predictions.remainingWeeks}</p>
              <p className="text-[10px] text-gray-500">weeks left</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Simulations</p>
              <p className="font-display text-xl text-mk-blue">{(SIMULATIONS).toLocaleString()}</p>
              <p className="text-[10px] text-gray-500">Monte Carlo runs</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Playoff Spots</p>
              <p className="font-display text-xl text-green-400">{PLAYOFF_SPOTS}</p>
              <p className="text-[10px] text-gray-500">of {predictions.results.length}</p>
            </div>
          </div>

          {/* Schedule mode indicator */}
          {!predictions.hasRealSchedule && predictions.remainingWeeks > 0 && (
            <div className="text-center text-[10px] text-gray-600 bg-white/[0.02] border border-white/5 rounded-lg px-3 py-1.5">
              ⚠️ Future schedule not yet available — using randomized matchups for simulations
            </div>
          )}

          {/* Prediction Cards */}
          <div className="space-y-2">
            {predictions.results.map((entry, i) => (
              <PredictionCard
                key={entry.rosterId}
                entry={entry}
                expanded={expandedIdx === i}
                onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
                hasRealSchedule={predictions.hasRealSchedule}
              />
            ))}
          </div>

          {/* SOS Table — only when real schedule data exists */}
          {predictions.hasRealSchedule && predictions.remainingWeeks > 0 && (
            <SOSTable results={predictions.results} />
          )}

          {/* Methodology */}
          <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4 text-xs text-gray-500 font-body">
            <p className="font-display text-gray-400 text-[11px] mb-1">📐 METHODOLOGY</p>
            <p>
              Playoff odds are calculated via {SIMULATIONS.toLocaleString()} Monte Carlo simulations.
              Each team's weekly scoring is modeled as a normal distribution based on their season
              performance (mean and standard deviation). For each simulation, remaining games are played
              using random draws from each team's distribution against their {predictions.hasRealSchedule ? 'actual scheduled opponents' : 'randomly paired opponents'}.
              Final standings use wins with total points as tiebreaker.
              {predictions.hasRealSchedule && ' Remaining SOS shows the average projected PPG of each team\'s future opponents — lower means an easier path.'}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
