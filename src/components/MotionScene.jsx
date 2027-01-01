import { useRef, useEffect, useCallback } from 'react';
import { useMotion } from '../hooks/useMotion';

/**
 * Reusable scene wrapper that adds:
 *  - pointer-responsive radial light overlay
 *  - canvas particle system (floating dust motes)
 *
 * Props:
 *  - children: scene content (rendered above the overlay)
 *  - className: additional classes for the container
 *  - style: additional styles for the container
 *  - moteCount: number of particles (default: auto based on width)
 *  - moteColor: CSS color for motes (default: 'rgba(174,218,255,')
 *  - noParticles: skip particle canvas entirely
 *  - parallax: { background, transform } — optional parallax background config
 */
export default function MotionScene({
  children,
  className = '',
  style = {},
  moteCount,
  moteColor = 'rgba(174,218,255,',
  noParticles = false,
  ...rest
}) {
  const sceneRef = useRef(null);
  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const { enabled, particles } = useMotion();
  const moveFrame = useRef(0);

  // Pointer-responsive light
  const handlePointerMove = useCallback((e) => {
    if (!enabled || e.pointerType === 'touch') return;
    if (moveFrame.current) return;
    moveFrame.current = requestAnimationFrame(() => {
      moveFrame.current = 0;
      const overlay = overlayRef.current;
      const scene = sceneRef.current;
      if (!overlay || !scene) return;
      const b = scene.getBoundingClientRect();
      overlay.style.setProperty('--mk-x', ((e.clientX - b.left) / b.width * 100) + '%');
      overlay.style.setProperty('--mk-y', ((e.clientY - b.top) / b.height * 100) + '%');
    });
  }, [enabled]);

  const handlePointerLeave = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.style.setProperty('--mk-x', '50%');
    overlay.style.setProperty('--mk-y', '35%');
  }, []);

  // Canvas particle system
  useEffect(() => {
    if (noParticles) return;
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    if (!canvas || !scene) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = moteCount ?? (window.innerWidth < 600 ? 12 : 22);
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random(),
      speed: 0.006 + Math.random() * 0.008,
      phase: i,
    }));

    let frame = 0;
    let last = 0;
    let visible = false;

    function resize() {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(scene.clientWidth * d);
      canvas.height = Math.round(scene.clientHeight * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(scene);
    resize();

    function tick(t) {
      frame = 0;
      if (!enabled || !particles || !visible || document.hidden || !scene.isConnected) return;
      const w = scene.clientWidth, h = scene.clientHeight;
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      ctx.clearRect(0, 0, w, h);
      motes.forEach((m) => {
        m.y -= dt * m.speed;
        if (m.y < 0) m.y = 1;
        ctx.fillStyle = moteColor + (0.3 + 0.15 * Math.sin(t / 2300 + m.phase)) + ')';
        ctx.beginPath();
        ctx.arc(m.x * w + Math.sin(t / 3600 + m.phase) * 6, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(tick);
    }

    function refresh() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      ctx.clearRect(0, 0, scene.clientWidth, scene.clientHeight);
      if (!scene.isConnected) return;
      if (enabled && particles && visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }

    // Visibility observer
    let visObs;
    if ('IntersectionObserver' in window) {
      visObs = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        refresh();
      });
      visObs.observe(scene);
    } else {
      visible = true;
      refresh();
    }

    const handleVis = () => refresh();
    document.addEventListener('visibilitychange', handleVis);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      visObs?.disconnect();
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, [enabled, particles, noParticles, moteCount, moteColor]);

  return (
    <div
      ref={sceneRef}
      className={`mk-gallery-scene mk-has-light ${className}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {/* Light + particle overlay */}
      <div ref={overlayRef} className="mk-scene-overlay" aria-hidden="true">
        {!noParticles && (
          <canvas
            ref={canvasRef}
            style={{ display: 'block', width: '100%', height: '100%' }}
          />
        )}
      </div>
      {/* Scene content rendered above the overlay */}
      {children}
    </div>
  );
}
