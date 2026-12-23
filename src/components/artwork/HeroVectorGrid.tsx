"use client";

import { useEffect, useRef } from "react";
import { useInViewPause } from "@/hooks/useInViewPause";

interface NodePoint {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function HeroVectorGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inView = useInViewPause(containerRef, "80px");
  const inViewRef = useRef(inView);

  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const staticOnly = prefersReducedMotion || isCoarsePointer;

    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const colors = { ink: "#eae7e1", accent: "#74b49b" };

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      colors.ink = styles.getPropertyValue("--ink").trim() || "#eae7e1";
      colors.accent = styles.getPropertyValue("--accent").trim() || "#74b49b";
    };

    const buildGrid = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 34 : 38;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * spacing;
          const oy = offsetY + r * spacing;
          nodes.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const isMobile = width < 640;
      const dotSize = isMobile ? 2 : 1.5;
      const half = dotSize / 2;

      ctx.fillStyle = colors.ink;
      ctx.globalAlpha = isMobile ? 0.32 : 0.2;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillRect(n.ox - half, n.oy - half, dotSize, dotSize);
      }
      ctx.globalAlpha = 1;
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!inViewRef.current) return;

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 640;
      const dotSize = isMobile ? 2 : 1.5;
      const half = dotSize / 2;
      const idleAlpha = isMobile ? 0.32 : 0.16;

      const radius = 155;
      const radiusSq = radius * radius;
      const stiffness = 0.085;
      const damping = 0.8;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetX = n.ox;
        let targetY = n.oy;
        let influence = 0;

        if (pointer.active) {
          const dx = n.ox - pointer.x;
          const dy = n.oy - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            influence = 1 - dist / radius;
            const push = influence * influence * 15;
            targetX = n.ox + (dx / dist) * push;
            targetY = n.oy + (dy / dist) * push;
          }
        }

        n.vx = (n.vx + (targetX - n.x) * stiffness) * damping;
        n.vy = (n.vy + (targetY - n.y) * stiffness) * damping;
        n.x += n.vx;
        n.y += n.vy;

        if (influence > 0.04) {
          ctx.beginPath();
          ctx.moveTo(n.ox, n.oy);
          ctx.lineTo(n.x, n.y);
          ctx.strokeStyle = colors.accent;
          ctx.globalAlpha = influence * 0.55;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = colors.accent;
          ctx.globalAlpha = 0.25 + influence * 0.65;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.15 + influence * 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = colors.ink;
          ctx.globalAlpha = idleAlpha;
          ctx.fillRect(n.x - half, n.y - half, dotSize, dotSize);
        }
      }

      ctx.globalAlpha = 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    readThemeColors();
    buildGrid();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      if (staticOnly) drawStatic();
    });
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      readThemeColors();
      if (staticOnly) drawStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (staticOnly) {
      drawStatic();
    } else {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave);
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 88% 76% at 50% 42%, transparent 48%, var(--bg) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg))",
        }}
      />
    </div>
  );
}