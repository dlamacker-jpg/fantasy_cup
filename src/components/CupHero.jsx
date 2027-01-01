/**
 * CupHero — full-width hero banner for cup detail pages.
 * Shows the FULL artwork at its natural aspect ratio (no cropping)
 * with overlay text and controls positioned on top of the image.
 *
 * Props:
 *   name       – "Mushroom Cup", "Flower Cup", "Star Cup"
 *   image      – path to the WebP hero, e.g. "/cup-art/mushroom-cup.webp"
 *   type       – format label, e.g. "Standard"
 *   color      – cup accent color hex, e.g. "#E52521"
 *   leagueId   – Sleeper league id (for the external link)
 *   playoffWeekStart – first playoff week number
 */
export default function CupHero({ name, image, type, color, leagueId, playoffWeekStart }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden mb-6 md:mb-8">
      {/* Full artwork — natural aspect ratio, no cropping */}
      <img
        src={image}
        alt=""
        className="w-full block"
        loading="eager"
        draggable={false}
      />

      {/* Gradient overlay — heavier at the bottom for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content pinned to bottom-left and bottom-right */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 sm:px-6 sm:pb-4 md:px-8 md:pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3">
        {/* Title block */}
        <div>
          <h2
            className="font-display text-2xl sm:text-3xl md:text-4xl text-white drop-shadow-lg"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}
          >
            {name.toUpperCase()}
          </h2>
          <p className="text-gray-200 text-xs sm:text-sm font-body mt-0.5 drop-shadow">
            <span
              className="inline-block px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold mr-2"
              style={{ backgroundColor: `${color}44`, color, textShadow: 'none' }}
            >
              {type}
            </span>
            12 Teams • Playoffs Week {playoffWeekStart}+
          </p>
        </div>

        {/* Sleeper link */}
        <a
          href={`https://sleeper.com/leagues/${leagueId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-4 py-1.5 text-xs bg-black/40 backdrop-blur-sm text-white border border-white/25 rounded-full hover:bg-black/60 transition-all font-semibold shrink-0 self-start sm:self-auto"
        >
          View on Sleeper
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
}
