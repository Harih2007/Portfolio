"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export type HobbyTheme = "webdev" | "chess" | "badminton" | "video" | "blend";

// ─── Glyphs ──────────────────────────────────────────────────
// Each draws a thin outline centred on the origin, inside roughly ±16 units.
// The particle applies translate / rotate / scale; the glyph only strokes.

type DrawFn = (ctx: CanvasRenderingContext2D) => void;

const webdev: DrawFn[] = [
  (c) => {
    // </>
    c.moveTo(-8, -9);
    c.lineTo(-16, 0);
    c.lineTo(-8, 9);
    c.moveTo(8, -9);
    c.lineTo(16, 0);
    c.lineTo(8, 9);
    c.moveTo(-2.5, 11);
    c.lineTo(2.5, -11);
  },
  (c) => {
    // curly brace
    c.moveTo(5, -15);
    c.quadraticCurveTo(0, -15, 0, -9);
    c.lineTo(0, -4);
    c.quadraticCurveTo(0, -1, -5, 0);
    c.quadraticCurveTo(0, 1, 0, 4);
    c.lineTo(0, 9);
    c.quadraticCurveTo(0, 15, 5, 15);
  },
  (c) => {
    // cursor arrow
    c.moveTo(-5, -9);
    c.lineTo(-5, 8);
    c.lineTo(-0.8, 4);
    c.lineTo(2, 10);
    c.lineTo(4.6, 8.7);
    c.lineTo(1.8, 3);
    c.lineTo(7, 2.4);
    c.closePath();
  },
  (c) => {
    // browser window
    c.roundRect(-16, -11, 32, 22, 3);
    c.moveTo(-16, -5);
    c.lineTo(16, -5);
    c.moveTo(-13, -8);
    c.arc(-12.2, -8, 0.8, 0, Math.PI * 2);
    c.moveTo(-9.6, -8);
    c.arc(-8.8, -8, 0.8, 0, Math.PI * 2);
  },
];

const chess: DrawFn[] = [
  (c) => {
    // pawn
    c.arc(0, -8, 4.2, 0, Math.PI * 2);
    c.moveTo(-3, -4.5);
    c.lineTo(-5.5, 8);
    c.moveTo(3, -4.5);
    c.lineTo(5.5, 8);
    c.moveTo(-8, 10);
    c.lineTo(8, 10);
  },
  (c) => {
    // rook
    c.moveTo(-4, 8);
    c.lineTo(-3, -7);
    c.lineTo(-6, -7);
    c.lineTo(-6, -12);
    c.lineTo(-2.5, -12);
    c.lineTo(-2.5, -9.5);
    c.lineTo(2.5, -9.5);
    c.lineTo(2.5, -12);
    c.lineTo(6, -12);
    c.lineTo(6, -7);
    c.lineTo(3, -7);
    c.lineTo(4, 8);
    c.closePath();
    c.moveTo(-7, 10);
    c.lineTo(7, 10);
  },
  (c) => {
    // knight
    c.moveTo(-5, 9);
    c.lineTo(-3.5, 0);
    c.bezierCurveTo(-9, -2, -7, -9, -1, -12);
    c.lineTo(0.5, -15);
    c.lineTo(3.5, -10.5);
    c.lineTo(8.5, -7.5);
    c.lineTo(7.5, -4.5);
    c.lineTo(2.5, -6);
    c.bezierCurveTo(5, -1, 6, 3, 5.5, 9);
    c.closePath();
    c.moveTo(-7, 11);
    c.lineTo(8, 11);
  },
  (c) => {
    // bishop
    c.arc(0, -13, 1.6, 0, Math.PI * 2);
    c.moveTo(-4, 6);
    c.bezierCurveTo(-6.5, -2, -2.5, -8.5, 0, -10.5);
    c.bezierCurveTo(2.5, -8.5, 6.5, -2, 4, 6);
    c.closePath();
    c.moveTo(-1.5, -7.5);
    c.lineTo(2, -3.5);
    c.moveTo(-6, 9);
    c.lineTo(6, 9);
  },
  (c) => {
    // queen
    c.moveTo(-7.5, -5);
    c.lineTo(-5.5, -12);
    c.lineTo(-2.3, -6.5);
    c.lineTo(0, -13.5);
    c.lineTo(2.3, -6.5);
    c.lineTo(5.5, -12);
    c.lineTo(7.5, -5);
    c.lineTo(4.5, 8);
    c.lineTo(-4.5, 8);
    c.closePath();
    c.moveTo(-6.5, 10.5);
    c.lineTo(6.5, 10.5);
  },
];

const badminton: DrawFn[] = [
  (c) => {
    // racket
    c.ellipse(0, -6, 7, 9.5, 0, 0, Math.PI * 2);
    c.moveTo(-3.5, -13);
    c.lineTo(-3.5, 1.5);
    c.moveTo(0, -15.5);
    c.lineTo(0, 3.5);
    c.moveTo(3.5, -13);
    c.lineTo(3.5, 1.5);
    c.moveTo(-6.7, -8.5);
    c.lineTo(6.7, -8.5);
    c.moveTo(-7, -4);
    c.lineTo(7, -4);
    c.moveTo(0, 3.5);
    c.lineTo(0, 15);
  },
  (c) => {
    // shuttlecock
    c.arc(0, 9, 3.6, 0.15, Math.PI - 0.15);
    c.moveTo(-3.2, 7.5);
    c.lineTo(-8, -9);
    c.moveTo(3.2, 7.5);
    c.lineTo(8, -9);
    c.moveTo(-1.2, 8.8);
    c.lineTo(-2.8, -9.5);
    c.moveTo(1.2, 8.8);
    c.lineTo(2.8, -9.5);
    c.moveTo(-8, -9);
    c.quadraticCurveTo(0, -13, 8, -9);
  },
];

const video: DrawFn[] = [
  (c) => {
    // play button
    c.arc(0, 0, 12, 0, Math.PI * 2);
    c.moveTo(-3.5, -5.5);
    c.lineTo(6.5, 0);
    c.lineTo(-3.5, 5.5);
    c.closePath();
  },
  (c) => {
    // film frame
    c.rect(-15, -10, 30, 20);
    for (let x = -12; x <= 10; x += 5.5) {
      c.rect(x, -8.4, 2.4, 2.4);
      c.rect(x, 6, 2.4, 2.4);
    }
  },
  (c) => {
    // clapboard
    c.rect(-14, -1, 28, 12);
    c.moveTo(-14, -1);
    c.lineTo(-12.6, -9);
    c.lineTo(15.4, -6);
    c.lineTo(14, -1);
    c.moveTo(-8, -8.5);
    c.lineTo(-10, -1.3);
    c.moveTo(-1, -7.8);
    c.lineTo(-3, -1.1);
    c.moveTo(6, -7);
    c.lineTo(4, -1);
  },
  (c) => {
    // timeline scrubber
    c.moveTo(-16, 5);
    c.lineTo(16, 5);
    for (const x of [-12, -6, 6, 12]) {
      c.moveTo(x, 5);
      c.lineTo(x, 1.5);
    }
    c.moveTo(0, 5);
    c.lineTo(0, -6);
    c.moveTo(-3, -10);
    c.lineTo(3, -10);
    c.lineTo(0, -6);
    c.closePath();
  },
];

const SETS: Record<HobbyTheme, DrawFn[]> = {
  webdev,
  chess,
  badminton,
  video,
  blend: [webdev[0], webdev[2], chess[2], chess[0], badminton[1], badminton[0], video[0], video[3]],
};

// ─── Particle field ──────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  depth: number; // 0 far … 1 near: scale, opacity, drift and parallax
  size: number;
  glyph: number;
}

const REACH = 170;

/**
 * Hobby-themed outline particles behind a section. Thin acid strokes that
 * drift, rotate, parallax by depth and lean away from / brighten near the
 * cursor. Paused off-screen; a single static frame under reduced motion.
 */
export default function HobbyParticles({ theme }: { theme: HobbyTheme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const glyphs = SETS[theme];

    let dpr = 1;
    let w = 0;
    let h = 0;
    let parts: Particle[] = [];
    const mouse = { x: -10000, y: -10000 };
    let inView = false;

    const seed = () => {
      const count = Math.round(
        Math.min(26, Math.max(10, (w * h) / 52000)) * (touch ? 0.6 : 1),
      );
      parts = Array.from({ length: count }, (_, i) => {
        const depth = 0.25 + ((i * 0.618) % 1) * 0.75; // spread evenly across depths
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22 * depth,
          vy: (Math.random() - 0.5) * 0.14 * depth,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.004,
          depth,
          size: 0.8 + Math.random() * 0.9,
          glyph: i % glyphs.length,
        };
      });
    };

    const draw = (parallax: number, interactive: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      for (const p of parts) {
        // Deeper particles track the page more loosely → depth parallax.
        const band = h + 120;
        const yy = ((((p.y + parallax * (1 - p.depth) * 0.35) % band) + band) % band) - 60;
        const xx = ((p.x % (w + 120)) + w + 120) % (w + 120) - 60;

        let ox = 0;
        let oy = 0;
        let glow = 0;
        if (interactive) {
          const dx = xx - mouse.x;
          const dy = yy - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < REACH && d > 0.01) {
            const k = 1 - d / REACH;
            ox = (dx / d) * k * 26 * p.depth;
            oy = (dy / d) * k * 26 * p.depth;
            glow = k;
          }
        }

        const scale = (0.55 + p.depth * 0.95) * p.size;
        ctx.save();
        ctx.translate(xx + ox, yy + oy);
        ctx.rotate(p.rot);
        ctx.scale(scale, scale);
        ctx.strokeStyle = "#C6F135";
        ctx.globalAlpha = Math.min(0.55, (0.055 + p.depth * 0.085) * (1 + glow * 3.2));
        ctx.lineWidth = 1.15 / scale;
        ctx.beginPath();
        glyphs[p.glyph](ctx);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const staticFrame = () => draw(0, false);

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (w === 0 || h === 0) return;
      if (parts.length === 0) seed();
      staticFrame();
    };

    const resize = new ResizeObserver(build);
    resize.observe(host);
    build();

    if (reduced) {
      return () => resize.disconnect();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { rootMargin: "60px" },
    );
    io.observe(host);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    if (!touch) window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      if (!inView || document.hidden || parts.length === 0) return;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
      }
      draw(-host.getBoundingClientRect().top, !touch);
    };
    gsap.ticker.add(tick);

    return () => {
      resize.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      gsap.ticker.remove(tick);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hobby-field pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
