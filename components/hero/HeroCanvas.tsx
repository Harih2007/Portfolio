"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

const ACID = new THREE.Color("#C6F135");
const LINK_DIST = 130;

export default function HeroCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (reduced) return; // static gradient + grid fallback stays underneath

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    // Sized and seeded by layout() below, once the host has real dimensions.
    let w = 0;
    let h = 0;
    let seeded = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 5;

    const COUNT = touch || window.innerWidth < 768 ? 55 : 120;
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 2);
    for (let i = 0; i < COUNT; i++) {
      velocities[i * 2] = (Math.random() - 0.5) * 0.25;
      velocities[i * 2 + 1] = (Math.random() - 0.5) * 0.25;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      pointsGeo,
      new THREE.PointsMaterial({ color: ACID, size: 2.5, transparent: true, opacity: 0.65 }),
    );
    scene.add(points);

    const maxLinks = COUNT * 8;
    const linePositions = new Float32Array(maxLinks * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(
      lineGeo,
      new THREE.LineBasicMaterial({ color: ACID, transparent: true, opacity: 0.1 }),
    );
    scene.add(lines);

    const mouse = { x: 10000, y: 10000 };
    const onMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      mouse.x = e.clientX - rect.left - w / 2;
      mouse.y = -(e.clientY - rect.top - h / 2);
    };
    const onLeave = () => {
      mouse.x = 10000;
      mouse.y = 10000;
    };
    if (!touch) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const tick = () => {
      if (!seeded || !visible || document.hidden) return;

      for (let i = 0; i < COUNT; i++) {
        let x = positions[i * 3];
        let y = positions[i * 3 + 1];

        // Gentle cursor repulsion.
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 150 * 150 && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = ((150 - dist) / 150) * 1.6;
          x += (dx / dist) * force;
          y += (dy / dist) * force;
        }

        x += velocities[i * 2];
        y += velocities[i * 2 + 1];
        if (x < -w / 2) x = w / 2;
        if (x > w / 2) x = -w / 2;
        if (y < -h / 2) y = h / 2;
        if (y > h / 2) y = -h / 2;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
      }

      let linkCount = 0;
      for (let i = 0; i < COUNT && linkCount < maxLinks; i++) {
        for (let j = i + 1; j < COUNT && linkCount < maxLinks; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          if (dx * dx + dy * dy < LINK_DIST * LINK_DIST) {
            linePositions[linkCount * 6] = positions[i * 3];
            linePositions[linkCount * 6 + 1] = positions[i * 3 + 1];
            linePositions[linkCount * 6 + 2] = 0;
            linePositions[linkCount * 6 + 3] = positions[j * 3];
            linePositions[linkCount * 6 + 4] = positions[j * 3 + 1];
            linePositions[linkCount * 6 + 5] = 0;
            linkCount++;
          }
        }
      }

      pointsGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.setDrawRange(0, linkCount * 2);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    // The field is laid out in pixels. Scatter the particles the first time
    // the host has a real size (it can measure 0×0 if the page loads in a
    // hidden tab), and stretch them with it afterwards so a resize or a phone
    // rotation never leaves them bunched in one part of the canvas.
    const layout = () => {
      const nextW = host.clientWidth;
      const nextH = host.clientHeight;
      if (nextW === 0 || nextH === 0) return;
      if (seeded && nextW === w && nextH === h) return;

      for (let i = 0; i < COUNT; i++) {
        if (seeded) {
          positions[i * 3] *= nextW / w;
          positions[i * 3 + 1] *= nextH / h;
        } else {
          positions[i * 3] = (Math.random() - 0.5) * nextW;
          positions[i * 3 + 1] = (Math.random() - 0.5) * nextH;
        }
      }
      w = nextW;
      h = nextH;
      seeded = true;

      renderer.setSize(w, h);
      camera.left = -w / 2;
      camera.right = w / 2;
      camera.top = h / 2;
      camera.bottom = -h / 2;
      camera.updateProjectionMatrix();
    };
    const resize = new ResizeObserver(layout);
    resize.observe(host);
    layout();

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      resize.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      pointsGeo.dispose();
      lineGeo.dispose();
      (points.material as THREE.Material).dispose();
      (lines.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden="true" className="absolute inset-0">
      {/* Static fallback: always present under the canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(198,241,53,0.05),transparent_70%)]" />
    </div>
  );
}
