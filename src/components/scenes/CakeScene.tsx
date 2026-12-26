"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Wind } from "lucide-react";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import { FloatingBalloons } from "@/components/effects/FloatingBalloons";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface CakeSceneProps {
  onNext: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

const CANDLE_X = [76, 100, 124, 148, 172];

export function CakeScene({ onNext, onBurst, onChime }: CakeSceneProps) {
  const [blown, setBlown] = useState(false);
  const [showExpandingHeart, setShowExpandingHeart] = useState(false);
  const cakeRef = useRef<HTMLDivElement | null>(null);

  const handleBlowCandles = () => {
    if (blown) return;
    setBlown(true);
    setShowExpandingHeart(true);
    onChime("wish");

    const rect = cakeRef.current?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height * 0.25 : window.innerHeight * 0.42;

    // 1. Subtle smoke rising from candles
    onBurst("smoke", { x: cx, y: cy, count: 22 });

    // 2. Golden star particles
    setTimeout(() => {
      onBurst("stars", { x: cx, y: cy, count: 48 });
      onBurst("hearts", { x: cx, y: cy + 20, count: 26 });
    }, 220);

    setTimeout(() => {
      setShowExpandingHeart(false);
    }, 1100);
  };

  return (
    <SceneContainer sceneKey="cake">
      <FloatingBalloons count={4} />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center gap-4">
        {/* Soft heading */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-1.5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#c94a80] border border-[#ffc1d9]">
            <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
            Birthday Wish Time
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#5c2a42] text-glow-pink">
            {blown
              ? "May all your wishes come true, beautiful! ❤️"
              : "Close your eyes and make a wish..."}
          </h2>
        </motion.div>

        {/* 3-Layer Pastel Pink Birthday Cake + Recurring Teddy Bear */}
        <div
          ref={cakeRef}
          className="relative flex items-end justify-center gap-1 sm:gap-2 my-1"
        >
          {/* Soft golden halo behind cake */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: blown ? 0.35 : [0.55, 0.85, 0.55],
              scale: blown ? 0.92 : [0.98, 1.05, 0.98],
            }}
            transition={{ duration: 2.8, repeat: blown ? 0 : Infinity }}
            className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,244,214,0.95)_0%,rgba(245,185,93,0.32)_45%,transparent_72%)] blur-xl"
          />

          {/* Interactive 3-layer 3D-style cake */}
          <button
            type="button"
            onClick={handleBlowCandles}
            disabled={blown}
            aria-label={blown ? "Candles blown out" : "Tap cake to blow out candles"}
            className="relative z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e55b8f] rounded-2xl disabled:cursor-default"
          >
            <svg
              viewBox="0 0 248 225"
              className="w-56 h-52 sm:w-64 sm:h-60 drop-shadow-[0_14px_26px_rgba(229,91,143,0.22)]"
            >
              <defs>
                <linearGradient id="layerBottom" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFB5D2" />
                  <stop offset="50%" stopColor="#FFC9DF" />
                  <stop offset="100%" stopColor="#FFA7C9" />
                </linearGradient>
                <linearGradient id="layerMid" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFD2E6" />
                  <stop offset="50%" stopColor="#FFE4F0" />
                  <stop offset="100%" stopColor="#FFC1DC" />
                </linearGradient>
                <linearGradient id="layerTop" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#E4D0FF" />
                  <stop offset="50%" stopColor="#F1E6FF" />
                  <stop offset="100%" stopColor="#DEC5FF" />
                </linearGradient>
                <linearGradient id="goldCandle" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFE6A3" />
                  <stop offset="100%" stopColor="#E5A23C" />
                </linearGradient>
                <radialGradient id="flameOuter" cx="50%" cy="65%" r="55%">
                  <stop offset="0%" stopColor="#FFFDE0" />
                  <stop offset="55%" stopColor="#FFC75F" />
                  <stop offset="100%" stopColor="#FF7E5F" />
                </radialGradient>
              </defs>

              {/* Cake stand / plate */}
              <ellipse cx="124" cy="206" rx="102" ry="13" fill="#FFF4D6" stroke="#F5B95D" strokeWidth="2" />
              <ellipse cx="124" cy="202" rx="88" ry="8" fill="#FFFFFF" opacity="0.7" />

              {/* Bottom Layer (Layer 1) */}
              <rect x="34" y="150" width="180" height="52" rx="14" fill="url(#layerBottom)" stroke="#FFFFFF" strokeWidth="2" />
              <path
                d="M34 166 Q50 177 66 166 T98 166 T130 166 T162 166 T194 166 T214 166 L214 150 L34 150 Z"
                fill="#FFFAFC"
              />
              {/* Tiny decorative hearts on bottom layer */}
              {[64, 124, 184].map((hx) => (
                <path
                  key={hx}
                  d={`M${hx} 192 C${hx} 192 ${hx - 8} 186 ${hx - 8} 181 C${hx - 8} 178 ${hx - 5} 176 ${hx - 3} 176 C${hx - 1.5} 176 ${hx} 177.5 ${hx} 179 C${hx} 177.5 ${hx + 1.5} 176 ${hx + 3} 176 C${hx + 5} 176 ${hx + 8} 178 ${hx + 8} 181 C${hx + 8} 186 ${hx} 192 ${hx} 192 Z`}
                  fill="#E55B8F"
                  opacity="0.85"
                />
              ))}

              {/* Middle Layer (Layer 2) */}
              <rect x="52" y="106" width="144" height="46" rx="12" fill="url(#layerMid)" stroke="#FFFFFF" strokeWidth="2" />
              <path
                d="M52 121 Q66 131 80 121 T108 121 T136 121 T164 121 T196 121 L196 106 L52 106 Z"
                fill="#FFFAFC"
              />
              {/* Pearl dots on middle layer */}
              {[72, 98, 124, 150, 176].map((dx) => (
                <circle key={dx} cx={dx} cy="138" r="3.5" fill="#F5B95D" />
              ))}

              {/* Top Layer (Layer 3) */}
              <rect x="68" y="68" width="112" height="40" rx="11" fill="url(#layerTop)" stroke="#FFFFFF" strokeWidth="2" />
              <path
                d="M68 81 Q82 90 96 81 T124 81 T152 81 T180 81 L180 68 L68 68 Z"
                fill="#FFE4EF"
              />

              {/* Golden Candles + Animated Flames */}
              {CANDLE_X.map((cx, i) => (
                <g key={cx}>
                  <rect
                    x={cx - 4}
                    y="38"
                    width="8"
                    height="30"
                    rx="4"
                    fill="url(#goldCandle)"
                    stroke="#FFF4D6"
                    strokeWidth="1"
                  />
                  {/* Candle wick */}
                  <line x1={cx} y1="33" x2={cx} y2="38" stroke="#6B3A4D" strokeWidth="1.6" strokeLinecap="round" />

                  {/* Animated flame (extinguishes when blown) */}
                  <motion.g
                    initial={{ scale: 1, opacity: 1, y: 0 }}
                    animate={
                      blown
                        ? { scale: 0, opacity: 0, y: -6 }
                        : { scale: 1, opacity: 1, y: 0 }
                    }
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    style={{ originX: `${cx}px`, originY: "34px" }}
                  >
                    <circle cx={cx} cy="24" r="11" fill="#FFE699" opacity="0.35" />
                    <path
                      d={`M${cx} 12 C${cx + 6.5} 20, ${cx + 5.5} 31, ${cx} 33 C${cx - 5.5} 31, ${cx - 6.5} 20, ${cx} 12 Z`}
                      fill="url(#flameOuter)"
                      className="animate-flame"
                    />
                    <circle cx={cx} cy="27" r="2.4" fill="#FFFFFF" opacity="0.9" />
                  </motion.g>
                </g>
              ))}
            </svg>
          </button>

          {/* Recurring teddy bear sitting beside the cake */}
          <div className="-ml-6 mb-2">
            <TeddyBear pose="cake" size="sm" />
          </div>

          {/* Magical expanding heart ring on blow */}
          <AnimatePresence>
            {showExpandingHeart && (
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 3.4, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: "easeOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <svg width="96" height="96" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    stroke="#FF7EB3"
                    strokeWidth="1.5"
                    fill="rgba(255,193,217,0.22)"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action buttons */}
        <AnimatePresence mode="wait">
          {!blown ? (
            <motion.div
              key="blow-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <MagicalButton
                size="lg"
                pulse
                onClick={handleBlowCandles}
                data-testid="blow-candles-btn"
              >
                <Wind className="h-5 w-5" />
                Blow the Candles 🕯️
              </MagicalButton>
            </motion.div>
          ) : (
            <motion.div
              key="memories-btn"
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
              className="flex flex-col items-center gap-2.5"
            >
              <p className="text-sm font-medium text-[#8a5670]">
                Your wish has been sent up to the stars ✨
              </p>
              <MagicalButton
                size="lg"
                pulse
                onClick={onNext}
                data-testid="see-memories-btn"
              >
                See Our Memories 📸
              </MagicalButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SceneContainer>
  );
}
