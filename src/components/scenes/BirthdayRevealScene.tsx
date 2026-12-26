"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PartyPopper, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import { FloatingBalloons } from "@/components/effects/FloatingBalloons";
import type { BackgroundMood } from "@/components/animations/DreamyBackground";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface BirthdayRevealSceneProps {
  onNext: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onMoodChange: (mood: BackgroundMood) => void;
  onStartMusic: () => Promise<void>;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

type RevealPhase = "suspense" | "flash" | "celebrate";

export function BirthdayRevealScene({
  onNext,
  onBurst,
  onMoodChange,
  onStartMusic,
  onChime,
}: BirthdayRevealSceneProps) {
  const [phase, setPhase] = useState<RevealPhase>("suspense");
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    onMoodChange("suspense");

    // Step 1 -> Step 2: Golden-white flash
    const tFlash = setTimeout(() => {
      setPhase("flash");
      onChime("wish");
    }, 850);

    // Step 2 -> Step 3+: Full Birthday Explosion
    const tCelebrate = setTimeout(() => {
      setPhase("celebrate");
      onMoodChange("celebration");

      if (typeof window !== "undefined") {
        const w = window.innerWidth;
        const h = window.innerHeight;
        onBurst("confetti", { x: w * 0.5, y: h * 0.35, count: 95 });
        onBurst("fireworks", { x: w * 0.22, y: h * 0.28, count: 45 });
        onBurst("fireworks", { x: w * 0.78, y: h * 0.28, count: 45 });
        onBurst("hearts", { x: w * 0.5, y: h * 0.5, count: 35 });
      }
    }, 1250);

    // Second celebratory firework wave
    const tWave2 = setTimeout(() => {
      if (typeof window !== "undefined") {
        const w = window.innerWidth;
        const h = window.innerHeight;
        onBurst("stars", { x: w * 0.3, y: h * 0.25, count: 30 });
        onBurst("confetti", { x: w * 0.7, y: h * 0.25, count: 55 });
      }
    }, 2150);

    timersRef.current = [tFlash, tCelebrate, tWave2];

    return () => {
      timersRef.current.forEach(clearTimeout);
      onMoodChange("dreamy");
    };
  }, [onBurst, onChime, onMoodChange]);

  const handlePopMore = () => {
    void onStartMusic();
    onChime("pop");
    if (typeof window !== "undefined") {
      onBurst("confetti", {
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.35,
        count: 70,
      });
      onBurst("hearts", {
        x: window.innerWidth * 0.5,
        y: window.innerHeight * 0.45,
        count: 25,
      });
    }
  };

  return (
    <SceneContainer sceneKey="reveal">
      {phase === "celebrate" && <FloatingBalloons count={6} rising />}

      {/* Step 1: Suspense */}
      <AnimatePresence mode="wait">
        {phase === "suspense" && (
          <motion.div
            key="suspense-text"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.45 }}
            className="relative z-20 flex flex-col items-center gap-3 text-center"
          >
            <Sparkles className="h-9 w-9 text-[#fff4d6] animate-pulse" />
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#fff4d6] tracking-wide">
              Get ready, {birthdayConfig.girlfriendName}...
            </p>
          </motion.div>
        )}

        {/* Step 2: Magical Golden-White Light Flash */}
        {phase === "flash" && (
          <motion.div
            key="light-flash"
            initial={{ scale: 0.15, opacity: 0.2 }}
            animate={{ scale: 22, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-50 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #ffffff 0%, #fff4d6 45%, #ffd2e4 85%, transparent 100%)",
            }}
          />
        )}

        {/* Step 3-6: Full Birthday Reveal */}
        {phase === "celebrate" && (
          <motion.div
            key="celebration-content"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative z-20 flex w-full max-w-lg flex-col items-center text-center gap-3 sm:gap-4"
          >
            {/* High-contrast dreamy glass halo behind typography for crisp readability over confetti */}
            <div className="glass-card rounded-3xl px-5 py-5 sm:px-8 sm:py-6 w-full">
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 15,
                  delay: 0.08,
                }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe4ef] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#d94682] mb-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                  Tadaaaa!
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                </span>

                <h1
                  data-testid="reveal-headline"
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#d94682] via-[#e55b8f] to-[#d99335] bg-clip-text text-transparent text-glow-pink leading-tight"
                >
                  {birthdayConfig.revealHeadline}
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35 }}
                className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#6b2d4b] tracking-wide"
              >
                {birthdayConfig.revealSubheadline}
              </motion.p>

              {/* Cute pastel mini cake + recurring teddy bear with balloon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="my-3 flex items-end justify-center gap-2 sm:gap-4"
              >
                <MiniBirthdayCake />
                <TeddyBear pose="balloons" size="sm" />
              </motion.div>

              {/* Personal greeting */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-sm sm:text-base font-medium text-[#7b435f] leading-relaxed max-w-sm mx-auto"
              >
                {birthdayConfig.revealPersonalGreeting}
              </motion.p>
            </div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-3 pt-1"
            >
              <MagicalButton
                size="lg"
                pulse
                onClick={onNext}
                data-testid="reveal-next-btn"
              >
                Make a Wish 🎂
              </MagicalButton>
              <MagicalButton
                variant="secondary"
                size="sm"
                onClick={handlePopMore}
                aria-label="Launch more confetti"
              >
                <PartyPopper className="h-4 w-4 text-[#e55b8f]" />
                More Confetti!
              </MagicalButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SceneContainer>
  );
}

function MiniBirthdayCake() {
  return (
    <svg
      viewBox="0 0 130 120"
      className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_8px_16px_rgba(229,91,143,0.2)]"
      aria-hidden="true"
    >
      {/* Plate */}
      <ellipse cx="65" cy="108" rx="54" ry="8" fill="#FFF4D6" stroke="#F5B95D" strokeWidth="1.5" />
      {/* Bottom tier */}
      <rect x="22" y="72" width="86" height="34" rx="10" fill="#FFC1D9" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M22 82 Q34 90 45 82 T68 82 T90 82 T108 82 L108 72 L22 72 Z" fill="#FFFAFC" />
      {/* Top tier */}
      <rect x="34" y="44" width="62" height="30" rx="9" fill="#E8D7FF" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M34 54 Q45 61 55 54 T76 54 T96 54 L96 44 L34 44 Z" fill="#FFE4EF" />
      {/* Candles */}
      {[48, 65, 82].map((cx) => (
        <g key={cx}>
          <rect x={cx - 3} y="24" width="6" height="20" rx="3" fill="#F5B95D" />
          <path
            d={`M${cx} 11 C${cx + 5} 17, ${cx + 4} 23, ${cx} 24 C${cx - 4} 23, ${cx - 5} 17, ${cx} 11 Z`}
            fill="#FFB347"
            className="animate-flame"
          />
          <circle cx={cx} cy="20" r="2" fill="#FFF9DB" />
        </g>
      ))}
    </svg>
  );
}
