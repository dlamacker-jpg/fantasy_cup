import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSound } from '../hooks/useSoundEffects';
import { useAuth } from '../hooks/useAuth';

// ─── Menu structure ───
// Admin item is gated by role — see useNavGroups()
// Nav icon helper — renders a small image icon or falls back to emoji
function NavIcon({ src, emoji, size = 20, className = '' }) {
  if (src) {
    return <img src={src} alt="" className={`inline-block ${className}`} style={{ width: size, height: size }} loading="lazy" />;
  }
  return <span className={`text-base ${className}`}>{emoji}</span>;
}

const BASE_NAV_GROUPS = [
  {
    label: 'Race',
    icon: '/icons/nav/race.png',
    items: [
      { to: '/', label: 'Leaderboard', icon: '/icons/leaderboard.svg' },
      { to: '/rankings', label: 'Rankings', icon: '/icons/rankings.svg' },
      { to: '/recap', label: 'Recap', icon: '/icons/recap.svg' },
      { to: '/newsletter', label: 'Newsletter', icon: '/icons/newsletter.svg' },
      { to: '/sacko', label: 'Sacko', icon: '/icons/sacko.svg' },
      { to: '/mvp', label: 'MVP', icon: '/icons/mvp.svg' },
      { to: '/bonus', label: 'Bonus', icon: '/icons/bonus.svg' },
    ],
  },
  {
    label: 'Cups',
    icon: '/icons/nav/cups.png',
    items: [
      { to: '/cup/mushroom', label: 'Mushroom', icon: '/icons/mushroom-cup.svg' },
      { to: '/cup/flower', label: 'Flower', icon: '/icons/flower-cup.svg' },
      { to: '/cup/star', label: 'Star', icon: '/icons/star-cup.svg' },
    ],
  },
  {
    label: 'Stats',
    icon: '/icons/nav/stats.png',
    items: [
      { to: '/standings', label: 'Advanced Stats', icon: '/icons/advanced-stats.svg' },
      { to: '/trophies', label: 'Hall of Champions', icon: '/icons/trophies.svg' },
      { to: '/performers', label: 'Top Performers', icon: '/icons/top-performers.svg' },
      { to: '/ownership', label: 'Ownership Exposure', icon: '/icons/my-rosters.svg' },
      { to: '/matchups', label: 'Matchup Center', emoji: '🏟️' },
      { to: '/algo-rankings', label: 'Power Rankings+', emoji: '⚡' },
      { to: '/race-chart', label: 'Season Race', emoji: '🏎️' },
      { to: '/rivalries', label: 'Rivalry Index', emoji: '⚔️' },
      { to: '/playoffs', label: 'Playoff Predictor', emoji: '🔮' },
    ],
  },
  {
    label: 'Racers',
    icon: '/icons/nav/racers.png',
    items: [
      { to: '/members', label: 'Active Racers', icon: '/icons/active-racers.svg' },
      { to: '/departed', label: 'Departed', icon: '/icons/departed.svg' },
    ],
  },
  {
    label: 'League Intel',
    icon: '/icons/nav/league-intel.png',
    items: [
      { to: '/schedule', label: 'Schedule', icon: '/icons/schedule.svg' },
      { to: '/rosters', label: 'Rosters', icon: '/icons/rosters.svg' },
      { to: '/powerups', label: 'Power-Ups', icon: '/icons/power-ups.svg' },
      { to: '/draft', label: 'Draft', icon: '/icons/draft.svg' },
      { to: '/bylaws', label: 'Bylaws', icon: '/icons/bylaws.svg' },
      // Admin entry injected dynamically for admins only
    ],
  },
  {
    label: 'Getting Started',
    icon: '/icons/nav/getting-started.png',
    items: [
      { to: '/welcome', label: 'Getting Started', icon: '/icons/getting-started.svg' },
    ],
  },
];

// Hook that returns nav groups with Admin conditionally included
function useNavGroups() {
  const { isAdmin } = useAuth();
  return useMemo(() => {
    if (!isAdmin) return BASE_NAV_GROUPS;
    // Clone the League Intel group and append Admin
    return BASE_NAV_GROUPS.map(group => {
      if (group.label !== 'League Intel') return group;
      return {
        ...group,
        items: [...group.items, { to: '/week-summary', label: 'Week Summary', icon: '/icons/week-summary.svg' }, { to: '/commish-guide', label: 'Commish Guide', icon: '/icons/commish-guide.svg' }, { to: '/admin', label: 'Admin', icon: '/icons/admin.svg' }],
      };
    });
  }, [isAdmin]);
}

// ─── Desktop: dropdown menus on hover ───
function DesktopDropdown({ group }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef(null);
  const { play } = useSound();
  const location = useLocation();

  const isGroupActive = group.items.some(item => {
    if (item.to === '/') return location.pathname === '/';
    return location.pathname.startsWith(item.to);
  });

  const handleEnter = () => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  // Single-item groups link directly
  if (group.items.length === 1) {
    const item = group.items[0];
    return (
      <NavLink
        to={item.to}
        onClick={() => play('click')}
        className={({ isActive }) =>
          `px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            isActive
              ? 'bg-mk-blue text-white shadow-lg shadow-mk-blue/30'
              : 'text-gray-300 hover:text-white hover:bg-white/10'
          }`
        }
      >
        <NavIcon src={group.icon || item.icon} emoji={item.emoji} size={20} />
        {item.label}
      </NavLink>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
          isGroupActive
            ? 'bg-mk-blue text-white shadow-lg shadow-mk-blue/30'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        }`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <NavIcon src={group.icon} emoji={group.emoji} size={20} />
        {group.label}
        <svg
          className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 py-1.5 bg-mk-dark border border-white/15 rounded-xl shadow-2xl shadow-black/50 min-w-[180px] z-50 animate-fade-in">
          {group.items.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => { play('click'); setOpen(false); }}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'text-white bg-mk-blue/20 border-l-2 border-mk-blue'
                    : 'text-gray-300 hover:text-white hover:bg-white/10 border-l-2 border-transparent'
                }`
              }
            >
              <NavIcon src={item.icon} emoji={item.emoji} size={18} />
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export function DesktopNav() {
  const navGroups = useNavGroups();
  return (
    <nav className="hidden lg:flex items-center gap-1">
      {navGroups.map(group => (
        <DesktopDropdown key={group.label} group={group} />
      ))}
    </nav>
  );
}

// ─── Mobile: full-screen slide-out with collapsible sections ───
export function MobileMenu({ open, onClose }) {
  const [expandedGroup, setExpandedGroup] = useState(null);
  const { play } = useSound();
  const location = useLocation();
  const navGroups = useNavGroups();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  const toggleGroup = useCallback((label) => {
    setExpandedGroup(prev => prev === label ? null : label);
    play('tab');
  }, [play]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Slide-in panel */}
      <div className="fixed top-0 right-0 bottom-0 w-72 z-50 lg:hidden bg-mk-dark border-l border-white/10 shadow-2xl shadow-black/50 overflow-y-auto animate-slide-in-right">
        {/* Close button */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <span className="font-display text-xs text-mk-blue tracking-widest">NAVIGATION</span>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition rounded-lg hover:bg-white/10"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Menu groups */}
        <div className="py-2">
          {navGroups.map(group => {
            const isExpanded = expandedGroup === group.label;
            const isGroupActive = group.items.some(item => {
              if (item.to === '/') return location.pathname === '/';
              return location.pathname.startsWith(item.to);
            });

            // Single-item groups: direct link
            if (group.items.length === 1) {
              const item = group.items[0];
              return (
                <NavLink
                  key={group.label}
                  to={item.to}
                  onClick={() => { play('click'); onClose(); }}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-5 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-white bg-mk-blue/15 border-l-3 border-mk-blue'
                        : 'text-gray-300 hover:text-white hover:bg-white/5 border-l-3 border-transparent'
                    }`
                  }
                >
                  <NavIcon src={group.icon || item.icon} emoji={item.emoji} size={22} />
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div key={group.label}>
                {/* Group header */}
                <button
                  onClick={() => toggleGroup(group.label)}
                  className={`w-full flex items-center justify-between px-5 py-3 text-sm font-semibold transition-all ${
                    isGroupActive
                      ? 'text-white bg-mk-blue/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <NavIcon src={group.icon} emoji={group.emoji} size={22} />
                    {group.label}
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Submenu items */}
                {isExpanded && (
                  <div className="bg-black/20">
                    {group.items.map(item => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => { play('click'); onClose(); }}
                        className={({ isActive }) =>
                          `flex items-center gap-3 pl-12 pr-5 py-2.5 text-sm font-medium transition-all ${
                            isActive
                              ? 'text-white bg-mk-blue/20 border-l-2 border-mk-blue'
                              : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                          }`
                        }
                      >
                        <NavIcon src={item.icon} emoji={item.emoji} size={18} />
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
