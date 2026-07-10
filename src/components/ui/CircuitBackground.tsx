import { useEffect, useRef } from 'react';

// Paleta espelhada dos tokens do tailwind.config.js (canvas não lê classe CSS).
const DOT_BASE = 'rgba(34, 48, 65, 0.55)'; // ink-line
const PORT = { r: 73, g: 184, b: 176 }; // port
const SIGNAL = { r: 233, g: 138, b: 59 }; // signal

const GRID_GAP = 30;
const INFLUENCE_RADIUS = 170;
const MAX_DISPLACEMENT = 7;

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const interactive = finePointer && !reducedMotion;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let idle = true;
    // Fora da tela até o primeiro movimento — nada aceso no load.
    let targetX = -9999;
    let targetY = -9999;
    let mouseX = -9999;
    let mouseY = -9999;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / GRID_GAP) + 1;
      rows = Math.ceil(height / GRID_GAP) + 1;
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const lit: Array<{ col: number; row: number; t: number; x: number; y: number }> = [];

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const baseX = col * GRID_GAP;
          const baseY = row * GRID_GAP;
          const dx = baseX - mouseX;
          const dy = baseY - mouseY;
          const dist = Math.hypot(dx, dy);

          if (interactive && dist < INFLUENCE_RADIUS) {
            const t = 1 - dist / INFLUENCE_RADIUS;
            const push = t * t * MAX_DISPLACEMENT;
            const x = baseX + (dx / (dist || 1)) * push;
            const y = baseY + (dy / (dist || 1)) * push;
            const c = t > 0.72 ? SIGNAL : PORT;
            ctx.beginPath();
            ctx.arc(x, y, 1 + t * 1.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${0.25 + t * 0.75})`;
            ctx.fill();
            if (t > 0.45) lit.push({ col, row, t, x, y });
          } else {
            ctx.beginPath();
            ctx.arc(baseX, baseY, 1, 0, Math.PI * 2);
            ctx.fillStyle = DOT_BASE;
            ctx.fill();
          }
        }
      }

      // Traços de circuito: liga pontos acesos vizinhos (direita/baixo).
      for (const dot of lit) {
        for (const other of lit) {
          const isRight = other.col === dot.col + 1 && other.row === dot.row;
          const isBelow = other.col === dot.col && other.row === dot.row + 1;
          if (isRight || isBelow) {
            const strength = Math.min(dot.t, other.t);
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${PORT.r}, ${PORT.g}, ${PORT.b}, ${strength * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      const dx = targetX - mouseX;
      const dy = targetY - mouseY;
      mouseX += dx * 0.14;
      mouseY += dy * 0.14;
      draw();

      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        mouseX = targetX;
        mouseY = targetY;
        idle = true;
        frame = 0;
        draw();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (idle && !document.hidden) {
        idle = false;
        frame = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      wake();
    };

    const onPointerLeave = () => {
      targetX = -9999;
      targetY = -9999;
      wake();
    };

    const onVisibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        idle = true;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
      document.addEventListener('visibilitychange', onVisibility);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
