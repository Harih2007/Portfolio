"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const GAP = 30;
const REACH = 150;

/**
 * Dot grid that fills its section. Dots near the cursor brighten and swell.
 * The resting grid is drawn once; a frame is only painted while the cursor
 * is over the section and the section is on screen.
 */
export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;

    let dpr = 1;
    let w = 0;
    let h = 0;
    let base: HTMLCanvasElement | null = null;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let energy = 0;
    let wanted = 0;
    let placed = false;
    let settled = true;
    let inView = false;

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (base) ctx.drawImage(base, 0, 0);
      if (energy < 0.01) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#C6F135";
      const c0 = Math.max(0, Math.floor((pos.x - REACH) / GAP));
      const c1 = Math.min(Math.ceil(w / GAP), Math.ceil((pos.x + REACH) / GAP));
      const r0 = Math.max(0, Math.floor((pos.y - REACH) / GAP));
      const r1 = Math.min(Math.ceil(h / GAP), Math.ceil((pos.y + REACH) / GAP));
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const x = col * GAP + GAP / 2;
          const y = row * GAP + GAP / 2;
          const d = Math.hypot(x - pos.x, y - pos.y);
          if (d >= REACH) continue;
          const k = (1 - d / REACH) ** 2 * energy;
          ctx.globalAlpha = Math.min(1, k * 0.9);
          ctx.beginPath();
          ctx.arc(x, y, 1 + k * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      base = document.createElement("canvas");
      base.width = canvas.width;
      base.height = canvas.height;
      const b = base.getContext("2d");
      if (b) {
        b.scale(dpr, dpr);
        b.fillStyle = "rgba(242,242,240,0.1)";
        for (let y = GAP / 2; y < h; y += GAP) {
          for (let x = GAP / 2; x < w; x += GAP) b.fillRect(x - 1, y - 1, 2, 2);
        }
      }
      draw();
    };

    const resize = new ResizeObserver(build);
    resize.observe(host);
    build();

    if (reduced || touch) {
      return () => resize.disconnect();
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      if (!placed) {
        pos.x = target.x;
        pos.y = target.y;
        placed = true;
      }
      wanted = 1;
    };
    const onLeave = () => {
      wanted = 0;
    };

    const tick = () => {
      if (!inView) return;
      if (wanted === 0 && energy < 0.01) {
        if (!settled) {
          energy = 0;
          placed = false;
          draw();
          settled = true;
        }
        return;
      }
      settled = false;
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      energy += (wanted - energy) * 0.08;
      draw();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(host);

    host.addEventListener("mousemove", onMove, { passive: true });
    host.addEventListener("mouseleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      resize.disconnect();
      io.disconnect();
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="dot-grid pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
