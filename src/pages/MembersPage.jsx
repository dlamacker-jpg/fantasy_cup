import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CHARACTER_THEMES, CHARACTER_IMAGES } from '../data/leagueConfig';
import { ACTIVE_RACERS, getDynamicCareerRecord } from '../data/racerProfiles';

// ─── Sort Options ───
const SORT_OPTIONS = [
  { key: 'winPct', label: 'Win %' },
  { key: 'wins', label: 'Total Wins' },
  { key: 'name', label: 'Name' },
  { key: 'character', label: 'Character' },
];

function sortMembers(members, sortKey) {
  return [...members].sort((a, b) => {
    switch (sortKey) {
      case 'winPct': {
        const aPct = (a.careerRecord.wins + a.careerRecord.losses) > 0
          ? a.careerRecord.wins / (a.careerRecord.wins + a.careerRecord.losses) : -1;
        const bPct = (b.careerRecord.wins + b.careerRecord.losses) > 0
          ? b.careerRecord.wins / (b.careerRecord.wins + b.careerRecord.losses) : -1;
        return bPct - aPct;
      }
      case 'wins':
        return b.careerRecord.wins - a.careerRecord.wins;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'character':
        return a.character.localeCompare(b.character);
      default:
        return 0;
    }
  });
}

// ─── Racer Card ───
function RacerCard({ member }) {
  const theme = CHARACTER_THEMES[member.character] || { primary: '#347fd3' };
  const avatarUrl = CHARACTER_IMAGES[member.character] || '/characters/mario.webp';
  const tw = member.careerRecord.wins;
  const tl = member.careerRecord.losses;
  const winPct = (tw + tl) > 0 ? Math.round((tw / (tw + tl)) * 100) : null;
  const isRookie = tw === 0 && tl === 0;

  return (
    <Link
      to={`/racer/${member.slug}`}
      className="card block relative overflow-hidden border border-[#46517a] rounded-[16px] transition-all duration-200 hover:-translate-y-1 hover:border-[#f5bf52] group no-underline"
      style={{
        background: 'linear-gradient(155deg, #24203e, #11182b 56%, #12182c)',
        boxShadow: '0 16px 40px rgba(0,0,0,.3)',
        '--accent': theme.primary,
      }}
    >
      {/* Top accent bar */}
      <div className="h-[5px]" style={{ background: `linear-gradient(90deg, ${theme.primary}, #6653df, #1cc3ff)` }} />

      <div className="p-[22px]">
        {/* Identity row */}
        <div className="flex gap-4 items-center min-h-[85px]">
          <div
            className="w-[78px] h-[78px] shrink-0 rounded-[16px] border-2 border-white/[.27] overflow-hidden grid place-items-center"
            style={{ background: `linear-gradient(145deg, ${theme.primary}, #202849)`, boxShadow: 'inset 0 0 30px rgba(0,0,0,.35)' }}
          >
            <img src={avatarUrl} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-[28px] leading-tight text-white m-0 tracking-tight">{member.character}</h2>
            <p className="text-[#a9b5cf] text-[12px] m-0">{member.name}</p>
            <div className="text-[11px] font-extrabold tracking-[.08em] uppercase mt-0.5" style={{ color: theme.primary }}>
              {member.tagline}
            </div>
          </div>
        </div>

        {/* Tag */}
        {member.superlative && (
          <span
            className="inline-block mt-4 mb-2.5 px-2 py-[5px] rounded-[5px] text-[10px] font-extrabold tracking-[.08em] uppercase border"
            style={{ color: theme.primary, borderColor: `color-mix(in srgb, ${theme.primary}, transparent 50%)` }}
          >
            {member.superlative}
          </span>
        )}

        {/* Bio */}
        <p className="text-[#d5dbed] text-[12px] leading-relaxed min-h-[55px] mt-1">
          {member.bio}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-[7px] mt-[13px]">
          <div className="bg-[#0b1225]/70 border border-white/[.08] rounded-lg p-3 text-center">
            <b className="block font-display text-[20px] text-white">{isRookie ? 'TBD' : `${tw}–${tl}`}</b>
            <span className="text-[9px] text-[#94a2c0] uppercase tracking-[.08em]">Career record</span>
          </div>
          <div className="bg-[#0b1225]/70 border border-white/[.08] rounded-lg p-3 text-center">
            <b className="block font-display text-[20px] text-white">{winPct !== null ? `${winPct}%` : '—'}</b>
            <span className="text-[9px] text-[#94a2c0] uppercase tracking-[.08em]">Win rate</span>
          </div>
          <div className="bg-[#0b1225]/70 border border-white/[.08] rounded-lg p-3 text-center">
            <b className="block font-display text-[20px] text-white">{isRookie ? '—' : member.totalPoints}</b>
            <span className="text-[9px] text-[#94a2c0] uppercase tracking-[.08em]">Total points</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-[22px] py-[14px] border-t border-white/[.08] flex justify-between text-[#ffd052] font-display text-[13px] font-extrabold tracking-[.09em] uppercase" style={{ background: '#090f20a8' }}>
        <span>View driver profile</span>
        <span className="group-hover:translate-x-1 transition-transform">↗</span>
      </div>
    </Link>
  );
}

// ─── Main Component ───
export default function MembersPage({ sleeper }) {
  const [sortKey, setSortKey] = useState('winPct');
  const [search, setSearch] = useState('');

  // Enrich racers with dynamic career records from Sleeper
  const enrichedRacers = useMemo(() => {
    const lb = sleeper?.data?.leaderboard;
    return ACTIVE_RACERS.map(r => ({
      ...r,
      careerRecord: getDynamicCareerRecord(r.ownerId, lb),
    }));
  }, [sleeper?.data?.leaderboard]);

  const q = search.toLowerCase().trim();
  const filtered = q
    ? enrichedRacers.filter(r => `${r.character} ${r.name}`.toLowerCase().includes(q))
    : enrichedRacers;

  const sorted = sortMembers(filtered, sortKey);

  return (
    <div className="space-y-0 max-w-[1200px] mx-auto">
      {/* ─── Hero (illustrated paddock background) ─── */}
      <section
        className="rounded-[19px] border border-[#49659a] overflow-hidden flex items-end"
        style={{
          background: "linear-gradient(180deg, #080d1f33, #080d1fc7 74%, #090d20), url(/racers/paddock.webp) center 48% / cover no-repeat",
          minHeight: '340px',
          boxShadow: '0 20px 50px rgba(0,0,0,.44)',
        }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8 pb-9 pt-24" style={{ textShadow: '0 2px 12px #000' }}>
          <p className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-2">
            The Starting Grid / Season 2026
          </p>
          <h1 className="font-display text-[clamp(44px,6vw,76px)] leading-[.95] tracking-[.025em] text-white uppercase mb-2">
            Meet the Racers
          </h1>
          <p className="text-[#d4dcf2] max-w-[650px] leading-relaxed">
            Every manager has a story. Explore career records, season swings and the drivers behind the cup.
          </p>
        </div>
      </section>

      {/* ─── Toolbar ─── */}
      <div className="flex items-center gap-4 flex-wrap mt-5 mb-6 px-1">
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search racer or manager…"
          className="border border-[#3c4669] rounded-[9px] px-4 py-[13px] text-sm text-white min-w-[245px] flex-1 focus:outline-none focus:border-[#53c9ff]"
          style={{ background: '#171e36' }}
        />
        <div className="flex gap-[5px] flex-wrap p-[5px] rounded-[11px] border border-[#303956]" style={{ background: '#131a31' }}>
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.key}
              onClick={() => setSortKey(opt.key)}
              className={`border-0 px-3 py-[9px] rounded-[7px] text-[12px] font-bold transition ${
                sortKey === opt.key
                  ? 'bg-[#238fcb] text-white shadow-[0_2px_12px_rgba(28,156,231,0.4)]'
                  : 'bg-transparent text-[#aeb9d4] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <span className="text-[12px] text-[#8d9bbd]">{sorted.length} racers shown</span>
      </div>

      {/* ─── Card Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[18px]">
        {sorted.map(member => (
          <RacerCard key={member.ownerId} member={member} />
        ))}
      </div>

      {/* Empty state */}
      {sorted.length === 0 && (
        <div className="p-8 border border-dashed border-[#405074] rounded-[13px] text-center text-[#adb9d4] mt-4">
          No racers match your search.
        </div>
      )}

      {/* Footnote */}
      <p className="text-[11px] text-[#8492b1] mt-7 px-1">
        Career records sourced from Sleeper API across all seasons. Click any card to view the full driver profile.
      </p>
    </div>
  );
}
