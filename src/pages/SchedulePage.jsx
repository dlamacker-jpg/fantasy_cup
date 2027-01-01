import { useState, useMemo } from 'react';
import { LEAGUES, LEAGUE_META, CHARACTER_IMAGES, CHARACTER_THEMES } from '../data/leagueConfig';
import { useSeason } from '../hooks/SeasonContext';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';

// ─── Parse a week's matchup array into pairs ───
function parseMatchups(weekData, rosterToOwner) {
  if (!weekData || weekData.length === 0) return [];
  const groups = {};
  weekData.forEach(m => {
    if (m.matchup_id == null) return;
    if (!groups[m.matchup_id]) groups[m.matchup_id] = [];
    groups[m.matchup_id].push(m);
  });
  return Object.values(groups)
    .filter(pair => pair.length === 2)
    .map(([a, b]) => {
      const infoA = rosterToOwner[a.roster_id] || {};
      const infoB = rosterToOwner[b.roster_id] || {};
      const ptsA = a.points || 0;
      const ptsB = b.points || 0;
      return {
        home: { ...infoA, rosterId: a.roster_id, points: ptsA },
        away: { ...infoB, rosterId: b.roster_id, points: ptsB },
        played: ptsA > 0 || ptsB > 0,
      };
    });
}

// ─── Single matchup race card ───
function RaceCard({ home, away, played, matchIndex }) {
  const homeWon = played && home.points > away.points;
  const awayWon = played && away.points > home.points;
  const homeTheme = CHARACTER_THEMES[home.character] || { primary: '#347fd3' };
  const awayTheme = CHARACTER_THEMES[away.character] || { primary: '#347fd3' };
  const margin = played ? Math.abs(home.points - away.points).toFixed(1) : null;

  const Lane = ({ team, isWinner, theme }) => {
    const avatarUrl = CHARACTER_IMAGES[team.character] || '/characters/mario.webp';
    return (
      <div className={`flex justify-between items-center px-4 py-[14px] gap-2 ${
        isWinner ? 'bg-gradient-to-r from-[#26b582]/20 to-transparent' : ''
      }`}>
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-[38px] h-[38px] rounded-full overflow-hidden shrink-0 border-2"
            style={{ borderColor: `${theme.primary}66`, background: `linear-gradient(145deg, ${theme.primary}, #202849)` }}
          >
            <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <span className="font-extrabold text-[14px] text-white block truncate">{team.character || 'Unknown'}</span>
            <small className="text-[10px] text-[#a3b0cc] block mt-0.5">{team.ownerName || 'Racer'}</small>
          </div>
        </div>
        {played ? (
          <span className={`font-display text-[26px] whitespace-nowrap tabular-nums ${isWinner ? 'text-[#5be5a7]' : 'text-white/70'}`}>
            {team.points.toFixed(2)}
          </span>
        ) : (
          <span className="text-gray-600 text-sm font-display">TBD</span>
        )}
      </div>
    );
  };

  return (
    <article
      className="border border-[#435176] rounded-[14px] overflow-hidden hover:border-[#6882b3] transition-colors relative"
      style={{ background: 'linear-gradient(140deg, #1e2545, #11182c)', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}
    >
      {/* Top accent — blend of both team colors */}
      <div className="h-[4px] flex">
        <div className="flex-1" style={{ background: homeTheme.primary }} />
        <div className="flex-1" style={{ background: awayTheme.primary }} />
      </div>

      {/* Match number badge */}
      <div className="absolute top-[8px] right-[10px] text-[9px] font-bold text-[#6b7ea6] tracking-wider">
        RACE {matchIndex + 1}
      </div>

      <Lane team={home} isWinner={homeWon} theme={homeTheme} />

      {/* VS divider */}
      <div className="flex items-center px-4 gap-2">
        <div className="flex-1 h-px bg-white/[.08]" />
        <span className="text-[9px] font-extrabold text-[#5a6d94] tracking-[.15em] uppercase">
          {played ? (margin !== '0.0' ? `Δ ${margin}` : 'TIE') : 'VS'}
        </span>
        <div className="flex-1 h-px bg-white/[.08]" />
      </div>

      <Lane team={away} isWinner={awayWon} theme={awayTheme} />
    </article>
  );
}

export default function SchedulePage({ sleeper }) {
  const { season } = useSeason();
  const [activeCup, setActiveCup] = useState('mushroom');
  const [viewMode, setViewMode] = useState('current');
  const [selectedOwner, setSelectedOwner] = useState('');

  const cupInfo = sleeper.data?.cupData?.[activeCup];
  const allMatchups = cupInfo?.allMatchups || {};
  const rosterToOwner = cupInfo?.rosterToOwner || {};
  const playoffWeekStart = cupInfo?.playoffWeekStart || 15;
  const lastWeek = cupInfo?.lastWeek || 0;

  const owners = useMemo(() => {
    const ownerMap = {};
    Object.values(rosterToOwner).forEach(info => {
      if (info.ownerId && !ownerMap[info.ownerId]) {
        ownerMap[info.ownerId] = info;
      }
    });
    return Object.values(ownerMap).sort((a, b) => (a.character || '').localeCompare(b.character || ''));
  }, [rosterToOwner]);

  const weeks = useMemo(() => {
    const result = [];
    for (let w = 1; w <= lastWeek; w++) {
      const matchups = parseMatchups(allMatchups[w], rosterToOwner);
      const isPlayoff = w >= playoffWeekStart;
      result.push({ week: w, matchups, isPlayoff });
    }
    return result;
  }, [allMatchups, rosterToOwner, lastWeek, playoffWeekStart]);

  const currentWeek = useMemo(() => {
    for (const w of weeks) {
      const allPlayed = w.matchups.length > 0 && w.matchups.every(m => m.played);
      if (!allPlayed) return w.week;
    }
    return lastWeek;
  }, [weeks, lastWeek]);

  const filteredWeeks = useMemo(() => {
    let filtered = weeks;
    if (viewMode === 'current') {
      filtered = weeks.filter(w => w.week === currentWeek);
    } else if (viewMode !== 'all') {
      // Individual week selected
      const weekNum = parseInt(viewMode, 10);
      if (!isNaN(weekNum)) {
        filtered = weeks.filter(w => w.week === weekNum);
      }
    }
    if (selectedOwner) {
      filtered = filtered.map(w => ({
        ...w,
        matchups: w.matchups.filter(m =>
          m.home.ownerId === selectedOwner || m.away.ownerId === selectedOwner
        ),
      })).filter(w => w.matchups.length > 0);
    }
    return filtered;
  }, [weeks, viewMode, currentWeek, selectedOwner]);

  const ownerRecord = useMemo(() => {
    if (!selectedOwner) return null;
    let wins = 0, losses = 0, ties = 0, pf = 0, pa = 0;
    weeks.forEach(w => {
      w.matchups.forEach(m => {
        const isHome = m.home.ownerId === selectedOwner;
        const isAway = m.away.ownerId === selectedOwner;
        if (!isHome && !isAway) return;
        if (!m.played) return;
        const myPts = isHome ? m.home.points : m.away.points;
        const oppPts = isHome ? m.away.points : m.home.points;
        pf += myPts; pa += oppPts;
        if (myPts > oppPts) wins++;
        else if (oppPts > myPts) losses++;
        else ties++;
      });
    });
    return { wins, losses, ties, pf, pa };
  }, [selectedOwner, weeks]);

  // Week buttons for quick navigation
  const weekButtons = useMemo(() => {
    const btns = [
      { id: 'all', label: 'All weeks' },
      { id: 'current', label: '⚡ Current' },
    ];
    for (let w = 1; w <= lastWeek; w++) {
      btns.push({ id: String(w), label: `${w}`, isCurrent: w === currentWeek });
    }
    return btns;
  }, [lastWeek, currentWeek]);

  if (sleeper.loading || !sleeper.data) return <LoadingSpinner message="Loading schedule..." />;
  if (!cupInfo) return <div className="text-center py-20 text-gray-400">No schedule data available.</div>;

  return (
    <div className="space-y-0 max-w-[1200px] mx-auto">
      {/* ─── Hero (illustrated paddock background) ─── */}
      <section
        className="rounded-[19px] border border-[#49659a] overflow-hidden flex items-end"
        style={{
          background: "linear-gradient(180deg, #080d1f40, #080d1fe8), url(/racers/paddock.webp) center 45% / cover no-repeat",
          minHeight: '300px',
          boxShadow: '0 20px 50px rgba(0,0,0,.44)',
        }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 pb-8 pt-20" style={{ textShadow: '0 2px 12px #000' }}>
          <p className="text-[12px] text-[#5bccff] font-extrabold tracking-[.23em] uppercase mb-2">
            Race Calendar / {season} Season
          </p>
          <h1 className="font-display text-[clamp(42px,6vw,72px)] leading-none tracking-[.025em] text-white uppercase mb-2">
            The Race Schedule
          </h1>
          <p className="text-[#d2d9ec] text-[14px]">Every cup. Every head-to-head. Every week on the grid.</p>
        </div>
      </section>

      {/* ─── Control Bar ─── */}
      <div className="flex gap-[10px] justify-between flex-wrap items-center mt-5 mb-5 px-1">
        {/* Cup tabs */}
        <div className="flex gap-[5px] p-[5px] rounded-[10px] border border-[#3a4569]" style={{ background: '#151c35' }}>
          {Object.entries(LEAGUE_META).map(([key, c]) => (
            <button key={key} onClick={() => setActiveCup(key)}
              className={`border-0 px-[13px] py-[10px] rounded-[7px] text-[12px] font-extrabold transition ${
                activeCup === key
                  ? 'bg-[#3079bd] text-white shadow-[0_2px_10px_rgba(48,121,189,0.4)]'
                  : 'bg-transparent text-[#adb9d3] hover:text-white'
              }`}>
              {c.emoji} {c.name}
            </button>
          ))}
        </div>

        {/* Week buttons */}
        <div className="flex gap-[5px] p-[5px] rounded-[10px] border border-[#3a4569] flex-wrap items-center" style={{ background: '#151c35' }}>
          {weekButtons.map(w => {
            const isActive = viewMode === w.id;
            const isCurrentWeekNum = w.isCurrent && !isActive;
            return (
              <button key={w.id} onClick={() => setViewMode(w.id)}
                className={`border-0 rounded-[7px] text-[12px] font-extrabold transition ${
                  w.id === 'all' || w.id === 'current' ? 'px-[13px] py-[10px]' : 'px-[10px] py-[10px] min-w-[34px]'
                } ${
                  isActive
                    ? 'bg-[#ffca39] text-[#17162c] shadow-[0_2px_10px_rgba(255,202,57,0.3)]'
                    : isCurrentWeekNum
                      ? 'bg-[#49c9ff]/20 text-[#49c9ff] ring-1 ring-[#49c9ff]/40'
                      : 'bg-transparent text-[#adb9d3] hover:text-white'
                }`}>
                {w.label}
              </button>
            );
          })}
        </div>

        {/* Racer filter dropdown */}
        <select
          value={selectedOwner}
          onChange={e => setSelectedOwner(e.target.value)}
          className="border border-[#465174] rounded-lg px-[13px] py-[10px] text-[12px] text-white focus:outline-none focus:border-[#53c9ff]"
          style={{ background: '#19213b' }}
        >
          <option value="">All racers</option>
          {owners.map(o => (
            <option key={o.ownerId} value={o.ownerId}>{o.character} — {o.ownerName}</option>
          ))}
        </select>
      </div>

      {/* Owner record strip */}
      {ownerRecord && (
        <div className="flex items-center gap-3 mb-4 px-1 text-xs">
          <span className="text-green-400 font-bold">{ownerRecord.wins}W</span>
          <span className="text-gray-600">-</span>
          <span className="text-red-400 font-bold">{ownerRecord.losses}L</span>
          {ownerRecord.ties > 0 && <>
            <span className="text-gray-600">-</span>
            <span className="text-yellow-400 font-bold">{ownerRecord.ties}T</span>
          </>}
          <span className="text-gray-600">|</span>
          <span className="text-gray-400">{ownerRecord.pf.toFixed(1)} PF</span>
        </div>
      )}

      {/* ─── Matchup Weeks ─── */}
      {filteredWeeks.length === 0 ? (
        <div className="border border-[#405074] rounded-[12px] p-10 text-center text-[#b4bfd5]">
          Connect your live {LEAGUE_META[activeCup]?.name} schedule to display matchups here.
        </div>
      ) : (
        filteredWeeks.map(w => {
          const isCurrent = w.week === currentWeek;
          return (
            <div key={w.week} className="mb-5">
              {/* Round header */}
              <div className="flex justify-between items-center mt-6 mb-3 px-1">
                <h2 className="font-display text-[30px] text-white uppercase m-0 tracking-[.025em]">Week {w.week}</h2>
                <div className="flex gap-2">
                  {isCurrent && (
                    <span className="border border-[#49c5ff] text-[#70d2ff] rounded-[20px] px-[11px] py-[5px] text-[10px] font-extrabold uppercase">
                      Current week
                    </span>
                  )}
                  {w.isPlayoff && (
                    <span className="border border-purple-500/40 text-purple-400 rounded-[20px] px-[11px] py-[5px] text-[10px] font-extrabold uppercase">
                      Playoffs
                    </span>
                  )}
                </div>
              </div>

              {/* Matchup grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[13px]">
                {w.matchups.map((m, i) => (
                  <RaceCard key={i} {...m} matchIndex={i} />
                ))}
              </div>
            </div>
          );
        })
      )}

      {/* Meta footnote */}
      <p className="text-[11px] text-[#96a7c7] mt-7 px-1">
        Green scores mark matchup winners. Current week is outlined in blue. Playoff weeks start at Week {playoffWeekStart}.
      </p>
    </div>
  );
}
