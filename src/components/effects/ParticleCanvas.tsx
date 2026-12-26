"use client";

import React, { useEffect, useImperativeHandle, useRef, forwardRef } from "react";

export type ParticleBurstType =
  | "hearts"
  | "confetti"
  | "fireworks"
  | "stars"
  | "smoke";

export interface ParticleCanvasHandle {
  burst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  clear: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vr: number;
  gravity: number;
  shape: "heart" | "confetti" | "star" | "circle";
}

const PASTEL_PALETTE = [
  "#FF7EB3",
  "#FFC1D9",
  "#E8D7FF",
  "#F5B95D",
  "#FF9EC7",
  "#C9A7FF",
  "#FFF4D6",
  "#FF5E9C",
];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(
    x,
    y,
    x - size / 2,
    y,
    x - size / 2,
    y + topCurveHeight
  );
  ctx.bezierCurveTo(
    x - size / 2,
    y + (size + topCurveHeight) / 2,
    x,
    y + (size + topCurveHeight) / 1.15,
    x,
    y + size
  );
  ctx.bezierCurveTo(
    x,
    y + (size + topCurveHeight) / 1.15,
    x + size / 2,
    y + (size + topCurveHeight) / 2,
    x + size / 2,
    y + topCurveHeight
  );
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(x, y - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(
      x + Math.cos(rot) * outerRadius,
      y + Math.sin(rot) * outerRadius
    );
    rot += step;
    ctx.lineTo(
      x + Math.cos(rot) * innerRadius,
      y + Math.sin(rot) * innerRadius
    );
    rot += step;
  }
  ctx.lineTo(x, y - outerRadius);
  ctx.closePath();
  ctx.fill();
}

export const ParticleCanvas = forwardRef<ParticleCanvasHandle>(
  function ParticleCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rafRef = useRef<number | null>(null);
    const reducedMotionRef = useRef(false);

    useEffect(() => {
      if (typeof window === "undefined") return;
      reducedMotionRef.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener("resize", resize);

      const render = () => {
        const list = particlesRef.current;
        if (list.length === 0) {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          rafRef.current = null;
          return;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life += 1;
          if (p.life >= p.maxLife) {
            list.splice(i, 1);
            continue;
          }

          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.99;
          p.rotation += p.vr;

          const progress = p.life / p.maxLife;
          p.alpha = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (p.shape === "heart") {
            drawHeart(ctx, 0, -p.size / 2, p.size);
          } else if (p.shape === "star") {
            drawStar(ctx, 0, 0, 5, p.size * 0.6, p.size * 0.28);
          } else if (p.shape === "confetti") {
            ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.55);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        rafRef.current = requestAnimationFrame(render);
      };

      const startLoop = () => {
        if (rafRef.current === null) {
          rafRef.current = requestAnimationFrame(render);
        }
      };

      (canvas as unknown as { __startLoop?: () => void }).__startLoop =
        startLoop;

      return () => {
        window.removeEventListener("resize", resize);
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        particlesRef.current = [];
      };
    }, []);

    useImperativeHandle(ref, () => ({
      burst(type, options) {
        if (typeof window === "undefined" || reducedMotionRef.current) return;
        const cx = options?.x ?? window.innerWidth / 2;
        const cy = options?.y ?? window.innerHeight * 0.45;
        const defaultCount =
          type === "confetti"
            ? 85
            : type === "fireworks"
              ? 55
              : type === "smoke"
                ? 18
                : 36;
        const count = options?.count ?? defaultCount;

        for (let i = 0; i < count; i++) {
          const angle =
            type === "smoke"
              ? -Math.PI / 2 + (Math.random() - 0.5) * 0.7
              : Math.random() * Math.PI * 2;
          const speed =
            type === "smoke"
              ? 0.8 + Math.random() * 1.4
              : type === "confetti"
                ? 3 + Math.random() * 7.5
                : 2.2 + Math.random() * 5.8;

          const shape: Particle["shape"] =
            type === "hearts"
              ? "heart"
              : type === "stars"
                ? "star"
                : type === "smoke"
                  ? "circle"
                  : type === "fireworks"
                    ? i % 3 === 0
                      ? "star"
                      : "circle"
                    : i % 4 === 0
                      ? "heart"
                      : "confetti";

          particlesRef.current.push({
            x: cx + (Math.random() - 0.5) * (type === "smoke" ? 50 : 20),
            y: cy + (Math.random() - 0.5) * 16,
            vx: Math.cos(angle) * speed,
            vy:
              Math.sin(angle) * speed -
              (type === "confetti" ? 3.5 : type === "smoke" ? 0.8 : 1.5),
            size:
              type === "smoke"
                ? 8 + Math.random() * 10
                : 8 + Math.random() * 11,
            color:
              type === "smoke"
                ? "rgba(255, 250, 252, 0.75)"
                : type === "stars"
                  ? i % 2 === 0
                    ? "#F5B95D"
                    : "#FFF4D6"
                  : PASTEL_PALETTE[
                      Math.floor(Math.random() * PASTEL_PALETTE.length)
                    ],
            alpha: 1,
            life: 0,
            maxLife:
              type === "smoke"
                ? 48 + Math.random() * 24
                : 75 + Math.random() * 55,
            rotation: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.14,
            gravity:
              type === "smoke"
                ? -0.02
                : type === "confetti"
                  ? 0.13
                  : 0.06,
            shape,
          });
        }

        // Cap total particles for smooth mobile performance
        if (particlesRef.current.length > 260) {
          particlesRef.current.splice(0, particlesRef.current.length - 260);
        }

        const canvas = canvasRef.current as unknown as {
          __startLoop?: () => void;
        } | null;
        canvas?.__startLoop?.();
      },
      clear() {
        particlesRef.current = [];
      },
    }));

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      />
    );
  }
);
