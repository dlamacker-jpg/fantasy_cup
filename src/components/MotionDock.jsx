import { useMotion } from '../hooks/useMotion';

export default function MotionDock() {
  const { enabled, particles, reducedMotion, setEnabled, setParticles, rawEnabled } = useMotion();

  return (
    <nav className="mk-dock" aria-label="Motion controls">
      <button
        type="button"
        className={enabled ? 'mk-on' : ''}
        onClick={() => setEnabled(!rawEnabled)}
        disabled={reducedMotion}
        aria-pressed={!enabled}
      >
        {reducedMotion ? 'Reduced motion' : enabled ? 'Pause motion' : 'Play motion'}
      </button>
      <label>
        <input
          type="checkbox"
          checked={particles}
          onChange={(e) => setParticles(e.target.checked)}
          disabled={!enabled}
        />
        Particles
      </label>
    </nav>
  );
}
