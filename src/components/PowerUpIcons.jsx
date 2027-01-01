// Power-Up Icons — illustrated WebP assets (+ Fire Flower inline SVG fallback)
// Each icon is a React component that accepts size and className props

// ─── Helper: WebP image icon ───
function PowerUpImg({ src, alt, size = 32, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`inline-block ${className}`}
      loading="lazy"
      draggable={false}
    />
  );
}

// ─── WebP-backed icons (from mariokart-powerups asset pack) ───

export function MushroomIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/mushroom.webp" alt="Mushroom" size={size} className={className} />;
}

export function GreenShellIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/green-shell.webp" alt="Green Shell" size={size} className={className} />;
}

export function TripleGreenShellIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/triple-green-shell.webp" alt="Triple Green Shell" size={size} className={className} />;
}

export function RedShellIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/red-shell.webp" alt="Red Shell" size={size} className={className} />;
}

export function TripleRedShellIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/triple-red-shell.webp" alt="Triple Red Shell" size={size} className={className} />;
}

export function BulletBillIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/bullet-bill.webp" alt="Bullet Bill" size={size} className={className} />;
}

export function GhostIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/ghost.webp" alt="Ghost" size={size} className={className} />;
}

export function StarIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/star.webp" alt="Star" size={size} className={className} />;
}

export function LightningIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/lightning.webp" alt="Lightning" size={size} className={className} />;
}

export function BlueShellIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/blue-spiked-shell.webp" alt="Blue Spiked Shell" size={size} className={className} />;
}

export function MagicWandIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/kimeks-magic.webp" alt="Kimek's Magic" size={size} className={className} />;
}

// ─── Remaining WebP icons (added separately) ───

export function SuperHornIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/super-horn.webp" alt="Super Horn" size={size} className={className} />;
}

export function WarpPipeIcon({ size = 32, className = '' }) {
  return <PowerUpImg src="/powerups/warp-pipe.webp" alt="Warp Pipe" size={size} className={className} />;
}

// Fire Flower — inline SVG fallback (no illustration yet)
export function FireFlowerIcon({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="24" r="14" fill="#FF6600"/>
      <circle cx="32" cy="24" r="8" fill="#FFD700"/>
      <circle cx="32" cy="24" r="4" fill="#FFF"/>
      <circle cx="24" cy="16" r="5" fill="#FF4400"/>
      <circle cx="40" cy="16" r="5" fill="#FF4400"/>
      <circle cx="24" cy="32" r="5" fill="#FF4400"/>
      <circle cx="40" cy="32" r="5" fill="#FF4400"/>
      <rect x="30" y="38" width="4" height="18" rx="2" fill="#43B047"/>
      <ellipse cx="26" cy="48" rx="6" ry="3" fill="#43B047"/>
    </svg>
  );
}

// ─── Name → Component mapping (used by PowerUps, MyPowerUps, AdminPowerUps) ───
export const POWER_UP_ICON_MAP = {
  'Mushroom': MushroomIcon,
  'Green Shell': GreenShellIcon,
  'Triple Green Shell': TripleGreenShellIcon,
  'Red Shell': RedShellIcon,
  'Triple Red Shell': TripleRedShellIcon,
  'Bullet Bill': BulletBillIcon,
  'Ghost': GhostIcon,
  'Star': StarIcon,
  'Lightning': LightningIcon,
  'Super Horn': SuperHornIcon,
  "Kimek's Magic": MagicWandIcon,
  'Blue Spiked Shell': BlueShellIcon,
  'Warp Pipe': WarpPipeIcon,
  'Fire Flower': FireFlowerIcon,
};
