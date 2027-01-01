import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import CharacterBadge from '../components/CharacterBadge';
import PlaceBadge, { getOrdinal } from '../components/PlaceBadge';
import { LEAGUES, CHARACTER_THEMES, CHARACTER_IMAGES, TIER_CONFIG } from '../data/leagueConfig';
import RaceTrack from '../components/RaceTrack';
import { api } from '../hooks/useApi';

// ─── Score helpers ───
function getScore(team, mode) {
  if (mode === 'regular') return team.totalRegPoints || 0;
  if (mode === 'playoff') return team.totalPlayoffPoints || 0;
  return team.totalCupPoints || 0;
}

function getRankDelta(team, sorted) {
  // previousPlace is based on the order before bonus/playoff — approximate via regPoints rank
  // For now, compare current place to index position (will show — if no movement data)
  return 0;
}

// ─── Podium Section (illustrated stage) ───
function PodiumScene({ top3, mode, selected, onSelect }) {
  // Display order: 2nd, 1st, 3rd
  const displayOrder = [top3[1], top3[0], top3[2]];
  const placeLabels = [2, 1, 3];
  const heights = ['87px', '126px', '70px'];
  const medalColors = ['var(--medal-silver)', 'var(--medal-gold)', 'var(--medal-bronze)'];

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-[#4265a9] min-h-[460px] px-5 pt-5 pb-0"
      style={{
        background: `linear-gradient(to bottom, rgba(5,10,32,.1), rgba(5,10,32,.02) 45%, rgba(5,10,32,.05)), url('/leaderboard/podium-stage.webp') center bottom/cover no-repeat`,
        boxShadow: '0 22px 48px #0008, inset 0 0 30px #08142d',
      }}
    >
      {/* Scene header */}
      <div className="relative z-10 flex justify-between items-center gap-3 mb-2" style={{ textShadow: '0 2px 8px #000' }}>
        <h2 className="text-[13px] sm:text-[15px] font-black tracking-[0.12em] uppercase text-white bg-[#09112bbd] border border-[#5c74a9] px-3 py-2 rounded-[10px]">
          Championship Podium
        </h2>
        <span className="text-[11px] text-[#a8f2c4] font-black tracking-[0.12em] bg-[#09112bbd] px-3 py-2 rounded-[10px] flex items-center gap-2">
          <span className="w-[7px] h-[7px] bg-[#42e888] rounded-full shadow-[0_0_9px_#42e888] inline-block" />
          2026 Standings
        </span>
      </div>

      {/* Podium entries */}
      <div className="relative grid grid-cols-3 items-end gap-0 min-h-[394px] max-w-[810px] mx-auto">
        {displayOrder.map((team, i) => {
          if (!team) return <div key={i} />;
          const place = placeLabels[i];
          const theme = CHARACTER_THEMES[team.character] || {};
          const avatarUrl = CHARACTER_IMAGES[team.character];
          const medalColor = place === 1 ? '#ffd22e' : place === 2 ? '#c7d5e7' : '#f5a25c';
          const isSelected = selected === team.ownerId;
          const score = getScore(team, mode);

          return (
            <button
              key={team.ownerId}
              type="button"
              className="relative z-[1] border-0 bg-none text-inherit p-0 min-w-0 text-center cursor-pointer self-end group"
              onClick={() => onSelect(team.ownerId)}
              aria-pressed={isSelected}
              aria-label={`${place} place: ${team.character}, ${score} points`}
            >
              <div
                className="flex flex-col items-center gap-1 rounded-[14px] transition-transform group-hover:-translate-y-1.5 mx-[7%] p-2.5 sm:p-3"
                style={{
                  background: 'linear-gradient(160deg, #0a112de8, #172a58e0)',
                  border: `1px solid ${medalColor}bf`,
                  boxShadow: `0 9px 30px #0009, 0 0 25px ${medalColor}2e`,
                }}
              >
                {/* Avatar */}
                <div
                  className={`rounded-full overflow-hidden flex-shrink-0 ${place === 1 ? 'w-[76px] h-[76px] sm:w-[76px] sm:h-[76px]' : 'w-[60px] h-[60px]'}`}
                  style={{
                    border: `3px solid ${medalColor}`,
                    boxShadow: `0 0 18px ${medalColor}a6`,
                    background: `radial-gradient(circle at 35% 25%, #fff5, ${theme.primary || '#326af5'} 50%, #171a3d)`,
                  }}
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={team.character} className="w-full h-full object-cover object-center" loading="eager" />
                  ) : (
                    <span className="flex items-center justify-center w-full h-full text-white font-black text-xl">
                      {theme.initial || team.character.slice(0, 2)}
                    </span>
                  )}
                </div>

                {/* Name & manager */}
                <div className="font-black text-[clamp(12px,1.4vw,17px)] text-white whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                  {team.character}
                </div>
                <div className="text-[11px] text-[#d3dcfa] hidden sm:block">{team.ownerName}</div>

                {/* Score */}
                <div className="font-black text-[clamp(22px,2.6vw,30px)] leading-none tabular-nums" style={{ color: medalColor }}>
                  {score}
                  <span className="text-[10px] text-[#cbd4ed] tracking-[0.1em] ml-1">PTS</span>
                </div>
              </div>

              {/* Place number block (transparent over stage art) */}
              <div className="block" style={{ height: heights[i] }}>
                <strong
                  className="inline-block mt-[7px] font-black text-[24px] sm:text-[24px]"
                  style={{ color: medalColor, textShadow: '0 3px 5px #000, 0 0 10px #000' }}
                >
                  {place}
                </strong>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ─── Score Toggle ───
function ScoreToggle({ mode, setMode }) {
  const modes = [
    { key: 'total', label: 'Total' },
    { key: 'regular', label: 'Regular' },
    { key: 'playoff', label: 'Playoff' },
  ];
  return (
    <div className="flex bg-[#0b1128] border border-[#303a66] p-1 rounded-xl">
      {modes.map(m => (
        <button
          key={m.key}
          type="button"
          onClick={() => setMode(m.key)}
          className={`border-0 rounded-[9px] px-3 py-2.5 font-extrabold text-sm transition-all ${
            mode === m.key
              ? 'bg-[#167bc2] text-white shadow-[0_2px_12px_#168aca66]'
              : 'bg-transparent text-[#a0a9c5] hover:text-white'
          }`}
          aria-pressed={mode === m.key}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

// ─── Standings Table Row ───
function StandingsRow({ team, rank, maxScore, mode, isSelected, onSelect }) {
  const theme = CHARACTER_THEMES[team.character] || {};
  const score = getScore(team, mode);
  const barWidth = Math.max(3, (score / maxScore) * 100);
  const avatarUrl = CHARACTER_IMAGES[team.character];

  return (
    <button
      type="button"
      onClick={() => onSelect(team.ownerId)}
      className={`w-full border rounded-[10px] grid items-center gap-2 px-3 py-2.5 text-left min-h-[51px] transition-all cursor-pointer ${
        isSelected
          ? 'bg-[#1d2a50] border-[#4ca7ed]'
          : 'bg-[#0d132b] border-transparent hover:bg-[#1d2a50] hover:border-[#4ca7ed]'
      }`}
      style={{
        gridTemplateColumns: '32px 38px minmax(100px, 1fr) 64px 44px',
        '--racer': theme.primary || '#167bc2',
      }}
      aria-pressed={isSelected}
    >
      {/* Rank */}
      <span className={`text-[13px] font-black ${rank <= 3 ? 'text-[#ffd22e]' : 'text-[#a0a9c5]'}`}>
        {rank}
      </span>

      {/* Avatar dot */}
      <div
        className="w-[31px] h-[31px] rounded-full grid place-items-center text-[11px] font-black border-2 border-white/25 overflow-hidden"
        style={{ background: theme.primary || '#167bc2' }}
      >
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="text-white">{theme.initial || team.character.slice(0, 2)}</span>
        )}
      </div>

      {/* Name + bar */}
      <div className="min-w-0">
        <span className="font-black text-white text-sm block overflow-hidden text-ellipsis whitespace-nowrap">
          {team.character}
          <small className="block text-[#a0a9c5] font-medium text-[10px]">{team.ownerName}</small>
        </span>
        <div className="h-2 rounded-full bg-[#283355] overflow-hidden mt-1">
          <div
            className="h-full rounded-full"
            style={{
              width: `${barWidth}%`,
              background: `linear-gradient(90deg, ${theme.primary || '#167bc2'}, color-mix(in srgb, ${theme.primary || '#167bc2'} 40%, white))`,
            }}
          />
        </div>
      </div>

      {/* Points */}
      <span className="text-right font-black tabular-nums text-white text-sm">{score}</span>

      {/* Delta placeholder */}
      <span className="text-right text-[#6ee5a0] text-[11px] font-black hidden sm:block">—</span>
    </button>
  );
}

// ─── Racer Detail Sidebar ───
function RacerDetail({ team, leaderboard, mode }) {
  if (!team) {
    return (
      <div className="rounded-2xl border border-[#3e5988] p-5 min-h-[305px]"
        style={{ background: 'linear-gradient(165deg, #1b2b53, #12172f 65%)' }}>
        <p className="text-[#a0a9c5] text-center py-8">Select a racer for details</p>
      </div>
    );
  }

  const theme = CHARACTER_THEMES[team.character] || {};
  const avatarUrl = CHARACTER_IMAGES[team.character];
  const place = leaderboard.findIndex(t => t.ownerId === team.ownerId) + 1;
  const slug = team.character.toLowerCase().replace(/\s+/g, '-');

  return (
    <div
      className="rounded-2xl border border-[#3e5988] p-5 min-h-[305px]"
      style={{ background: 'linear-gradient(165deg, #1b2b53, #12172f 65%)' }}
      aria-live="polite"
    >
      <p className="text-[12px] font-black text-[#39b8ff] tracking-[0.2em] uppercase">Racer Telemetry</p>

      {/* Avatar + name */}
      <div className="flex items-center gap-3 my-5">
        <div
          className="w-[58px] h-[58px] rounded-full overflow-hidden flex-shrink-0 grid place-items-center"
          style={{
            background: `radial-gradient(circle at 35% 25%, #fff5, ${theme.primary || '#326af5'} 50%, #171a3d)`,
            border: `2px solid ${theme.primary || '#326af5'}`,
          }}
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-white font-black text-lg">{theme.initial || '?'}</span>
          )}
        </div>
        <div>
          <div className="font-black text-xl text-white">{team.character}</div>
          <div className="text-[12px] text-[#a0a9c5]">{team.ownerName}</div>
        </div>
      </div>

      <h2 className="text-base uppercase tracking-[0.1em] font-black text-white mb-2">
        Position {place} of {leaderboard.length}
      </h2>

      {/* Metrics */}
      {[
        { label: 'Regular points', value: team.totalRegPoints || 0 },
        { label: 'Playoff points', value: team.totalPlayoffPoints || 0 },
        { label: 'Bonus points', value: `+${team.bonusPoints || 0}` },
        { label: 'Overall total', value: team.totalCupPoints || 0 },
      ].map(m => (
        <div key={m.label} className="flex justify-between border-t border-white/10 py-3 text-[13px]">
          <span className="text-[#a0a9c5]">{m.label}</span>
          <strong className="text-white tabular-nums">{m.value}</strong>
        </div>
      ))}

      {/* Per-cup breakdown */}
      <div className="mt-2 space-y-1.5">
        {['mushroom', 'flower', 'star'].map(k => {
          const c = team.cups?.[k];
          if (!c) return null;
          const cup = LEAGUES[k];
          return (
            <div key={k} className="flex items-center justify-between text-[11px] px-2 py-1.5 bg-white/5 rounded-lg">
              <span className="text-[#a0a9c5]">{cup.emoji} {cup.name}</span>
              <span className="text-white font-bold">{c.cupPoints} pts</span>
            </div>
          );
        })}
      </div>

      <Link
        to={`/racer/${slug}`}
        className="block text-center no-underline bg-[#1785d1] text-white font-black rounded-[10px] py-3 mt-4 hover:bg-[#1f96e6] transition-colors"
      >
        Open Racer Profile
      </Link>
    </div>
  );
}

// ─── Activity Feed Sidebar ───
function ActivitySidebar() {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFeed()
      .then(data => setFeed(Array.isArray(data) ? data : []))
      .catch(() => setFeed([]))
      .finally(() => setLoading(false));
  }, []);

  const DEPARTED_CHARACTERS = new Set(['Koopa Troopa', 'King Boo OG']);
  const visibleFeed = feed
    .filter(e => (e.type === 'earned' || e.type === 'deploy' || e.type === 'hold') && !DEPARTED_CHARACTERS.has(e.character))
    .slice(0, 20);

  const timeAgo = (dateStr) => {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  return (
    <div className="rounded-2xl border border-[#3e5988] p-4 mt-4"
      style={{ background: 'linear-gradient(165deg, #1b2b53, #12172f 65%)' }}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm">📡</span>
        <h3 className="font-black text-[10px] sm:text-xs text-[#39b8ff] tracking-[0.25em] uppercase">Race Activity</h3>
      </div>

      {loading ? (
        <p className="text-[#a0a9c5] text-xs text-center py-6">Loading...</p>
      ) : visibleFeed.length === 0 ? (
        <p className="text-gray-600 text-xs text-center py-6">No activity yet</p>
      ) : (
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {visibleFeed.map((entry, i) => (
            <div key={i} className="flex items-start gap-2.5 py-2 border-b border-white/5 last:border-0">
              <div className="flex-shrink-0 mt-0.5">
                <CharacterBadge character={entry.character} size="xs" />
              </div>
              <div className="flex-1 min-w-0">
                {entry.type === 'earned' && (
                  <p className="text-xs text-gray-300">
                    <span className="font-bold text-white">{entry.character}</span>
                    {' '}earned{' '}
                    <span className="text-[#ffd22e] font-semibold">{entry.count} power-up{entry.count > 1 ? 's' : ''}</span>
                    {' '}<span className="text-gray-600">🔒</span>
                  </p>
                )}
                {entry.type === 'deploy' && (() => {
                  const tierCfg = TIER_CONFIG[entry.tier] || TIER_CONFIG[1];
                  return (
                    <p className="text-xs text-gray-300">
                      <span className="font-bold text-white">{entry.character}</span>
                      {' '}deployed{' '}
                      <span className={tierCfg.textClass}>{entry.powerUp}</span>
                      {entry.targetCharacter && (
                        <span> on <span className="text-red-400">{entry.targetCharacter}</span></span>
                      )}
                    </p>
                  );
                })()}
                {entry.type === 'hold' && (() => {
                  const tierCfg = TIER_CONFIG[entry.tier] || TIER_CONFIG[1];
                  return (
                    <p className="text-xs text-gray-300">
                      <span className="font-bold text-white">{entry.character}</span>
                      {' '}is holding{' '}
                      <span className={tierCfg.textClass}>{entry.powerUp}</span> 🛡️
                    </p>
                  );
                })()}
                <p className="text-[10px] text-gray-600 mt-0.5">
                  Week {entry.week} • {timeAgo(entry.at)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Mobile Leaderboard Card ───
function LeaderboardCard({ team, place, mode, isSelected, onSelect }) {
  const theme = CHARACTER_THEMES[team.character] || {};
  const avatarUrl = CHARACTER_IMAGES[team.character];
  const score = getScore(team, mode);
  const medalColor = place === 1 ? '#ffd22e' : place === 2 ? '#c7d5e7' : place === 3 ? '#f5a25c' : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(team.ownerId)}
      className={`w-full rounded-xl border p-3 flex items-center gap-3 transition-all text-left ${
        isSelected ? 'bg-[#1d2a50] border-[#4ca7ed]' : 'bg-[#0d132b] border-white/5 hover:bg-[#1d2a50]'
      } ${medalColor ? '' : ''}`}
      style={medalColor ? { borderColor: `${medalColor}50` } : undefined}
    >
      <span className={`text-sm font-black w-6 text-center ${place <= 3 ? 'text-[#ffd22e]' : 'text-[#a0a9c5]'}`}>
        {place}
      </span>
      <div
        className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0"
        style={{
          background: `radial-gradient(circle at 35% 25%, #fff5, ${theme.primary || '#326af5'} 50%, #171a3d)`,
          border: `2px solid ${medalColor || theme.primary || '#444'}`,
        }}
      >
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="flex items-center justify-center w-full h-full text-white font-black text-xs">
            {theme.initial || '?'}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-white text-sm truncate">{team.character}</p>
        <p className="text-[10px] text-[#a0a9c5] truncate">{team.ownerName}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="font-black text-lg text-white tabular-nums">{score}</p>
      </div>
    </button>
  );
}

// ─── Main Page ───
export default function Leaderboard({ sleeper }) {
  const { data, loading, lastUpdated, refresh } = sleeper;
  const [mode, setMode] = useState('total');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');

  // Sort leaderboard by current mode
  const leaderboard = data?.leaderboard || [];

  const sorted = [...leaderboard].sort((a, b) => getScore(b, mode) - getScore(a, mode));
  const maxScore = Math.max(1, ...sorted.map(t => getScore(t, mode)));

  // Auto-select first if nothing selected
  const selectedId = selected || sorted[0]?.ownerId;
  const selectedTeam = sorted.find(t => t.ownerId === selectedId);

  // Filter by search
  const filtered = sorted.filter(t =>
    `${t.character} ${t.ownerName}`.toLowerCase().includes(query.toLowerCase())
  );

  const { mvpWinners, teamTopSpeed } = data || {};

  if (loading || !data) return <LoadingSpinner message="Loading leaderboard from Sleeper..." />;

  return (
    <div>
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 flex-wrap mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <img src="/leaderboard/logo.webp" alt="Mario Kart Cup" className="w-[170px] max-h-[57px] object-contain" />
            <span className="text-[12px] font-black text-[#39b8ff] tracking-[0.12em] uppercase hidden sm:inline">
              Fantasy Football 2026
            </span>
          </div>
          <h1 className="font-display text-[clamp(28px,4vw,52px)] text-white leading-none tracking-tight">
            Fantasy Football Race
          </h1>
          <p className="text-[#a0a9c5] text-sm mt-1">
            Mario Kart Cup standings — every fantasy point moves the grid.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <ScoreToggle mode={mode} setMode={setMode} />
          <input
            type="search"
            placeholder="Find a racer"
            aria-label="Find a racer"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="border border-[#303a66] bg-[#111933] text-white rounded-[9px] px-3 py-2.5 font-extrabold text-sm min-w-[155px] placeholder:text-[#a0a9c5] focus:outline-none focus:ring-2 focus:ring-[#ffd22e] focus:ring-offset-2 focus:ring-offset-[#090d20]"
          />
          <button
            onClick={refresh}
            className="px-4 py-2.5 text-xs bg-[#167bc2] text-white rounded-[9px] font-extrabold hover:bg-[#1f96e6] transition-colors active:scale-95"
          >
            🔄 Refresh
          </button>
        </div>
      </header>

      {/* Main layout: content + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-5">
        {/* Main column */}
        <div className="min-w-0">
          {/* Podium scene */}
          <PodiumScene
            top3={sorted.slice(0, 3)}
            mode={mode}
            selected={selectedId}
            onSelect={setSelected}
          />

          {/* Race Track Animation */}
          <div className="my-5">
            <RaceTrack leaderboard={leaderboard} />
          </div>

          {/* Bonus callouts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            {mvpWinners?.length > 0 && (
              <div className="bg-[#0d132b] rounded-xl border border-purple-500/30 p-4 flex items-center gap-3">
                <span className="text-2xl">🏅</span>
                <div>
                  <p className="text-xs text-purple-400 font-bold uppercase">Regular Season MVP (+50)</p>
                  <p className="text-sm text-white font-bold">
                    {mvpWinners.map(m => m.character).join(' & ')}
                    <span className="text-[#a0a9c5] font-normal ml-1">({mvpWinners[0].wins}W aggregate)</span>
                  </p>
                </div>
              </div>
            )}
            {teamTopSpeed && (
              <div className="bg-[#0d132b] rounded-xl border border-[#ffd22e]/30 p-4 flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="text-xs text-[#ffd22e] font-bold uppercase">Team Top Speed (+5)</p>
                  <p className="text-sm text-white font-bold">
                    {teamTopSpeed.character}
                    <span className="text-[#a0a9c5] font-normal ml-1">({teamTopSpeed.points?.toFixed(2)} pts, {LEAGUES[teamTopSpeed.cup]?.emoji})</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick-link tiles */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <Link
              to="/rankings"
              className="group bg-[#0d132b] rounded-xl border border-[#39b8ff]/30 hover:border-[#39b8ff]/60 p-4 flex items-center gap-3 transition-all hover:shadow-lg hover:shadow-[#39b8ff]/10"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">⚡</span>
              <div>
                <p className="text-sm font-bold text-white group-hover:text-[#39b8ff] transition-colors">Power Rankings</p>
                <p className="text-[11px] text-[#a0a9c5]">Who's really the best?</p>
              </div>
            </Link>
            <Link
              to="/sacko"
              className="group bg-[#0d132b] rounded-xl border border-[#ff536b]/30 hover:border-[#ff536b]/60 p-4 flex items-center gap-3 transition-all hover:shadow-lg hover:shadow-[#ff536b]/10"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">🍌</span>
              <div>
                <p className="text-sm font-bold text-white group-hover:text-[#ff536b] transition-colors">Sacko Watch</p>
                <p className="text-[11px] text-[#a0a9c5]">Who's in danger?</p>
              </div>
            </Link>
          </div>

          {/* Standings table — desktop */}
          <section className="hidden md:block bg-[#141a34] border border-[#303a66] rounded-[20px] p-5 overflow-hidden">
            <div className="flex justify-between items-center gap-3 mb-4">
              <h2 className="text-base font-black uppercase tracking-[0.1em] text-white">Race Standings</h2>
              <span className="text-[#a0a9c5] text-[12px]">Select a racer for details</span>
            </div>
            <div className="grid gap-1.5">
              {filtered.map((team, i) => {
                const rank = sorted.indexOf(team) + 1;
                return (
                  <StandingsRow
                    key={team.ownerId}
                    team={team}
                    rank={rank}
                    maxScore={maxScore}
                    mode={mode}
                    isSelected={team.ownerId === selectedId}
                    onSelect={setSelected}
                  />
                );
              })}
              {filtered.length === 0 && (
                <div className="py-6 text-center text-[#a0a9c5]">No racers match that search.</div>
              )}
            </div>
          </section>

          {/* Standings — mobile cards */}
          <div className="md:hidden space-y-2">
            {filtered.map((team) => {
              const rank = sorted.indexOf(team) + 1;
              return (
                <LeaderboardCard
                  key={team.ownerId}
                  team={team}
                  place={rank}
                  mode={mode}
                  isSelected={team.ownerId === selectedId}
                  onSelect={setSelected}
                />
              );
            })}
          </div>

          {lastUpdated && (
            <p className="text-center text-xs text-[#a0a9c5] mt-4">
              Live from Sleeper API • {lastUpdated.toLocaleString()}
            </p>
          )}
        </div>

        {/* Right sidebar */}
        <aside className="lg:sticky lg:top-5 self-start">
          <RacerDetail team={selectedTeam} leaderboard={sorted} mode={mode} />
          <ActivitySidebar />
        </aside>
      </div>
    </div>
  );
}
