import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEWSLETTERS } from '../data/newsletters';

export default function NewsletterList() {
  const [search, setSearch] = useState('');

  // Most recent first
  const editions = [...NEWSLETTERS].reverse();

  // Filter by search
  const q = search.toLowerCase().trim();
  const filtered = q
    ? editions.filter(nl =>
        `${nl.title} ${nl.edition} ${nl.subtitle}`.toLowerCase().includes(q)
      )
    : editions;

  const latest = filtered.length > 0 && filtered[0] === editions[0] ? filtered[0] : null;
  const archive = latest ? filtered.slice(1) : filtered;

  // Extract week number from edition string (e.g. "Week 2 Recap" → "02")
  const getWeekNumber = (nl) => {
    const m = nl.edition.match(/week\s*(\d+)/i);
    if (m) return m[1].padStart(2, '0');
    if (/preseason/i.test(nl.edition)) return '00';
    return '??';
  };

  return (
    <div>
      {/* ─── Hero (illustrated newsroom background) ─── */}
      <section
        className="relative rounded-[22px] border border-[#486ca2] overflow-hidden mb-6"
        style={{
          background: "linear-gradient(90deg, #07112cf2 0%, #07112cba 31%, #07112c18 72%), url(/newsletter/newsroom.webp) center / cover no-repeat",
          minHeight: '390px',
          boxShadow: '0 22px 65px rgba(0,0,0,.44)',
        }}
      >
        <div className="relative flex items-center px-8 sm:px-10 py-10" style={{ minHeight: '390px' }}>
          <div className="max-w-[550px]" style={{ textShadow: '0 2px 12px #000' }}>
            <p className="text-[11px] text-[#4ac7ff] font-black tracking-[.2em] uppercase mb-3">
              The Paddock Press / 2026 Season
            </p>
            <h1 className="font-display text-[clamp(38px,5vw,70px)] leading-[0.98] tracking-[-0.06em] text-white mb-4">
              The Newsletter
            </h1>
            <p className="text-base text-[#d9e3f7] max-w-[410px] leading-relaxed mb-5">
              Weekly dispatches from the Mario Kart Fantasy Cup. Rivalries, wrecks, standings, and the stories behind the scores.
            </p>
            {editions.length > 0 && (
              <>
                <span className="inline-block border border-[#d3a42d] bg-[#332c12]/90 text-[#ffd13b] text-[10px] font-black tracking-[.12em] uppercase px-2.5 py-1.5 rounded-full mb-3">
                  Latest Edition · {editions[0].edition}
                </span>
                <br />
                <Link
                  to={`/newsletter/${editions[0].slug}`}
                  className="inline-block border border-[#68d1ff] text-white rounded-[10px] px-4 py-3 font-black text-sm no-underline transition-all hover:shadow-[0_0_16px_rgba(104,209,255,0.3)]"
                  style={{ background: 'linear-gradient(#138cda, #096cae)' }}
                >
                  Read the latest issue →
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ─── Main + Sidebar grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
        {/* Main column */}
        <div className="min-w-0">
          {/* Section header + search */}
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap sm:flex-nowrap">
            <h2 className="text-[17px] uppercase tracking-[.1em] font-bold text-white whitespace-nowrap">
              Dispatch Archive
            </h2>
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search editions"
              className="border border-[#33436d] rounded-[9px] px-3 py-2.5 text-sm text-white w-full sm:w-[210px] focus:border-[#4ac7ff] focus:outline-none"
              style={{ background: '#111a35' }}
            />
          </div>

          {/* Featured latest card */}
          {latest && (
            <Link
              to={`/newsletter/${latest.slug}`}
              className="block no-underline mb-4"
            >
              <article
                className="rounded-[17px] border border-[#b08826] p-5 grid grid-cols-1 sm:grid-cols-[1fr_100px] gap-3 transition-all hover:shadow-[0_0_30px_rgba(183,139,26,0.2)]"
                style={{ background: 'linear-gradient(120deg, #24263f, #151a32)' }}
              >
                <div>
                  <p className="text-[11px] font-black text-[#ffd13b] tracking-[.12em] uppercase mb-2">
                    Latest · {latest.edition}
                  </p>
                  <h3 className="text-[clamp(23px,2.7vw,34px)] tracking-[-0.04em] text-white font-bold leading-tight mb-1">
                    {latest.title}
                  </h3>
                  <p className="text-sm text-[#b8c5de] leading-relaxed mb-2">
                    {latest.subtitle}
                  </p>
                  <span className="text-sm text-[#4ac7ff] font-black">
                    Read edition →
                  </span>
                </div>
                <div
                  className="hidden sm:grid place-items-center self-center rounded-[14px] border-2 border-[#d9b64b] h-[126px] text-center font-black text-[19px] leading-tight text-[#f5da79]"
                  style={{
                    background: 'linear-gradient(145deg, #061b43, #313b75)',
                    boxShadow: '8px 8px 0 #070b1b',
                    transform: 'rotate(4deg)',
                  }}
                  aria-hidden="true"
                >
                  {getWeekNumber(latest) === '00' ? (
                    <>PRE<br />SEASON</>
                  ) : (
                    <>WEEK<br />{getWeekNumber(latest)}<br />RECAP</>
                  )}
                </div>
              </article>
            </Link>
          )}

          {/* Archive cards */}
          <div className="space-y-2.5">
            {archive.map(nl => {
              const weekNum = getWeekNumber(nl);
              return (
                <Link
                  key={nl.slug}
                  to={`/newsletter/${nl.slug}`}
                  className="block no-underline"
                >
                  <article
                    className="grid grid-cols-[62px_1fr_26px] sm:grid-cols-[67px_1fr_26px] gap-3 sm:gap-4 items-center rounded-[14px] border border-[#33436d] px-4 py-3.5 transition-all hover:border-[#64b5e8] hover:bg-[#1a2647]"
                    style={{ background: '#151c37' }}
                  >
                    {/* Issue number badge */}
                    <div
                      className="w-[58px] h-[68px] sm:w-[62px] rounded-[10px] border border-[#53699b] grid place-items-center leading-none"
                      style={{ background: 'linear-gradient(145deg, #102d5b, #283b6b)' }}
                      aria-hidden="true"
                    >
                      <div className="text-center">
                        <span className="text-[22px] font-black text-[#dceeff] block">{weekNum}</span>
                        <span className="text-[9px] tracking-[.1em] text-[#79cfff] uppercase block">Edition</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="min-w-0">
                      <p className="text-[11px] font-black text-[#ffd13b] tracking-[.12em] uppercase">
                        {nl.edition}
                      </p>
                      <h3 className="text-lg font-bold text-white truncate">{nl.title}</h3>
                      <p className="text-xs text-[#b8c5de] truncate mt-0.5">{nl.subtitle}</p>
                      <span className="text-xs text-[#4ac7ff] font-black mt-1 inline-block">
                        Read edition
                      </span>
                    </div>

                    {/* Arrow */}
                    <span className="text-[23px] text-[#4ac7ff]" aria-hidden="true">›</span>
                  </article>
                </Link>
              );
            })}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="p-6 border border-dashed border-[#33436d] rounded-[13px] text-center text-gray-400">
              No editions match that search.
            </div>
          )}
        </div>

        {/* Sidebar rail */}
        <aside
          className="self-start rounded-2xl border border-[#33436d] p-5"
          style={{ background: 'linear-gradient(160deg, #1d2a50, #11182e)' }}
        >
          <h2 className="text-[15px] uppercase tracking-[.12em] font-bold text-white mb-3">
            From the Pit Wall
          </h2>
          <p className="text-[13px] text-gray-400 leading-relaxed">
            A season told week by week. The latest dispatch leads; every prior recap stays in the archive.
          </p>
          <div className="h-px bg-white/15 my-4" />
          <div>
            <strong className="text-[26px] text-[#ffd13b] font-black block">{String(editions.length).padStart(2, '0')}</strong>
            <small className="text-[13px] text-gray-400 block">editions published</small>
          </div>
          <div className="h-px bg-white/15 my-4" />
          <p className="text-[13px] text-gray-400 leading-relaxed">
            Scores, storylines, and power rankings — delivered every Tuesday after Monday Night Football wraps.
          </p>
        </aside>
      </div>
    </div>
  );
}
