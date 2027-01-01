import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OWNERS, LEAGUE_META, CHARACTER_IMAGES, CHARACTER_THEMES, SEASONS } from '../data/leagueConfig';
import { useAllTimeStats } from '../hooks/useAllTimeStats';
import { useSound } from '../hooks/useSoundEffects';
import { useMotion } from '../hooks/useMotion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import MotionScene from '../components/MotionScene';
import CharacterBadge from '../components/CharacterBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const cupEmoji = (cup) => LEAGUE_META[cup]?.emoji || '';
const ownerList = Object.entries(OWNERS).map(([id, o]) => ({ id, ...o }));

// ═══════════════════════════════════════════════
// Shared sub-components
// ═══════════════════════════════════════════════

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap active:scale-95 ${
        active
          ? 'bg-white/10 text-white border border-white/20 shadow-lg shadow-white/5'
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}

function SubTabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
        active
          ? 'bg-mk-gold/20 text-mk-gold border border-mk-gold/30'
          : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}

// ═══════════════════════════════════════════════
// Exhibit Dialog (reusable modal)
// ═══════════════════════════════════════════════

function ExhibitDialog({ open, onClose, eyebrow, title, children, backgroundArt = true }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
      className="bg-transparent p-0 m-auto max-w-[560px] w-[calc(100vw-28px)] max-h-[86vh] overflow-auto rounded-2xl border border-amber-700/50 shadow-[0_40px_110px_#000c] backdrop:bg-[#020612bf] backdrop:backdrop-blur-[7px]"
    >
      <div className="bg-[#11192e] rounded-2xl overflow-hidden">
        {/* Header image band */}
        {backgroundArt && (
          <div
            className="h-[130px] relative"
            style={{ background: 'linear-gradient(transparent, #11192e), url(/trophies/trophy-gallery.webp) center 60%/cover' }}
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 bg-[#101930e6] border border-[#99b5d0] text-white rounded-full w-8 h-8 text-xl flex items-center justify-center hover:bg-white/20 transition"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        )}

        <div className="px-5 sm:px-7 pb-7 pt-1">
          {eyebrow && (
            <p className="text-[#ffdc86] text-[9px] uppercase tracking-[.1em] font-bold">{eyebrow}</p>
          )}
          <h2 className="text-white text-2xl sm:text-[37px] font-display mt-2 mb-3">{title}</h2>
          {children}
        </div>
      </div>
    </dialog>
  );
}

function FactGrid({ facts }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 my-5">
      {facts.map(([label, value], i) => (
        <div key={i} className="bg-[#1c2a43] border border-[#374963] rounded-lg p-3">
          <span className="text-[10px] text-[#adbed8] uppercase tracking-[.05em] block">{label}</span>
          <strong className="text-white text-xl sm:text-2xl font-display block mt-1">{value}</strong>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════
// TROPHY ROOM TAB — Gallery Stage (uses shared motion system)
// ═══════════════════════════════════════════════

function GalleryStage({ careerLeaders, onOpenExhibit }) {
  const stageRef = useRef(null);
  const { enabled } = useMotion();

  // Parallax pointer tracking for background art
  const handlePointerMove = useCallback((e) => {
    if (!enabled) return;
    const stage = stageRef.current;
    if (!stage) return;
    const b = stage.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    stage.style.setProperty('--stage-x', `${(0.5 - x) * 11}px`);
    stage.style.setProperty('--stage-y', `${(0.5 - y) * 7}px`);
  }, [enabled]);

  const handlePointerLeave = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--stage-x', '0px');
    stage.style.setProperty('--stage-y', '0px');
  }, []);

  const top3 = careerLeaders.slice(0, 3);
  // Reorder as 2nd, 1st, 3rd for podium
  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;

  return (
    <div className="relative">
      <MotionScene
        className="min-h-[525px] sm:min-h-[525px] border border-amber-700/50 rounded-[22px] overflow-hidden bg-[#0c1738] shadow-[0_25px_70px_#0009,inset_0_0_45px_#5c92ff20]"
        moteColor="rgba(255,220,148,"
        moteCount={30}
      >
        <div
          ref={stageRef}
          className="absolute inset-0"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ '--stage-x': '0px', '--stage-y': '0px' }}
        >
          {/* Background art with parallax */}
          <div
            className="absolute -inset-[2%] -z-30"
            style={{
              background: "url('/trophies/trophy-gallery.webp') center 66%/cover",
              transform: 'scale(1.035) translate(var(--stage-x), var(--stage-y))',
              transition: 'transform .3s ease-out',
            }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 -z-10 pointer-events-none" style={{ background: 'linear-gradient(#080d2580, transparent 45%, #080c22a6 100%)' }} />
        </div>

        {/* Stage header */}
        <div className="relative z-10 flex items-center justify-between px-5 sm:px-6 pt-5 sm:pt-6">
          <div>
            <p className="text-[#ffdc86] text-[9px] uppercase tracking-[.1em] font-bold">Permanent collection · Career wins</p>
            <h2 className="font-display text-xl sm:text-[23px] text-white mt-1">The champions gallery</h2>
          </div>
          <span className="text-[#d0dbf6] text-[11px] text-right hidden sm:block">Select a driver<br />to open their exhibit</span>
        </div>

        {/* Podium */}
        <div className="relative z-10 mx-auto mt-8 sm:mt-10 w-[94%] sm:w-[83%] max-w-[860px] grid grid-cols-3 gap-2 sm:gap-[clamp(12px,4vw,65px)] items-end pb-4">
          {podiumOrder.map((leader, idx) => {
            const place = idx === 1 ? 1 : idx === 0 ? 2 : 3;
            const minH = place === 1 ? 'min-h-[218px] sm:min-h-[255px]' : place === 2 ? 'min-h-[180px] sm:min-h-[205px]' : 'min-h-[170px] sm:min-h-[187px]';
            const borderColor = place === 1 ? 'border-[#f5d08a]' : place === 2 ? 'border-[#a6c7fb5c]' : 'border-[#d69e71]';
            const bgGradient = place === 1
              ? 'bg-gradient-to-b from-[#544127d9] to-[#121a33eb]'
              : 'bg-gradient-to-b from-[#16233bdd] to-[#0c1029eb]';
            const sealBorder = place === 1 ? 'border-[#ffd782]' : place === 3 ? 'border-[#d69e71]' : 'border-[#d5e3ff]';
            const sealSize = place === 1 ? 'w-[60px] h-[60px] sm:w-[83px] sm:h-[83px]' : 'w-[46px] h-[46px] sm:w-[67px] sm:h-[67px]';

            return (
              <button
                key={leader.ownerId}
                type="button"
                onClick={() => onOpenExhibit(leader, place)}
                className={`mk-lift flex flex-col items-center justify-center relative ${minH} w-full border ${borderColor} ${bgGradient} backdrop-blur-[12px] text-white shadow-[0_20px_30px_#030817ab] rounded-[32px_32px_10px_10px] sm:rounded-[60px_60px_13px_13px] cursor-pointer px-1 sm:px-[9px] py-[14px] sm:py-[17px] group hover:scale-[1.02] transition-transform focus-visible:outline-2 focus-visible:outline-[#8ddbff] focus-visible:outline-offset-4`}
                aria-label={`Open ${leader.character} exhibit`}
              >
                {/* Rank badge */}
                <span className="absolute -top-2.5 right-2 sm:right-3 text-sm sm:text-lg bg-[#171f38] border border-[#a6b6d7] px-1.5 sm:px-[7px] py-0.5 rounded font-display">
                  0{place}
                </span>

                {/* Character avatar */}
                <div className={`${sealSize} rounded-full overflow-hidden border-2 ${sealBorder} shadow-[inset_0_0_20px_#ffffff30,0_0_25px_#0008] mk-card-art`}>
                  <img
                    src={CHARACTER_IMAGES[leader.character] || ''}
                    alt={leader.character}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <h3 className="font-display text-lg sm:text-[25px] mt-2 leading-tight text-center">{leader.character}</h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">{leader.ownerName}</p>
                <strong className="mt-2 sm:mt-3 text-xl sm:text-[23px] font-display">
                  {leader.totalWins} <small className="text-sm">W</small>
                </strong>
                <span className="text-[7px] sm:text-[9px] tracking-[.14em] text-[#c1d0e8] uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  View exhibit ↗
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage footer */}
        <div className="relative z-10 flex justify-between items-center px-4 sm:px-6 pt-5 pb-4 text-[9px] sm:text-[10px] text-[#c3d3ef]">
          <span>
            <strong className="text-[#ffe2a1]">01 / {top3[0]?.character}</strong> · {top3[0]?.totalWins} career victories
          </span>
          <span className="text-[#97accd] hidden sm:block">Explore at your pace</span>
        </div>
      </MotionScene>
    </div>
  );
}

function AwardCard({ icon, title, character, ownerName, stat, detail, accent = 'from-mk-gold/20 to-yellow-900/20', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mk-lift bg-gradient-to-br ${accent} rounded-xl border border-white/10 p-4 text-center w-full text-left cursor-pointer group relative overflow-hidden hover:border-white/20 transition focus-visible:outline-2 focus-visible:outline-[#8ddbff] focus-visible:outline-offset-2`}
    >
      <span className="absolute right-3 top-3 text-[9px] text-[#a5c7e9] opacity-0 group-hover:opacity-100 transition-opacity">
        Explore ↗
      </span>
      <span className="text-3xl block mb-2">{icon}</span>
      <p className="font-display text-[10px] text-gray-400 uppercase tracking-wider mb-2">{title}</p>
      <CharacterBadge character={character || '?'} size="md" className="mx-auto" noLink />
      <p className="text-white font-bold text-sm mt-2">{character}</p>
      <p className="text-gray-500 text-[10px]">{ownerName}</p>
      {stat && <p className="text-mk-gold font-bold text-lg mt-1">{stat}</p>}
      {detail && <p className="text-gray-500 text-[10px]">{detail}</p>}
    </button>
  );
}

// ═══════════════════════════════════════════════
// HEAD-TO-HEAD TAB
// ═══════════════════════════════════════════════

function DuelComparison({ h2h, ownerA, ownerB }) {
  const infoA = OWNERS[ownerA] || {};
  const infoB = OWNERS[ownerB] || {};
  const rec = h2h[ownerA]?.[ownerB];

  if (!rec) {
    return <p className="text-center text-gray-400 py-6">No rivalry data found for this pair.</p>;
  }

  const total = rec.wins + rec.losses + rec.ties;
  const wA = rec.wins, wB = rec.losses;
  const leader = wA === wB
    ? 'The series is tied.'
    : `${wA > wB ? infoA.character : infoB.character} leads the series ${Math.max(wA, wB)}–${Math.min(wA, wB)}.`;

  return (
    <div className="mk-lift bg-gradient-to-br from-[#1d2a46] to-[#191b33] rounded-2xl border border-white/10 p-5 sm:p-6">
      <p className="text-[#ffdc86] text-[9px] uppercase tracking-[.1em] font-bold mb-4">All-time rivalry</p>

      {/* Duel layout */}
      <div className="grid grid-cols-[1fr_40px_1fr] sm:grid-cols-[1fr_80px_1fr] gap-2 sm:gap-3.5 items-center">
        <div className="text-center py-3 sm:py-4">
          <CharacterBadge character={infoA.character} size="md" className="mx-auto mb-2" noLink />
          <h3 className="font-display text-xl sm:text-3xl text-white">{infoA.character}</h3>
          <strong className="font-display text-4xl sm:text-6xl text-mk-gold block mt-1">{wA}</strong>
          <small className="text-[9px] uppercase tracking-[.15em] text-[#b1c6e3]">Wins</small>
        </div>

        {/* VS emblem */}
        <div className="w-9 h-9 sm:w-[65px] sm:h-[65px] mx-auto grid place-items-center bg-gradient-to-br from-[#4978c1] to-[#7b4ac0] border border-[#97c2ed] rotate-45 shadow-[0_0_30px_#4c77ff33]">
          <span className="-rotate-45 font-display text-sm sm:text-2xl text-white">VS</span>
        </div>

        <div className="text-center py-3 sm:py-4">
          <CharacterBadge character={infoB.character} size="md" className="mx-auto mb-2" noLink />
          <h3 className="font-display text-xl sm:text-3xl text-white">{infoB.character}</h3>
          <strong className="font-display text-4xl sm:text-6xl text-mk-gold block mt-1">{wB}</strong>
          <small className="text-[9px] uppercase tracking-[.15em] text-[#b1c6e3]">Wins</small>
        </div>
      </div>

      {/* Series track bar */}
      {total > 0 && (
        <div className="h-3 flex gap-1 my-3 sm:my-4">
          <span
            className="mk-bar block rounded bg-gradient-to-r from-[#40b7ec] to-[#8bdeff]"
            style={{ width: `${(wA / total) * 100}%` }}
          />
          <span
            className="mk-bar block rounded bg-gradient-to-r from-[#bc86ed] to-[#8761e9]"
            style={{ width: `${(wB / total) * 100}%` }}
          />
        </div>
      )}

      <p className="text-center text-[12px] text-[#c8d9ef]">{leader}</p>

      <div className="flex justify-center gap-4 sm:gap-6 mt-4 border-t border-white/10 pt-3.5 text-[10px] text-[#a3b8d6]">
        <span>{total} recorded meetings</span>
        <span>All seasons</span>
        <span>All cups</span>
      </div>

      {/* Detailed stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        <div className="bg-mk-darker/60 rounded-lg p-3 text-center">
          <p className="text-gray-400 text-[10px] uppercase">Win Rate</p>
          <p className={`text-lg font-bold ${wA >= wB ? 'text-green-400' : 'text-red-400'}`}>
            {total > 0 ? ((wA / total) * 100).toFixed(1) : '0.0'}%
          </p>
        </div>
        <div className="bg-mk-darker/60 rounded-lg p-3 text-center">
          <p className="text-gray-400 text-[10px] uppercase">Avg PF</p>
          <p className="text-lg font-bold text-white">{total > 0 ? (rec.pf / total).toFixed(1) : '—'}</p>
        </div>
        <div className="bg-mk-darker/60 rounded-lg p-3 text-center">
          <p className="text-gray-400 text-[10px] uppercase">Avg PA</p>
          <p className="text-lg font-bold text-white">{total > 0 ? (rec.pa / total).toFixed(1) : '—'}</p>
        </div>
        <div className="bg-mk-darker/60 rounded-lg p-3 text-center">
          <p className="text-gray-400 text-[10px] uppercase">Diff</p>
          <p className={`text-lg font-bold ${rec.pf - rec.pa > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {rec.pf - rec.pa > 0 ? '+' : ''}{(rec.pf - rec.pa).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
}

function MatchupHistory({ h2h, ownerA, ownerB }) {
  const rec = h2h[ownerA]?.[ownerB];
  if (!rec?.matchups?.length) return null;

  const sorted = [...rec.matchups].sort((a, b) => {
    if (a.season !== b.season) return b.season.localeCompare(a.season);
    return b.week - a.week;
  });

  return (
    <div className="bg-mk-dark/80 backdrop-blur rounded-2xl border border-white/10 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/10">
        <h3 className="font-display text-xs text-white uppercase tracking-wide">Matchup History</h3>
      </div>
      <div className="divide-y divide-white/5 max-h-[400px] overflow-y-auto">
        {sorted.map((m, i) => {
          const won = m.scoreA > m.scoreB;
          const tied = m.scoreA === m.scoreB;
          return (
            <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.03] transition">
              <div className="text-center shrink-0 w-16 sm:w-20">
                <p className="text-gray-500 text-[10px]">{m.season} {cupEmoji(m.cup)}</p>
                <p className="text-gray-400 text-[10px]">Week {m.week}</p>
              </div>
              <div className="flex-1 flex items-center justify-center gap-2 sm:gap-4">
                <span className={`font-bold text-sm sm:text-base ${won ? 'text-green-400' : tied ? 'text-yellow-400' : 'text-red-400'}`}>
                  {m.scoreA.toFixed(2)}
                </span>
                <span className="text-gray-600 text-xs">vs</span>
                <span className={`font-bold text-sm sm:text-base ${!won && !tied ? 'text-green-400' : tied ? 'text-yellow-400' : 'text-red-400'}`}>
                  {m.scoreB.toFixed(2)}
                </span>
              </div>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${won ? 'text-green-400 bg-green-400/10' : tied ? 'text-yellow-400 bg-yellow-400/10' : 'text-red-400 bg-red-400/10'}`}>
                {won ? 'W' : tied ? 'T' : 'L'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function H2HMatrix({ h2h, onSelect, highlightA, highlightB }) {
  const [spotRow, setSpotRow] = useState(null);
  const [spotCol, setSpotCol] = useState(null);

  return (
    <div className="bg-mk-dark/80 backdrop-blur rounded-2xl border border-white/10 overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h3 className="font-display text-xs sm:text-sm text-white uppercase tracking-wide">All-Time Head-to-Head Matrix</h3>
        <p className="text-gray-500 text-[10px] mt-1">Tap any cell to see matchup details</p>
      </div>

      {/* Legend */}
      <div className="flex gap-3 sm:gap-4 flex-wrap px-4 py-3 border-b border-white/10 text-[10px] text-[#adbad5]">
        <span><i className="inline-block w-[7px] h-[7px] rounded-full bg-[#69dfad] mr-1.5" />Winning record</span>
        <span><i className="inline-block w-[7px] h-[7px] rounded-full bg-[#ff8c96] mr-1.5" />Losing record</span>
        <span><i className="inline-block w-[7px] h-[7px] rounded-full bg-[#ffd073] mr-1.5" />Tied series</span>
        <span className="hidden sm:inline">Read each row against its column opponent</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[10px] sm:text-xs">
          <thead>
            <tr className="border-b border-white/10">
              <th className="sticky left-0 z-10 bg-mk-dark py-2 px-1 sm:px-2 text-gray-400 font-bold text-left min-w-[60px] sm:min-w-[80px]">vs</th>
              {ownerList.map((o, ci) => (
                <th
                  key={o.id}
                  className={`py-2 px-0.5 sm:px-1 text-center min-w-[40px] sm:min-w-[52px] transition-colors ${spotCol === ci ? 'bg-white/[0.06]' : ''}`}
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <CharacterBadge character={o.character} size="xs" />
                    <span className="text-gray-400 text-[8px] sm:text-[9px] truncate max-w-[40px] sm:max-w-[52px]">
                      {o.character.split(' ')[0]}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ownerList.map((row, ri) => (
              <tr
                key={row.id}
                className={`border-b border-white/5 transition-colors ${spotRow === ri ? 'mk-crosshair' : 'hover:bg-white/[0.03]'}`}
              >
                <td className="sticky left-0 z-10 bg-mk-dark/95 py-1.5 px-1 sm:px-2">
                  <div className="flex items-center gap-1">
                    <CharacterBadge character={row.character} size="xs" />
                    <span className="text-white font-semibold text-[9px] sm:text-[10px] truncate hidden sm:inline">{row.character.split(' ')[0]}</span>
                  </div>
                </td>
                {ownerList.map((col, ci) => {
                  if (row.id === col.id) {
                    return <td key={col.id} className="text-center bg-white/[0.02] py-1.5 px-0.5"><span className="text-gray-600">—</span></td>;
                  }
                  const rec = h2h[row.id]?.[col.id];
                  if (!rec || (rec.wins === 0 && rec.losses === 0 && rec.ties === 0)) {
                    return <td key={col.id} className="text-center py-1.5 px-0.5"><span className="text-gray-700 text-[9px]">0-0</span></td>;
                  }
                  const isWinning = rec.wins > rec.losses;
                  const isLosing = rec.losses > rec.wins;
                  return (
                    <td key={col.id} className={`text-center py-1.5 px-0.5 transition-colors ${spotCol === ci ? 'mk-focus-col' : ''}`}>
                      <button
                        onClick={() => onSelect(row.id, col.id)}
                        onFocus={() => { setSpotRow(ri); setSpotCol(ci); }}
                        onBlur={() => { setSpotRow(null); setSpotCol(null); }}
                        onMouseEnter={() => { setSpotRow(ri); setSpotCol(ci); }}
                        onMouseLeave={() => { setSpotRow(null); setSpotCol(null); }}
                        className={`px-1 py-0.5 rounded text-[9px] sm:text-[10px] font-bold transition hover:scale-110 cursor-pointer ${
                          isWinning ? 'text-green-400 bg-green-400/10 hover:bg-green-400/20' :
                          isLosing ? 'text-red-400 bg-red-400/10 hover:bg-red-400/20' :
                          'text-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20'
                        }`}
                      >
                        {rec.wins}-{rec.losses}{rec.ties > 0 ? `-${rec.ties}` : ''}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OwnerSelect({ label, value, onChange }) {
  return (
    <div className="flex-1">
      <label className="text-gray-400 text-[10px] uppercase block mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-mk-darker border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-mk-blue transition"
      >
        <option value="">Select player...</option>
        {ownerList.map(o => (
          <option key={o.id} value={o.id}>{o.character} ({o.name})</option>
        ))}
      </select>
    </div>
  );
}

function RivalryCard({ h2h, title, type }) {
  const rivalry = useMemo(() => {
    let best = null;
    const seen = new Set();
    Object.entries(h2h).forEach(([idA, opponents]) => {
      Object.entries(opponents).forEach(([idB, rec]) => {
        const key = [idA, idB].sort().join('-');
        if (seen.has(key)) return;
        seen.add(key);
        const total = rec.wins + rec.losses + rec.ties;
        if (total === 0) return;
        if (type === 'lopsided') {
          const diff = Math.abs(rec.wins - rec.losses);
          if (!best || diff > best.diff) best = { idA, idB, rec, diff, total };
        } else if (type === 'most-games') {
          if (!best || total > best.total) best = { idA, idB, rec, total, diff: Math.abs(rec.wins - rec.losses) };
        } else if (type === 'closest') {
          const diff = Math.abs(rec.wins - rec.losses);
          if (total >= 3 && (!best || diff < best.diff || (diff === best.diff && total > best.total)))
            best = { idA, idB, rec, diff, total };
        }
      });
    });
    return best;
  }, [h2h, type]);

  if (!rivalry) return null;
  const charA = OWNERS[rivalry.idA]?.character || '?';
  const charB = OWNERS[rivalry.idB]?.character || '?';

  return (
    <div className="mk-lift bg-mk-dark/80 backdrop-blur rounded-2xl border border-white/10 p-4">
      <h4 className="font-display text-[10px] text-mk-blue uppercase tracking-wide mb-3">{title}</h4>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CharacterBadge character={charA} size="sm" />
          <span className="text-white font-bold text-sm">{charA.split(' ')[0]}</span>
        </div>
        <div className="text-center px-2">
          <p className="text-white font-bold text-base">{rivalry.rec.wins}-{rivalry.rec.losses}{rivalry.rec.ties > 0 ? `-${rivalry.rec.ties}` : ''}</p>
          <p className="text-gray-500 text-[10px]">{rivalry.total} games</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-sm">{charB.split(' ')[0]}</span>
          <CharacterBadge character={charB} size="sm" />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// RECORDS TAB
// ═══════════════════════════════════════════════

function RecordCard({ icon, title, children, accent = 'border-white/10', onClick }) {
  const Wrapper = onClick ? 'button' : 'div';
  return (
    <Wrapper
      onClick={onClick}
      className={`mk-lift bg-mk-dark/80 backdrop-blur rounded-2xl border ${accent} p-4 sm:p-5 text-left w-full group relative overflow-hidden ${onClick ? 'cursor-pointer hover:border-white/20 transition focus-visible:outline-2 focus-visible:outline-[#8ddbff]' : ''}`}
    >
      {onClick && (
        <span className="absolute right-4 top-4 text-[9px] text-[#a5c7e9] opacity-0 group-hover:opacity-100 transition-opacity">
          Explore record ↗
        </span>
      )}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">{icon}</span>
        <h3 className="font-display text-xs sm:text-sm text-white uppercase tracking-wide">{title}</h3>
      </div>
      {children}
    </Wrapper>
  );
}

function StatLine({ label, value, sub, character }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
      {character && <CharacterBadge character={character} size="xs" noLink />}
      <div className="flex-1 min-w-0">
        <p className="text-gray-400 text-xs">{label}</p>
        <p className="text-white font-bold text-sm">{value}</p>
      </div>
      {sub && <p className="text-gray-500 text-[10px] text-right shrink-0">{sub}</p>}
    </div>
  );
}

function TopScoresTable({ scores, title, icon, accent, highestScore }) {
  const [search, setSearch] = useState('');
  const maxScore = highestScore || (scores[0]?.points || 1);

  const filtered = search
    ? scores.filter(s => s.character.toLowerCase().includes(search.toLowerCase()))
    : scores;

  return (
    <RecordCard icon={icon} title={title} accent={accent}>
      {/* Search bar */}
      <div className="flex justify-between items-center gap-3 mb-3">
        <h4 className="text-white text-sm font-display">Top weekly scores</h4>
        <input
          type="search"
          placeholder="Find a racer…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#17203a] text-[#f0f5ff] border border-[#456182] rounded-lg px-3 py-2 text-xs w-full max-w-[230px] focus:outline-none focus:border-mk-blue transition"
          aria-label="Search weekly score records"
        />
      </div>

      <div className="space-y-0">
        {filtered.length === 0 && (
          <p className="text-[#b7c8e0] py-5 text-center text-sm">No matching racer found.</p>
        )}
        {filtered.map((s, i) => {
          const origIdx = scores.indexOf(s);
          const barWidth = (s.points / maxScore) * 100;
          return (
            <div
              key={`${s.character}-${s.season}-${s.week}-${i}`}
              className="grid grid-cols-[35px_1fr_auto] items-center gap-2 py-1.5 border-b border-white/5 last:border-0 relative isolate overflow-hidden"
            >
              {/* Score width background bar */}
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background: 'linear-gradient(90deg, #29567c55, transparent)',
                  width: `${barWidth}%`,
                  transition: 'width .8s',
                }}
              />
              <span className={`text-xs font-bold text-center ${origIdx < 3 ? 'text-mk-gold' : 'text-gray-500'}`}>{origIdx + 1}</span>
              <div className="flex items-center gap-2 min-w-0">
                <CharacterBadge character={s.character} size="xs" />
                <div className="min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{s.character}</p>
                  <p className="text-gray-500 text-[10px]">{s.season} {cupEmoji(s.cup)} Wk {s.week}</p>
                </div>
              </div>
              <span className="text-white font-bold text-sm">{s.points.toFixed(2)}</span>
            </div>
          );
        })}
      </div>
    </RecordCard>
  );
}

function CareerTable({ leaders }) {
  return (
    <RecordCard icon="📊" title="Career Leaderboard">
      {/* Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-gray-400 text-xs py-2 font-bold">#</th>
              <th className="text-left text-gray-400 text-xs py-2 font-bold">Owner</th>
              <th className="text-center text-gray-400 text-xs py-2 font-bold">W</th>
              <th className="text-center text-gray-400 text-xs py-2 font-bold">L</th>
              <th className="text-center text-gray-400 text-xs py-2 font-bold">Win%</th>
              <th className="text-right text-gray-400 text-xs py-2 font-bold">Total PF</th>
              <th className="text-right text-gray-400 text-xs py-2 font-bold">Avg PF</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((l, i) => (
              <tr key={l.ownerId} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="py-2 text-gray-500 font-bold">{i + 1}</td>
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    <CharacterBadge character={l.character} size="xs" />
                    <div>
                      <span className="text-white font-semibold">{l.character}</span>
                      <span className="text-gray-500 text-[10px] ml-1.5 hidden lg:inline">{l.ownerName}</span>
                    </div>
                  </div>
                </td>
                <td className="py-2 text-center text-green-400 font-bold">{l.totalWins}</td>
                <td className="py-2 text-center text-red-400 font-bold">{l.totalLosses}</td>
                <td className="py-2 text-center text-white font-bold">{(l.winPct * 100).toFixed(1)}%</td>
                <td className="py-2 text-right text-gray-300">{l.totalFpts.toFixed(1)}</td>
                <td className="py-2 text-right text-gray-300">{l.avgFpts.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile */}
      <div className="md:hidden space-y-2">
        {leaders.map((l, i) => (
          <div key={l.ownerId} className="flex items-center gap-3 p-2 rounded-lg bg-mk-darker/40">
            <span className={`text-xs font-bold w-5 text-center ${i < 3 ? 'text-mk-gold' : 'text-gray-500'}`}>{i + 1}</span>
            <CharacterBadge character={l.character} size="xs" />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{l.character}</p>
              <p className="text-gray-500 text-[10px]">{l.ownerName}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-bold text-sm">{l.totalWins}-{l.totalLosses}</p>
              <p className="text-gray-400 text-[10px]">{(l.winPct * 100).toFixed(1)}%</p>
            </div>
          </div>
        ))}
      </div>
    </RecordCard>
  );
}

// ═══════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════

export default function TrophyRoom() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'trophies';
  const [tab, setTab] = useState(['trophies', 'h2h', 'records'].includes(initialTab) ? initialTab : 'trophies');
  const [recordsTab, setRecordsTab] = useState('fame');
  const allTime = useAllTimeStats();
  const { play } = useSound();

  // Scroll-triggered reveal for cards and records
  const revealRef = useScrollReveal('button[class*="mk-lift"], div[class*="mk-lift"]', [tab, recordsTab]);

  // H2H state
  const [selectedA, setSelectedA] = useState('');
  const [selectedB, setSelectedB] = useState('');
  const [detailView, setDetailView] = useState(null);

  // Exhibit dialog state
  const [exhibit, setExhibit] = useState(null);

  // Play trophy fanfare when data loads
  useEffect(() => {
    if (allTime.data && !allTime.loading) {
      const timer = setTimeout(() => play('trophy'), 300);
      return () => clearTimeout(timer);
    }
  }, [allTime.data, allTime.loading]);

  // Update URL when tab changes
  const changeTab = useCallback((t) => {
    setTab(t);
    setSearchParams(t === 'trophies' ? {} : { tab: t }, { replace: true });
    setDetailView(null);
  }, [setSearchParams]);

  if (allTime.loading) return <LoadingSpinner message="Polishing the trophies..." />;
  if (allTime.error) return (
    <div className="text-center py-20 text-red-400">
      Error loading Hall of Champions: {allTime.error}
      <button onClick={allTime.refresh} className="ml-3 underline hover:text-white">Retry</button>
    </div>
  );

  const { records, careerLeaders, h2h } = allTime.data;

  // ── Trophy Room awards ──
  const allTimeAwards = [];
  if (careerLeaders[0]) {
    allTimeAwards.push({
      title: 'Winningest Owner', icon: '🏆',
      character: careerLeaders[0].character, ownerName: careerLeaders[0].ownerName,
      stat: `${careerLeaders[0].totalWins} Wins`,
      detail: `${(careerLeaders[0].winPct * 100).toFixed(1)}% win rate`,
      accent: 'from-mk-gold/20 to-yellow-900/20',
      exhibit: { eyebrow: 'Career exhibit', title: careerLeaders[0].character, facts: [['Manager', careerLeaders[0].ownerName], ['Career wins', careerLeaders[0].totalWins], ['Win rate', `${(careerLeaders[0].winPct * 100).toFixed(1)}%`], ['Career PF', careerLeaders[0].totalFpts.toFixed(0)]] },
    });
  }
  const bestWinPct = [...careerLeaders].sort((a, b) => b.winPct - a.winPct)[0];
  if (bestWinPct) {
    allTimeAwards.push({
      title: 'Best Win Rate', icon: '🎯',
      character: bestWinPct.character, ownerName: bestWinPct.ownerName,
      stat: `${(bestWinPct.winPct * 100).toFixed(1)}%`,
      detail: `${bestWinPct.totalWins}-${bestWinPct.totalLosses} record`,
      accent: 'from-blue-500/20 to-blue-900/20',
      exhibit: { eyebrow: 'Career exhibit', title: bestWinPct.character, facts: [['Manager', bestWinPct.ownerName], ['Win rate', `${(bestWinPct.winPct * 100).toFixed(1)}%`], ['Record', `${bestWinPct.totalWins}-${bestWinPct.totalLosses}`], ['Career PF', bestWinPct.totalFpts.toFixed(0)]] },
    });
  }
  const mostPts = [...careerLeaders].sort((a, b) => b.totalFpts - a.totalFpts)[0];
  if (mostPts) {
    allTimeAwards.push({
      title: 'Points Machine', icon: '💰',
      character: mostPts.character, ownerName: mostPts.ownerName,
      stat: `${mostPts.totalFpts.toFixed(0)} pts`,
      detail: `${mostPts.avgFpts.toFixed(1)} avg per game`,
      accent: 'from-green-500/20 to-green-900/20',
      exhibit: { eyebrow: 'Career exhibit', title: mostPts.character, facts: [['Manager', mostPts.ownerName], ['Career PF', mostPts.totalFpts.toFixed(0)], ['Avg per game', mostPts.avgFpts.toFixed(1)], ['Career wins', mostPts.totalWins]] },
    });
  }
  if (records.highestScore) {
    allTimeAwards.push({
      title: 'Single Week Record', icon: '🚀',
      character: records.highestScore.character, ownerName: records.highestScore.ownerName,
      stat: `${records.highestScore.points.toFixed(2)}`,
      detail: `${records.highestScore.season} Week ${records.highestScore.week}`,
      accent: 'from-red-500/20 to-red-900/20',
      exhibit: { eyebrow: 'Scoring exhibit', title: 'Highest weekly score', facts: [['Score', records.highestScore.points.toFixed(2)], ['Season', records.highestScore.season], ['Cup', LEAGUE_META[records.highestScore.cup]?.name || records.highestScore.cup], ['Week', records.highestScore.week]] },
    });
  }
  if (records.biggestBlowout) {
    allTimeAwards.push({
      title: 'Biggest Blowout', icon: '💥',
      character: records.biggestBlowout.winner, ownerName: '',
      stat: `${records.biggestBlowout.margin.toFixed(2)} margin`,
      detail: `vs ${records.biggestBlowout.loser}`,
      accent: 'from-orange-500/20 to-orange-900/20',
      exhibit: { eyebrow: 'League record', title: 'Biggest blowout', facts: [['Winner', records.biggestBlowout.winner], ['Score', `${records.biggestBlowout.winScore.toFixed(2)} - ${records.biggestBlowout.loseScore.toFixed(2)}`], ['Margin', records.biggestBlowout.margin.toFixed(2)], ['When', `${records.biggestBlowout.season} ${cupEmoji(records.biggestBlowout.cup)} Wk ${records.biggestBlowout.week}`]] },
    });
  }
  if (records.closestGame) {
    allTimeAwards.push({
      title: 'Closest Win Ever', icon: '🎯',
      character: records.closestGame.winner, ownerName: '',
      stat: `${records.closestGame.margin.toFixed(2)} margin`,
      detail: `vs ${records.closestGame.loser}`,
      accent: 'from-purple-500/20 to-purple-900/20',
      exhibit: { eyebrow: 'League record', title: 'Closest game', facts: [['Winner', records.closestGame.winner], ['Score', `${records.closestGame.winScore.toFixed(2)} - ${records.closestGame.loseScore.toFixed(2)}`], ['Margin', records.closestGame.margin.toFixed(2)], ['When', `${records.closestGame.season} ${cupEmoji(records.closestGame.cup)} Wk ${records.closestGame.week}`]] },
    });
  }
  if (records.lowestScore) {
    allTimeAwards.push({
      title: 'Worst Performance', icon: '🍌',
      character: records.lowestScore.character, ownerName: records.lowestScore.ownerName,
      stat: `${records.lowestScore.points.toFixed(2)}`,
      detail: `${records.lowestScore.season} Week ${records.lowestScore.week}`,
      accent: 'from-gray-500/20 to-gray-900/20',
      exhibit: { eyebrow: 'League record', title: 'Lowest weekly score', facts: [['Score', records.lowestScore.points.toFixed(2)], ['Owner', records.lowestScore.ownerName], ['Season', records.lowestScore.season], ['Week', records.lowestScore.week]] },
    });
  }
  const mostLosses = [...careerLeaders].sort((a, b) => b.totalLosses - a.totalLosses)[0];
  if (mostLosses) {
    allTimeAwards.push({
      title: 'Most Losses', icon: '😅',
      character: mostLosses.character, ownerName: mostLosses.ownerName,
      stat: `${mostLosses.totalLosses} L`,
      detail: `${mostLosses.totalWins}-${mostLosses.totalLosses} career`,
      accent: 'from-red-900/20 to-gray-900/20',
      exhibit: { eyebrow: 'Career exhibit', title: mostLosses.character, facts: [['Manager', mostLosses.ownerName], ['Total losses', mostLosses.totalLosses], ['Record', `${mostLosses.totalWins}-${mostLosses.totalLosses}`], ['Win rate', `${(mostLosses.winPct * 100).toFixed(1)}%`]] },
    });
  }

  // ── H2H handlers ──
  const handleMatrixSelect = (a, b) => {
    setSelectedA(a);
    setSelectedB(b);
    setDetailView({ a, b });
  };

  const handleDropdownCompare = () => {
    if (selectedA && selectedB && selectedA !== selectedB) {
      setDetailView({ a: selectedA, b: selectedB });
    }
  };

  // ── Driver exhibit opener ──
  const openDriverExhibit = (leader, place) => {
    setExhibit({
      eyebrow: `Career podium · Position ${place}`,
      title: leader.character,
      facts: [
        ['Manager', leader.ownerName],
        ['Career wins', leader.totalWins],
        ...(leader.winPct ? [['Win rate', `${(leader.winPct * 100).toFixed(1)}%`]] : []),
        ...(leader.totalFpts ? [['Career PF', leader.totalFpts.toFixed(0)]] : []),
      ],
      action: {
        label: 'Explore rivalries →',
        run: () => {
          setExhibit(null);
          changeTab('h2h');
          // Find the owner ID for this character
          const entry = ownerList.find(o => o.character === leader.character);
          if (entry) setSelectedA(entry.id);
        },
      },
    });
  };

  return (
    <div ref={revealRef}>
      {/* Header */}
      <div className="text-center mb-6 mk-welcome">
        <div className="text-5xl sm:text-6xl mb-3 mk-floating">🏆</div>
        <h2 className="font-display text-xl md:text-2xl text-mk-gold mb-1">HALL OF CHAMPIONS</h2>
        <p className="text-gray-400 text-sm font-body">The legends, the rivalries, and the eternal records</p>
      </div>

      {/* Main tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 justify-start sm:justify-center">
        <TabButton active={tab === 'trophies'} onClick={() => changeTab('trophies')}>🏆 Trophy Room</TabButton>
        <TabButton active={tab === 'h2h'} onClick={() => changeTab('h2h')}>🏁 Head to Head</TabButton>
        <TabButton active={tab === 'records'} onClick={() => changeTab('records')}>📜 Records</TabButton>
      </div>

      {/* ═══════ TROPHY ROOM TAB ═══════ */}
      {tab === 'trophies' && (
        <div className="space-y-8">
          <GalleryStage careerLeaders={careerLeaders} onOpenExhibit={openDriverExhibit} />

          {/* All-Time Awards */}
          <div>
            <h3 className="font-display text-sm text-gray-400 uppercase tracking-wide mb-4 text-center">All-Time Records & Awards</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {allTimeAwards.map((a, i) => (
                <AwardCard
                  key={i}
                  {...a}
                  onClick={() => setExhibit(a.exhibit)}
                />
              ))}
            </div>
          </div>

          {/* Season Banners */}
          <div className="space-y-4">
            {Object.keys(SEASONS).sort((a, b) => b - a).map(season => (
              <div key={season} className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-mk-gold/10 via-transparent to-mk-gold/10 rounded-2xl" />
                <div className="relative bg-mk-dark/90 backdrop-blur rounded-2xl border border-mk-gold/20 overflow-hidden">
                  <div className="bg-gradient-to-r from-mk-gold/20 to-yellow-600/20 px-5 py-3 border-b border-mk-gold/20">
                    <h3 className="font-display text-lg text-mk-gold tracking-wide">{season} SEASON</h3>
                  </div>
                  <div className="p-5">
                    <p className="text-gray-400 text-sm">
                      {SEASONS[season].current ? 'Season in progress' : 'Season complete'} — {Object.keys(LEAGUE_META).map(k => `${LEAGUE_META[k].emoji} ${LEAGUE_META[k].name}`).join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══════ HEAD-TO-HEAD TAB ═══════ */}
      {tab === 'h2h' && (
        <div className="space-y-6">
          {detailView ? (
            <>
              <button
                onClick={() => setDetailView(null)}
                className="text-mk-blue hover:underline text-sm flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                Back to matrix
              </button>
              <DuelComparison h2h={h2h} ownerA={detailView.a} ownerB={detailView.b} />
              <MatchupHistory h2h={h2h} ownerA={detailView.a} ownerB={detailView.b} />
            </>
          ) : (
            <>
              {/* Quick Compare */}
              <div className="bg-gradient-to-br from-[#1d2a46] to-[#191b33] rounded-2xl border border-white/10 p-4 sm:p-5">
                <p className="text-[#ffdc86] text-[9px] uppercase tracking-[.1em] font-bold mb-3">Quick compare</p>
                <div className="flex gap-3 items-end flex-wrap sm:flex-nowrap">
                  <OwnerSelect label="Player 1" value={selectedA} onChange={setSelectedA} />
                  <span className="text-gray-500 text-sm font-bold pb-2 hidden sm:block">vs</span>
                  <OwnerSelect label="Player 2" value={selectedB} onChange={setSelectedB} />
                  <button
                    onClick={handleDropdownCompare}
                    disabled={!selectedA || !selectedB || selectedA === selectedB}
                    className="px-4 py-2 rounded-lg bg-mk-blue text-white text-sm font-bold transition hover:bg-mk-blue/80 disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap shrink-0 active:scale-95"
                  >
                    Compare
                  </button>
                </div>
              </div>

              <H2HMatrix h2h={h2h} onSelect={handleMatrixSelect} />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <RivalryCard h2h={h2h} title="Most Lopsided Rivalry" type="lopsided" />
                <RivalryCard h2h={h2h} title="Most Games Played" type="most-games" />
                <RivalryCard h2h={h2h} title="Closest Rivalry" type="closest" />
              </div>
            </>
          )}
        </div>
      )}

      {/* ═══════ RECORDS TAB ═══════ */}
      {tab === 'records' && (
        <div>
          {/* Sub-tabs */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1 justify-start sm:justify-center">
            <SubTabButton active={recordsTab === 'fame'} onClick={() => setRecordsTab('fame')}>🏆 Hall of Fame</SubTabButton>
            <SubTabButton active={recordsTab === 'shame'} onClick={() => setRecordsTab('shame')}>🍌 Hall of Shame</SubTabButton>
            <SubTabButton active={recordsTab === 'records'} onClick={() => setRecordsTab('records')}>📊 Career Stats</SubTabButton>
          </div>

          {/* Hall of Fame */}
          {recordsTab === 'fame' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <RecordCard
                  icon="🚀" title="Highest Weekly Score" accent="border-mk-gold/30"
                  onClick={records.highestScore ? () => setExhibit({ eyebrow: 'League record', title: 'Highest weekly score', facts: [['Score', records.highestScore.points.toFixed(2)], ['Owner', `${records.highestScore.character} · ${records.highestScore.ownerName}`], ['Season', records.highestScore.season], ['Week', records.highestScore.week]] }) : undefined}
                >
                  {records.highestScore && (
                    <StatLine
                      character={records.highestScore.character}
                      label={`${records.highestScore.season} ${cupEmoji(records.highestScore.cup)} Week ${records.highestScore.week}`}
                      value={`${records.highestScore.points.toFixed(2)} pts`}
                      sub={records.highestScore.ownerName}
                    />
                  )}
                </RecordCard>

                <RecordCard
                  icon="💥" title="Biggest Blowout" accent="border-red-500/30"
                  onClick={records.biggestBlowout ? () => setExhibit({ eyebrow: 'League record', title: 'Biggest blowout', facts: [['Winner', records.biggestBlowout.winner], ['Score', `${records.biggestBlowout.winScore.toFixed(2)} - ${records.biggestBlowout.loseScore.toFixed(2)}`], ['Margin', records.biggestBlowout.margin.toFixed(2)], ['When', `${records.biggestBlowout.season} ${cupEmoji(records.biggestBlowout.cup)} Wk ${records.biggestBlowout.week}`]] }) : undefined}
                >
                  {records.biggestBlowout && (
                    <StatLine
                      character={records.biggestBlowout.winner}
                      label={`${records.biggestBlowout.winner} vs ${records.biggestBlowout.loser}`}
                      value={`${records.biggestBlowout.winScore.toFixed(2)} - ${records.biggestBlowout.loseScore.toFixed(2)} (${records.biggestBlowout.margin.toFixed(2)} margin)`}
                      sub={`${records.biggestBlowout.season} ${cupEmoji(records.biggestBlowout.cup)} Wk ${records.biggestBlowout.week}`}
                    />
                  )}
                </RecordCard>

                <RecordCard
                  icon="🎯" title="Closest Game" accent="border-blue-500/30"
                  onClick={records.closestGame ? () => setExhibit({ eyebrow: 'League record', title: 'Closest game', facts: [['Winner', records.closestGame.winner], ['Score', `${records.closestGame.winScore.toFixed(2)} - ${records.closestGame.loseScore.toFixed(2)}`], ['Margin', records.closestGame.margin.toFixed(2)], ['When', `${records.closestGame.season} ${cupEmoji(records.closestGame.cup)} Wk ${records.closestGame.week}`]] }) : undefined}
                >
                  {records.closestGame && (
                    <StatLine
                      character={records.closestGame.winner}
                      label={`${records.closestGame.winner} vs ${records.closestGame.loser}`}
                      value={`${records.closestGame.winScore.toFixed(2)} - ${records.closestGame.loseScore.toFixed(2)} (${records.closestGame.margin.toFixed(2)} margin)`}
                      sub={`${records.closestGame.season} ${cupEmoji(records.closestGame.cup)} Wk ${records.closestGame.week}`}
                    />
                  )}
                </RecordCard>

                <RecordCard
                  icon="🔥" title="Highest Combined Score" accent="border-orange-500/30"
                  onClick={records.highestCombined ? () => setExhibit({ eyebrow: 'League record', title: 'Highest combined score', facts: [['Teams', `${records.highestCombined.teamA} vs ${records.highestCombined.teamB}`], ['Combined', records.highestCombined.total.toFixed(2)], ['Scores', `${records.highestCombined.scoreA.toFixed(2)} - ${records.highestCombined.scoreB.toFixed(2)}`], ['When', `${records.highestCombined.season} ${cupEmoji(records.highestCombined.cup)} Wk ${records.highestCombined.week}`]] }) : undefined}
                >
                  {records.highestCombined && (
                    <StatLine
                      character={records.highestCombined.teamA}
                      label={`${records.highestCombined.teamA} vs ${records.highestCombined.teamB}`}
                      value={`${records.highestCombined.total.toFixed(2)} combined`}
                      sub={`${records.highestCombined.season} ${cupEmoji(records.highestCombined.cup)} Wk ${records.highestCombined.week}`}
                    />
                  )}
                </RecordCard>
              </div>

              <TopScoresTable
                scores={records.top10Scores || []}
                title="Top 10 Weekly Scores"
                icon="🥇"
                accent="border-mk-gold/20"
                highestScore={records.top10Scores?.[0]?.points}
              />
            </div>
          )}

          {/* Hall of Shame */}
          {recordsTab === 'shame' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <RecordCard
                  icon="📉" title="Lowest Weekly Score" accent="border-gray-500/30"
                  onClick={records.lowestScore ? () => setExhibit({ eyebrow: 'League record', title: 'Lowest weekly score', facts: [['Score', records.lowestScore.points.toFixed(2)], ['Owner', `${records.lowestScore.character} · ${records.lowestScore.ownerName}`], ['Season', records.lowestScore.season], ['Week', records.lowestScore.week]] }) : undefined}
                >
                  {records.lowestScore && (
                    <StatLine character={records.lowestScore.character} label={`${records.lowestScore.season} ${cupEmoji(records.lowestScore.cup)} Week ${records.lowestScore.week}`} value={`${records.lowestScore.points.toFixed(2)} pts`} sub={records.lowestScore.ownerName} />
                  )}
                </RecordCard>

                <RecordCard
                  icon="😴" title="Lowest Combined Score" accent="border-gray-500/30"
                  onClick={records.lowestCombined ? () => setExhibit({ eyebrow: 'League record', title: 'Lowest combined score', facts: [['Teams', `${records.lowestCombined.teamA} vs ${records.lowestCombined.teamB}`], ['Combined', records.lowestCombined.total.toFixed(2)], ['Scores', `${records.lowestCombined.scoreA.toFixed(2)} - ${records.lowestCombined.scoreB.toFixed(2)}`], ['When', `${records.lowestCombined.season} ${cupEmoji(records.lowestCombined.cup)} Wk ${records.lowestCombined.week}`]] }) : undefined}
                >
                  {records.lowestCombined && (
                    <StatLine character={records.lowestCombined.teamA} label={`${records.lowestCombined.teamA} vs ${records.lowestCombined.teamB}`} value={`${records.lowestCombined.total.toFixed(2)} combined`} sub={`${records.lowestCombined.season} ${cupEmoji(records.lowestCombined.cup)} Wk ${records.lowestCombined.week}`} />
                  )}
                </RecordCard>

                <RecordCard
                  icon="💀" title="Worst Blowout Loss" accent="border-red-900/30"
                  onClick={records.biggestBlowout ? () => setExhibit({ eyebrow: 'League record', title: 'Worst blowout loss', facts: [['Loser', records.biggestBlowout.loser], ['Score', `${records.biggestBlowout.loseScore.toFixed(2)} - ${records.biggestBlowout.winScore.toFixed(2)}`], ['Lost to', records.biggestBlowout.winner], ['When', `${records.biggestBlowout.season} ${cupEmoji(records.biggestBlowout.cup)} Wk ${records.biggestBlowout.week}`]] }) : undefined}
                >
                  {records.biggestBlowout && (
                    <StatLine character={records.biggestBlowout.loser} label={`Lost to ${records.biggestBlowout.winner} by ${records.biggestBlowout.margin.toFixed(2)}`} value={`${records.biggestBlowout.loseScore.toFixed(2)} - ${records.biggestBlowout.winScore.toFixed(2)}`} sub={`${records.biggestBlowout.season} ${cupEmoji(records.biggestBlowout.cup)} Wk ${records.biggestBlowout.week}`} />
                  )}
                </RecordCard>

                <RecordCard icon="🐌" title="Lowest Career Win %" accent="border-gray-500/30">
                  {careerLeaders.length > 0 && (() => {
                    const worst = [...careerLeaders].sort((a, b) => a.winPct - b.winPct)[0];
                    return <StatLine character={worst.character} label={`${worst.totalWins}-${worst.totalLosses} career record`} value={`${(worst.winPct * 100).toFixed(1)}% win rate`} sub={worst.ownerName} />;
                  })()}
                </RecordCard>
              </div>

              <TopScoresTable
                scores={records.bottom10Scores || []}
                title="Bottom 10 Weekly Scores"
                icon="🗑️"
                accent="border-gray-500/20"
                highestScore={records.top10Scores?.[0]?.points}
              />
            </div>
          )}

          {/* Career Stats */}
          {recordsTab === 'records' && (
            <div className="space-y-4">
              <CareerTable leaders={careerLeaders} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <RecordCard icon="🏅" title="Most Career Wins">
                  {careerLeaders.slice(0, 3).map((l) => (
                    <StatLine key={l.ownerId} character={l.character} label={l.ownerName} value={`${l.totalWins} wins`} sub={`${(l.winPct * 100).toFixed(1)}%`} />
                  ))}
                </RecordCard>
                <RecordCard icon="💰" title="Most Career Points">
                  {[...careerLeaders].sort((a, b) => b.totalFpts - a.totalFpts).slice(0, 3).map((l) => (
                    <StatLine key={l.ownerId} character={l.character} label={l.ownerName} value={`${l.totalFpts.toFixed(1)} pts`} sub={`${l.avgFpts.toFixed(1)} avg`} />
                  ))}
                </RecordCard>
                <RecordCard icon="🎯" title="Best Win Percentage">
                  {[...careerLeaders].sort((a, b) => b.winPct - a.winPct).slice(0, 3).map((l) => (
                    <StatLine key={l.ownerId} character={l.character} label={`${l.totalWins}-${l.totalLosses}`} value={`${(l.winPct * 100).toFixed(1)}%`} sub={l.ownerName} />
                  ))}
                </RecordCard>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════ EXHIBIT DIALOG ═══════ */}
      <ExhibitDialog
        open={!!exhibit}
        onClose={() => setExhibit(null)}
        eyebrow={exhibit?.eyebrow}
        title={exhibit?.title || ''}
      >
        {exhibit && (
          <>
            <FactGrid facts={exhibit.facts} />
            {exhibit.action && (
              <button
                onClick={exhibit.action.run}
                className="mt-2 px-5 py-2.5 bg-gradient-to-r from-mk-blue to-blue-600 text-white rounded-xl text-sm font-bold hover:from-mk-blue/80 hover:to-blue-500 transition active:scale-95"
              >
                {exhibit.action.label}
              </button>
            )}
          </>
        )}
      </ExhibitDialog>
    </div>
  );
}
