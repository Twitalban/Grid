import { useEffect, useRef } from 'react';
import styles from './DotCanvas.module.css';

const SPACING   = 24;
const DOT_R     = 1.5;
const HALO_R    = 180;
const HALO_PEAK = 50;
const IDLE_DELAY = 300;

const DOT_BASE  = { r: 203, g: 213, b: 225, a: 0.55 };
const DOT_HALO  = { r:  99, g: 102, b: 241, a: 1.0  };
const DOT_INNER = { r: 165, g: 180, b: 252, a: 1.0  };

function lerp(a, b, t) { return a + (b - a) * t; }
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function DotCanvas() {
  const canvasRef    = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas    = canvasRef.current;
    const container = containerRef.current;
    const ctx       = canvas.getContext('2d');

    let dots         = [];
    let mouse        = { x: -9999, y: -9999 };
    let haloStrength = 0;
    let targetHalo   = 0;
    let idleTimer    = null;
    let raf;

    function buildDots() {
      dots = [];
      const cols = Math.ceil(canvas.width  / SPACING) + 1;
      const rows = Math.ceil(canvas.height / SPACING) + 1;
      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          dots.push({ x: c * SPACING, y: r * SPACING });
        }
      }
    }

    function resize() {
      const rect    = container.getBoundingClientRect();
      canvas.width  = rect.width;
      canvas.height = rect.height;
      buildDots();
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      haloStrength += (targetHalo - haloStrength) * 0.08;

      for (const dot of dots) {
        const dx   = dot.x - mouse.x;
        const dy   = dot.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const rawFalloff = Math.max(0, 1 - dist / HALO_R);
        const innerGlow  = smoothstep(HALO_PEAK, 0, dist);
        const influence  = rawFalloff * haloStrength;
        const colorMix   = Math.min(1, influence * 1.5);
        const innerMix   = innerGlow * haloStrength;

        const r = lerp(lerp(DOT_BASE.r, DOT_HALO.r, colorMix), DOT_INNER.r, innerMix);
        const g = lerp(lerp(DOT_BASE.g, DOT_HALO.g, colorMix), DOT_INNER.g, innerMix);
        const b = lerp(lerp(DOT_BASE.b, DOT_HALO.b, colorMix), DOT_INNER.b, innerMix);
        const a = lerp(DOT_BASE.a, 1, influence);

        const radius = DOT_R + influence * 1.2;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a.toFixed(3)})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x    = e.clientX - rect.left;
      mouse.y    = e.clientY - rect.top;
      targetHalo = 1;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { targetHalo = 0; }, IDLE_DELAY);
    }

    function onMouseLeave() {
      clearTimeout(idleTimer);
      targetHalo = 0;
    }

    resize();
    draw();

    window.addEventListener('resize', resize);
    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.wrapper}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
