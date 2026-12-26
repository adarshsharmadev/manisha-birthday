"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export type BackgroundMood = "dreamy" | "suspense" | "celebration" | "starry";

interface DreamyBackgroundProps {
  mood?: BackgroundMood;
  partClouds?: boolean;
}

const STARS = [
  { id: 1, top: "8%", left: "12%", size: 12, delay: 0 },
  { id: 2, top: "14%", left: "78%", size: 15, delay: 0.7 },
  { id: 3, top: "24%", left: "26%", size: 10, delay: 1.4 },
  { id: 4, top: "19%", left: "88%", size: 11, delay: 2.1 },
  { id: 5, top: "42%", left: "8%", size: 13, delay: 0.4 },
  { id: 6, top: "55%", left: "92%", size: 14, delay: 1.8 },
  { id: 7, top: "70%", left: "16%", size: 10, delay: 1.1 },
  { id: 8, top: "76%", left: "84%", size: 13, delay: 2.5 },
  { id: 9, top: "32%", left: "64%", size: 9, delay: 0.9 },
  { id: 10, top: "86%", left: "48%", size: 11, delay: 1.6 },
];

const FLOATING_HEARTS = [
  { id: 1, left: "10%", size: 18, duration: 11, delay: 0 },
  { id: 2, left: "28%", size: 14, duration: 13, delay: 2.5 },
  { id: 3, left: "54%", size: 16, duration: 12, delay: 1.2 },
  { id: 4, left: "76%", size: 20, duration: 14, delay: 3.4 },
  { id: 5, left: "90%", size: 14, duration: 10.5, delay: 0.8 },
];

const SPARKLES = [
  { id: 1, left: "18%", duration: 7.5, delay: 0 },
  { id: 2, left: "44%", duration: 9, delay: 2.2 },
  { id: 3, left: "68%", duration: 8, delay: 4.1 },
  { id: 4, left: "86%", duration: 10, delay: 1.5 },
];

export function DreamyBackground({
  mood = "dreamy",
  partClouds = false,
}: DreamyBackgroundProps) {
  const prefersReduced = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReduced]);

  const isSuspense = mood === "suspense";
  const isStarry = mood === "starry";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base dreamy pastel light gradient */}
      <div className="absolute inset-0 dreamy-gradient" />

      {/* Mood overlay (suspense pink-purple for Scene 3 step 1, or starry pastel glow for Scene 7) */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: isSuspense ? 0.88 : isStarry ? 0.35 : 0,
        }}
        transition={{ duration: 0.7 }}
        style={{
          background: isSuspense
            ? "radial-gradient(circle at 50% 45%, #5b2758 0%, #3a1942 60%, #24102e 100%)"
            : "radial-gradient(circle at 50% 20%, rgba(232,215,255,0.75) 0%, rgba(255,228,239,0.5) 60%, rgba(255,244,214,0.4) 100%)",
        }}
      />

      {/* Soft glowing ambient orbs with parallax */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: prefersReduced
            ? undefined
            : `translate3d(${parallax.x * 0.5}px, ${parallax.y * 0.5}px, 0)`,
        }}
      >
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#fff4d6]/65 blur-3xl" />
        <div className="absolute top-1/4 -right-24 h-80 w-80 rounded-full bg-[#e8d7ff]/65 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#ffc1d9]/55 blur-3xl" />
      </div>

      {/* Fluffy floating clouds */}
      <motion.div
        className="absolute top-[6%] -left-10 w-56 sm:w-72 opacity-85"
        animate={{
          x: partClouds ? -180 : prefersReduced ? 0 : [0, 18, 0],
          opacity: isSuspense ? 0.15 : partClouds ? 0.1 : 0.85,
        }}
        transition={
          partClouds
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <CloudSvg />
      </motion.div>

      <motion.div
        className="absolute top-[11%] -right-12 w-60 sm:w-80 opacity-80"
        animate={{
          x: partClouds ? 180 : prefersReduced ? 0 : [0, -20, 0],
          opacity: isSuspense ? 0.15 : partClouds ? 0.1 : 0.8,
        }}
        transition={
          partClouds
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <CloudSvg />
      </motion.div>

      <motion.div
        className="absolute bottom-[-18px] left-[-6%] w-72 sm:w-96 opacity-75"
        animate={{
          x: partClouds ? -140 : prefersReduced ? 0 : [0, 14, 0],
          opacity: isSuspense ? 0.12 : 0.75,
        }}
        transition={
          partClouds
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <CloudSvg />
      </motion.div>

      <motion.div
        className="absolute bottom-[-22px] right-[-8%] w-72 sm:w-96 opacity-75"
        animate={{
          x: partClouds ? 140 : prefersReduced ? 0 : [0, -14, 0],
          opacity: isSuspense ? 0.12 : 0.75,
        }}
        transition={
          partClouds
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 13, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <CloudSvg />
      </motion.div>

      {/* Tiny sparkling stars */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: prefersReduced
            ? undefined
            : `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        {STARS.map((star) => (
          <svg
            key={star.id}
            viewBox="0 0 24 24"
            width={star.size}
            height={star.size}
            style={{
              top: star.top,
              left: star.left,
              animationDelay: `${star.delay}s`,
            }}
            className="absolute animate-twinkle"
          >
            <path
              d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
              fill={isSuspense ? "#FFF4D6" : "#F5B95D"}
            />
          </svg>
        ))}
      </div>

      {/* Floating translucent pastel hearts */}
      {!prefersReduced && !isSuspense && (
        <div className="absolute inset-0 overflow-hidden">
          {FLOATING_HEARTS.map((heart) => (
            <motion.div
              key={heart.id}
              className="absolute bottom-[-30px]"
              style={{ left: heart.left }}
              animate={{
                y: ["0vh", "-110vh"],
                x: [0, 14, -10, 6],
                opacity: [0, 0.45, 0.45, 0],
              }}
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <svg
                width={heart.size}
                height={heart.size}
                viewBox="0 0 24 24"
                fill="#FF8AB8"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Occasional falling golden sparkles */}
      {!prefersReduced && !isSuspense && (
        <div className="absolute inset-0 overflow-hidden">
          {SPARKLES.map((sp) => (
            <motion.span
              key={sp.id}
              className="absolute top-[-12px] h-2 w-2 rounded-full bg-[#f5b95d] shadow-[0_0_10px_#f5b95d]"
              style={{ left: sp.left }}
              animate={{
                y: ["0vh", "105vh"],
                opacity: [0, 0.8, 0.6, 0],
                scale: [0.6, 1.1, 0.5],
              }}
              transition={{
                duration: sp.duration,
                delay: sp.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CloudSvg() {
  return (
    <svg viewBox="0 0 260 110" fill="none" className="w-full h-auto">
      <path
        d="M52 94 H210 C232 94 248 79 248 60 C248 43 235 29 218 27 C211 11 194 0 174 0 C156 0 140 10 132 25 C125 20 116 17 106 17 C83 17 65 34 62 56 C41 58 24 72 24 84 C24 91 36 94 52 94 Z"
        fill="url(#cloudGrad)"
      />
      <defs>
        <linearGradient id="cloudGrad" x1="130" y1="0" x2="130" y2="94">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFE9F2" stopOpacity="0.72" />
        </linearGradient>
      </defs>
    </svg>
  );
}
