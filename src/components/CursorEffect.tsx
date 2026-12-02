"use client";

import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  violet: boolean;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  life: number;
  maxLife: number;
}

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], select, label, summary";
const TEXT_FIELD_SELECTOR =
  "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true'], [contenteditable='']";

function hasDirectText(element: Element): boolean {
  return Array.from(element.childNodes).some(
    (node) => node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim()
  );
}

/**
 * Cursor magic: a soft sky-to-violet glow follows the pointer, with a
 * spark trail, a ring that grows over interactive elements, and a ripple
 * on click. While active, the ordinary arrow stays hidden; the text
 * I-beam returns only when the pointer is over actual text or a text field.
 */
export default function CursorEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    root.classList.add("cursor-effect-active");

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let seen = false;
    let hoveringInteractive = false;
    let ringScale = 1;
    let lastSpawn = { x: -100, y: -100 };

    const sparks: Spark[] = [];
    const ripples: Ripple[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        pos.x = e.clientX;
        pos.y = e.clientY;
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
        seen = true;
      }

      const dx = e.clientX - lastSpawn.x;
      const dy = e.clientY - lastSpawn.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 7) {
        const steps = Math.min(3, Math.floor(dist / 7));
        for (let i = 0; i < steps; i++) {
          if (sparks.length > 90) sparks.shift();
          sparks.push({
            x: lastSpawn.x + (dx * (i + 1)) / (steps + 1) + (Math.random() - 0.5) * 6,
            y: lastSpawn.y + (dy * (i + 1)) / (steps + 1) + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4 - 0.25,
            life: 0,
            maxLife: 34 + Math.random() * 22,
            size: 1 + Math.random() * 1.8,
            violet: Math.random() < 0.45,
          });
        }
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
      }

      const element = e.target instanceof Element ? e.target : null;
      const isTextField = !!element?.closest(TEXT_FIELD_SELECTOR);
      hoveringInteractive = !!element?.closest(INTERACTIVE_SELECTOR);
      const isText = isTextField || (!hoveringInteractive && !!element && hasDirectText(element));
      root.classList.toggle("cursor-over-text", isText);
    };

    const onDown = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, life: 0, maxLife: 26 });
    };

    const onLeave = () => {
      seen = false;
      target.x = -100;
      target.y = -100;
      root.classList.remove("cursor-over-text");
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (seen) {
        pos.x += (target.x - pos.x) * 0.2;
        pos.y += (target.y - pos.y) * 0.2;

        const haloR = 90;
        const halo = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, haloR);
        halo.addColorStop(0, "rgba(56, 189, 248, 0.14)");
        halo.addColorStop(0.55, "rgba(167, 139, 250, 0.07)");
        halo.addColorStop(1, "rgba(167, 139, 250, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        const targetScale = hoveringInteractive ? 1.9 : 1;
        ringScale += (targetScale - ringScale) * 0.18;
        ctx.strokeStyle = hoveringInteractive
          ? "rgba(167, 139, 250, 0.85)"
          : "rgba(56, 189, 248, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(target.x, target.y, 16 * ringScale, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(224, 242, 254, 0.9)";
        ctx.beginPath();
        ctx.arc(target.x, target.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        const t = 1 - s.life / s.maxLife;
        if (t <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = s.violet
          ? `rgba(167, 139, 250, ${0.8 * t})`
          : `rgba(56, 189, 248, ${0.8 * t})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * t + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.life++;
        r.r += 2.4;
        const t = 1 - r.life / r.maxLife;
        if (t <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.6 * t})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      root.classList.remove("cursor-effect-active", "cursor-over-text");
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
    />
  );
}
