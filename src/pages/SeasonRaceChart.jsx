import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { OWNERS, LEAGUE_META, CHARACTER_THEMES, DEPARTED_OWNER_IDS,
  REG_SEASON_POINTS, PLAYOFF_POINTS, CONSOLATION_POINTS, BONUS_CONFIG } from '../data/leagueConfig';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSound } from '../hooks/useSoundEffects';

// ═══════════════════════════════════════════════
// Season Race Chart — Animated cumulative points race
// ═══════════════════════════════════════════════

/**
 * Build week-by-week cumulative points for each owner.
 * Points come from: weekly matchup win/loss across all cups → reg season rank → points.
 * We simulate running standings each week to award points progressively.
 */
function buildRaceData(cupData) {
  if (!cupData) return { weeks: [], owners: {} };

  const maxWeek = Math.max(...Object.values(cupData).map(cd => cd.lastWeek || 0));
  const owners = {}; // ownerId → { character, ownerName, cumulative: [weekPts...], weeklyFpts: [] }

  // Initialize owners
  for (const cd of Object.values(cupData)) {
    for (const info of Object.values(cd.rosterToOwner)) {
      if (DEPARTED_OWNER_IDS.has(info.ownerId)) continue;
      if (!owners[info.ownerId]) {
        owners[info.ownerId] = {
          ownerId: info.ownerId,
          character: info.character,
          ownerName: info.ownerName,
          cumulative: [],
          weeklyFpts: [],
        };
      }
    }
  }

  // For each week, compute total fantasy points scored and running W/L → rank → Cup points
  // We'll use cumulative total fantasy points (simpler and more intuitive for a race)
  for (let week = 1; week <= maxWeek; week++) {
    // Sum each owner's total points this week across all cups
    const weekPts = {};
    for (const [cupKey, cd] of Object.entries(cupData)) {
      const wd = cd.allMatchups[week];
      if (!wd) continue;
      wd.forEach(m => {
        const info = cd.rosterToOwner[m.roster_id];
        if (!info || DEPARTED_OWNER_IDS.has(info.ownerId)) return;
        weekPts[info.ownerId] = (weekPts[info.ownerId] || 0) + (m.points || 0);
      });
    }

    // Add to cumulative
    for (const [ownerId, o] of Object.entries(owners)) {
      const prev = o.cumulative.length > 0 ? o.cumulative[o.cumulative.length - 1] : 0;
      const thisWeek = weekPts[ownerId] || 0;
      o.cumulative.push(prev + thisWeek);
      o.weeklyFpts.push(thisWeek);
    }
  }

  return { weeks: Array.from({ length: maxWeek }, (_, i) => i + 1), owners };
}

function RaceBar({ owner, value, maxValue, rank, isPlaying, week }) {
  const theme = CHARACTER_THEMES[owner.character] || { primary: '#666' };
  const pct = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <div className="flex items-center gap-2 h-9">
      {/* Rank */}
      <span className={`w-6 text-right font-display text-sm shrink-0 ${rank <= 3 ? 'text-mk-gold' : 'text-gray-500'}`}>
        {rank}
      </span>
      {/* Character */}
      <div className="w-7 shrink-0">
        <CharacterBadge character={owner.character} size="xs" noLink />
      </div>
      {/* Name */}
      <span className="w-24 sm:w-32 text-xs font-bold text-gray-300 truncate shrink-0">{owner.character}</span>
      {/* Bar */}
      <div className="flex-1 h-7 bg-white/[0.03] rounded-full overflow-hidden relative">
        <div
          className="h-full rounded-full flex items-center justify-end pr-2 transition-all"
          style={{
            width: `${Math.max(pct, 2)}%`,
            background: `linear-gradient(90deg, ${theme.primary}60, ${theme.primary})`,
            transitionDuration: isPlaying ? '800ms' : '300ms',
            transitionTimingFunction: 'ease-out',
          }}
        >
          {pct > 15 && (
            <span className="text-[10px] font-bold text-white drop-shadow">{value.toFixed(0)}</span>
          )}
        </div>
        {pct <= 15 && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 font-mono">{value.toFixed(0)}</span>
        )}
      </div>
    </div>
  );
}

export default function SeasonRaceChart({ sleeper }) {
  const { play: playSound } = useSound();
  const [currentWeek, setCurrentWeek] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const { cupData } = sleeper.data || {};
  const { weeks, owners } = useMemo(() => buildRaceData(cupData), [cupData]);

  // Current frame: get cumulative values up to currentWeek
  const frame = useMemo(() => {
    if (weeks.length === 0) return [];
    const idx = Math.min(currentWeek, weeks.length - 1);
    return Object.values(owners)
      .map(o => ({
        ...o,
        value: idx >= 0 ? o.cumulative[idx] : 0,
        weekPts: idx >= 0 ? o.weeklyFpts[idx] : 0,
      }))
      .sort((a, b) => b.value - a.value)
      .map((o, i) => ({ ...o, rank: i + 1 }));
  }, [owners, currentWeek, weeks]);

  const maxValue = frame.length > 0 ? Math.max(...frame.map(f => f.value), 1) : 1;

  // Init to last available week
  useEffect(() => {
    if (weeks.length > 0 && currentWeek === 0) {
      setCurrentWeek(weeks.length - 1);
    }
  }, [weeks]);

  // Play animation
  const play = useCallback(() => {
    setCurrentWeek(0);
    setIsPlaying(true);
    playSound('coin');
  }, [playSound]);

  useEffect(() => {
    if (!isPlaying) return;
    if (currentWeek >= weeks.length - 1) {
      setIsPlaying(false);
      return;
    }
    timerRef.current = setTimeout(() => {
      setCurrentWeek(w => w + 1);
    }, 1000);
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, currentWeek, weeks.length]);

  const stop = () => {
    setIsPlaying(false);
    clearTimeout(timerRef.current);
  };

  if (sleeper.loading || !sleeper.data) return <LoadingSpinner text="Building the race..." />;
  if (weeks.length === 0) return (
    <div className="text-center py-20">
      <p className="text-4xl mb-3">🏎️</p>
      <p className="font-display text-lg text-gray-400">No race data yet</p>
      <p className="text-sm text-gray-600 font-body">The season hasn't started!</p>
    </div>
  );

  const weekLabel = weeks[Math.min(currentWeek, weeks.length - 1)];
  const leader = frame[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-3xl text-white mb-1">🏎️ SEASON RACE</h1>
        <p className="text-sm text-gray-400 font-body">Watch the points race unfold week by week</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={isPlaying ? stop : play}
          className="px-5 py-2.5 rounded-xl font-display text-sm transition-all active:scale-95 bg-mk-blue text-white hover:bg-mk-blue/80 shadow-lg shadow-mk-blue/20"
        >
          {isPlaying ? '⏸ Pause' : '▶️ Play Race'}
        </button>
        <button
          onClick={() => { stop(); setCurrentWeek(weeks.length - 1); }}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-gray-400 bg-white/5 hover:bg-white/10 hover:text-white transition"
        >
          ⏭ End
        </button>
      </div>

      {/* Week indicator */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-2.5">
          <span className="font-display text-lg text-mk-gold">WEEK {weekLabel}</span>
          {leader && (
            <span className="text-xs text-gray-400 font-body">
              👑 {leader.character} leads with {leader.value.toFixed(0)} pts
            </span>
          )}
        </div>
      </div>

      {/* Week scrubber */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
        {weeks.map((w, i) => (
          <button
            key={w}
            onClick={() => { stop(); setCurrentWeek(i); playSound('coin'); }}
            className={`w-8 h-8 rounded-lg text-[10px] font-bold transition-all shrink-0 ${
              i === currentWeek
                ? 'bg-mk-gold text-mk-darker'
                : i <= currentWeek
                  ? 'bg-white/10 text-white'
                  : 'bg-white/[0.03] text-gray-600'
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      {/* Race Bars */}
      <div className="space-y-1.5 bg-white/[0.02] border border-white/5 rounded-2xl p-4">
        {frame.map(entry => (
          <RaceBar
            key={entry.ownerId}
            owner={entry}
            value={entry.value}
            maxValue={maxValue}
            rank={entry.rank}
            isPlaying={isPlaying}
            week={weekLabel}
          />
        ))}
      </div>

      {/* Weekly Movers */}
      {currentWeek > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[...frame].sort((a, b) => b.weekPts - a.weekPts).slice(0, 3).map((entry, i) => (
            <div key={entry.ownerId} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="text-lg">{['🥇', '🥈', '🥉'][i]}</span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{entry.character}</p>
                <p className="text-[10px] text-gray-500">+{entry.weekPts.toFixed(1)} this week</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
