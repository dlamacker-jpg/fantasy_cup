import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CHARACTER_THEMES, CHARACTER_IMAGES } from '../data/leagueConfig';
import { getRacerBySlug, getDynamicCareerRecord } from '../data/racerProfiles';
import { BADGE_DEFS, evaluateBadges } from '../data/badges';
import CharacterBadge from '../components/CharacterBadge';
import ManagerExposure from '../components/ManagerExposure';

export default function RacerPage({ sleeper }) {
  const { slug } = useParams();
  const racer = getRacerBySlug(slug);
  const [achFilter, setAchFilter] = useState('all');

  if (!racer) {
    return (
      <div className="text-center py-20">
        <span className="text-5xl block mb-4">🚫</span>
        <h1 className="font-display text-xl text-white mb-2">RACER NOT FOUND</h1>
        <p className="text-gray-400 font-body text-sm mb-6">That racer doesn't exist on this track.</p>
        <Link to="/members" className="text-[#91d8ff] hover:text-white text-sm font-bold transition">
          ← Back to racers
        </Link>
      </div>
    );
  }

  const theme = CHARACTER_THEMES[racer.character] || { primary: '#347fd3', secondary: '#1a1a4a' };
  const avatarUrl = CHARACTER_IMAGES[racer.character] || '/characters/mario.webp';
  const { earned, locked } = useMemo(() => evaluateBadges(sleeper?.data?.cupData, racer.ownerId), [sleeper?.data, racer.ownerId]);
  // Use dynamic career record (prior seasons static + current season from Sleeper)
  const isDeparted = racer.status === 'departed';
  const dynamicRecord = useMemo(() =>
    isDeparted ? racer.careerRecord : getDynamicCareerRecord(racer.ownerId, sleeper?.data?.leaderboard),
    [racer.ownerId, racer.careerRecord, isDeparted, sleeper?.data?.leaderboard]
  );
  const tw = dynamicRecord.wins;
  const tl = dynamicRecord.losses;
  const isRookie = tw === 0 && tl === 0;
  const winPct = (tw + tl) > 0 ? Math.round((tw / (tw + tl)) * 100) : null;

  const filteredBadges = achFilter === 'all'
    ? [...earned, ...locked.map(b => ({ ...b, _locked: true }))]
    : achFilter === 'unlocked'
      ? earned
      : locked.map(b => ({ ...b, _locked: true }));

  const achTotal = earned.length + locked.length;
  const achPct = achTotal > 0 ? Math.round((earned.length / achTotal) * 100) : 0;

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* Back link */}
      <Link
        to={isDeparted ? '/departed' : '/members'}
        className="inline-block text-[#91d8ff] font-bold text-sm no-underline hover:text-white transition pb-1"
      >
        ← Back to {isDeparted ? 'departed' : 'racers'}
      </Link>

      {/* ─── Dossier Hero ─── */}
      <section
        className="relative overflow-hidden rounded-[18px] border border-[#696185] grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-6 p-7"
        style={{
          background: `linear-gradient(90deg, #10172cea, #111a30d7), url(/racers/paddock.webp) center / cover no-repeat`,
          boxShadow: '0 15px 45px rgba(0,0,0,.45)',
        }}
      >
        {/* Portrait */}
        <div
          className="min-h-[220px] sm:min-h-0 rounded-[12px] border border-white/[.27] overflow-hidden grid place-items-center"
          style={{ background: `linear-gradient(145deg, ${theme.primary}, #15182e)` }}
        >
          <img src={avatarUrl} alt={racer.character} className="w-full h-full object-cover" />
        </div>

        {/* Identity */}
        <div>
          <p className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-1">
            Racer profile / Driver {String(racer.slug.length).padStart(2, '0')}
          </p>
          <h1 className="font-display text-[clamp(44px,6vw,76px)] leading-[.95] tracking-[.025em] text-white uppercase m-0">
            {racer.character}
          </h1>

          {/* Status badges */}
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {isDeparted && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-red-500/15 text-red-400 border border-red-500/30">
                Departed
              </span>
            )}
            {isRookie && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
                style={{ background: `${theme.primary}22`, color: theme.primary, borderColor: `${theme.primary}44` }}>
                Rookie
              </span>
            )}
          </div>

          <p className="text-[#aebbd6] mt-2 text-sm">{racer.name}</p>
          <div className="font-extrabold tracking-[.07em] uppercase text-sm" style={{ color: theme.primary }}>
            {racer.tagline} {racer.superlative ? `· ${racer.superlative}` : ''}
          </div>
          <p className="text-[#d2dcf1] leading-relaxed max-w-[670px] mt-3 text-sm">{racer.bio}</p>
          {racer.roast && (
            <p className="text-[#b8c3da] italic text-sm leading-relaxed mt-2 max-w-[670px]">"{racer.roast}"</p>
          )}

          {/* Profile stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[10px] mt-5">
            {[
              { label: 'Career record', value: isRookie ? 'TBD' : `${tw}–${tl}` },
              { label: 'Win rate', value: winPct !== null ? `${winPct}%` : '—' },
              { label: 'Total points', value: isRookie ? '—' : racer.totalPoints },
              { label: 'Seasons', value: isRookie ? 'Rookie' : racer.seasonsPlayed },
            ].map((m, i) => (
              <div key={i} className="bg-[#0b1225]/70 border border-white/[.08] rounded-lg p-4 text-center">
                <b className="block font-display text-[26px] text-white">{m.value}</b>
                <span className="text-[9px] text-[#94a2c0] uppercase tracking-[.08em]">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Achievements ─── */}
      {achTotal > 0 && (
        <section>
          <div className="flex items-center justify-between gap-4 flex-wrap mt-8 mb-4">
            <div>
              <p className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase">Driver record</p>
              <h2 className="font-display text-[34px] text-white uppercase m-0 tracking-[.025em]">Achievements</h2>
              <p className="text-[12px] text-[#aab6d2]">{earned.length} of {achTotal} unlocked</p>
            </div>
            <div className="flex gap-[5px] p-[5px] rounded-[11px] border border-[#303956]" style={{ background: '#131a31' }}>
              {['all', 'unlocked', 'locked'].map(f => (
                <button key={f} onClick={() => setAchFilter(f)}
                  className={`border-0 px-3 py-[9px] rounded-[7px] text-[12px] font-bold capitalize transition ${
                    achFilter === f
                      ? 'bg-[#238fcb] text-white shadow-[0_2px_12px_rgba(28,156,231,0.4)]'
                      : 'bg-transparent text-[#aeb9d4] hover:text-white'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-[#29314c] rounded-full overflow-hidden mb-5">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${achPct}%`, background: 'linear-gradient(90deg, #37c6ff, #9a72ff, #ffcb30)' }}
            />
          </div>

          {/* Achievement grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredBadges.map((b, i) => {
              const isLocked = b._locked;
              return (
                <div
                  key={b.id || i}
                  className={`rounded-[12px] border p-[18px] min-h-[145px] transition ${
                    isLocked
                      ? 'opacity-50 saturate-[.35] border-[#4d5274] bg-gradient-to-br from-[#222641] to-[#171b32]'
                      : b.legendary
                        ? 'border-[#ffd058]/40 bg-gradient-to-b from-[#ffd058]/10 to-[#171b32]'
                        : b.rare
                          ? 'border-purple-500/30 bg-gradient-to-b from-purple-500/5 to-[#171b32]'
                          : 'border-[#4d5274] bg-gradient-to-br from-[#222641] to-[#171b32]'
                  }`}
                >
                  <div className="font-display text-[24px] text-[#ffd058]">
                    {isLocked ? '🔒' : (b.icon || '✦')}
                  </div>
                  <b className="block mt-2.5 mb-1 text-[13px] text-white">{b.name}</b>
                  <p className="text-[11px] leading-snug text-[#a8b2cc] m-0">{b.desc}</p>
                  {b.legendary && !isLocked && <div className="text-[#ffd058] text-[10px] font-extrabold tracking-[.1em] uppercase mt-2">Legendary</div>}
                  {b.rare && !b.legendary && !isLocked && <div className="text-[#be88ff] text-[10px] font-extrabold tracking-[.1em] uppercase mt-2">Rare</div>}
                </div>
              );
            })}
          </div>
          {filteredBadges.length === 0 && (
            <p className="text-[#adb9d4] p-8 text-center">No achievements in this category.</p>
          )}
        </section>
      )}

      {/* ─── Career Details ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-[#0b1225]/70 border border-white/[.08] rounded-xl p-5 text-center">
          <span className="text-2xl block mb-2">🏅</span>
          <p className="text-[10px] text-[#94a2c0] uppercase tracking-wider font-bold">Best League</p>
          <p className="text-white font-bold text-lg mt-1">{racer.bestFinish}</p>
        </div>
        <div className="bg-[#0b1225]/70 border border-white/[.08] rounded-xl p-5 text-center">
          <span className="text-2xl block mb-2">🍌</span>
          <p className="text-[10px] text-[#94a2c0] uppercase tracking-wider font-bold">Worst League</p>
          <p className="text-white font-bold text-lg mt-1">{racer.worstFinish}</p>
        </div>
      </div>

      {/* ─── Manager Exposure ─── */}
      {!isDeparted && sleeper?.data?.cupData && (
        <section>
          <p className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-1 mt-8">Roster intel</p>
          <h2 className="font-display text-[34px] text-white uppercase m-0 tracking-[.025em] mb-4">Manager Exposure</h2>
          <ManagerExposure cupData={sleeper.data.cupData} character={racer.character} />
        </section>
      )}

      {/* Season Breakdown */}
      {racer.seasonBreakdown && (
        <div className="rounded-xl border border-white/[.08] p-5" style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}>
          <h2 className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-3">Season Split</h2>
          <p className="text-sm text-gray-300 leading-relaxed">{racer.seasonBreakdown}</p>
        </div>
      )}

      {/* League History Table */}
      {racer.leagueHistory && racer.leagueHistory.length > 0 && (
        <section>
          <h2 className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-4 mt-6">League-by-League History</h2>
          <div className="rounded-xl border border-[#36466f] overflow-hidden" style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[.12]">
                  <th className="py-3 px-4 text-left text-[11px] text-[#94a2c0] font-extrabold uppercase">Season</th>
                  <th className="py-3 px-4 text-center text-[11px] text-[#94a2c0] font-extrabold uppercase">🍄 Mushroom</th>
                  <th className="py-3 px-4 text-center text-[11px] text-[#94a2c0] font-extrabold uppercase">🌼 Flower</th>
                  <th className="py-3 px-4 text-center text-[11px] text-[#94a2c0] font-extrabold uppercase">⭐ Star</th>
                </tr>
              </thead>
              <tbody>
                {racer.leagueHistory.map(row => (
                  <tr key={row.season} className="border-b border-white/[.05] hover:bg-white/[.03] transition-colors">
                    <td className="py-3 px-4 font-display text-xs" style={{ color: theme.primary }}>{row.season}</td>
                    <td className="py-3 px-4 text-sm text-center">
                      <span className="px-2 py-1 rounded bg-red-500/10 text-red-300">{row.mushroom}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-center">
                      <span className="px-2 py-1 rounded bg-green-500/10 text-green-300">{row.flower}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-center">
                      <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-300">{row.star}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Notable Moments */}
      {racer.notableMoments && racer.notableMoments.length > 0 && (
        <section>
          <h2 className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-4 mt-6">Notable Moments</h2>
          <div className="space-y-3">
            {racer.notableMoments.map((moment, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-[#36466f] p-4"
                style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
              >
                <span className="text-sm mt-0.5 shrink-0" style={{ color: theme.primary }}>{'▸'}</span>
                <p className="text-sm text-gray-300 leading-relaxed m-0">{moment}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Legacy (departed only) */}
      {racer.legacy && (
        <div className="rounded-xl border border-[#36466f] p-5" style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}>
          <h2 className="text-[12px] text-[#54c9ff] font-extrabold tracking-[.25em] uppercase mb-3">Legacy</h2>
          <p className="text-sm text-gray-300 leading-relaxed">{racer.legacy}</p>
        </div>
      )}

      {/* Replaced by (departed only) */}
      {racer.replacedBy && (
        <Link
          to={`/racer/${racer.replacedBy.character.toLowerCase().replace(/ /g, '-')}`}
          className="flex items-center gap-3 rounded-xl p-4 border border-[#49c9ff]/20 hover:border-[#49c9ff]/40 transition-colors group no-underline"
          style={{ background: 'linear-gradient(145deg, #1b2340, #11172e)' }}
        >
          <span className="text-xl">🔄</span>
          <div>
            <p className="text-[10px] font-extrabold text-[#94a2c0] uppercase tracking-wider">Replaced by</p>
            <p className="text-sm text-white font-semibold group-hover:text-[#49c9ff] transition-colors">
              {racer.replacedBy.name}
              <span className="text-gray-400 ml-1">as {racer.replacedBy.character}</span>
            </p>
          </div>
          <span className="ml-auto text-gray-600 group-hover:text-[#49c9ff] transition-colors">{'›'}</span>
        </Link>
      )}
    </div>
  );
}
