"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, Heart, RotateCcw, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import { FloatingBalloons } from "@/components/effects/FloatingBalloons";
import type { BackgroundMood } from "@/components/animations/DreamyBackground";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface FinalSceneProps {
  onReplay: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onMoodChange: (mood: BackgroundMood) => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
  onOpenGift: () => void;
}

export function FinalScene({
  onReplay,
  onBurst,
  onMoodChange,
  onChime,
  onOpenGift,
}: FinalSceneProps) {
  const [hugSent, setHugSent] = useState(false);

  useEffect(() => {
    onMoodChange("starry");
    return () => onMoodChange("dreamy");
  }, [onMoodChange]);

  const handleSendHug = () => {
    setHugSent(true);
    onChime("wish");

    if (typeof window !== "undefined") {
      const w = window.innerWidth;
      const h = window.innerHeight;
      onBurst("hearts", { x: w * 0.5, y: h * 0.45, count: 75 });
      onBurst("confetti", { x: w * 0.5, y: h * 0.35, count: 80 });
      setTimeout(() => {
        onBurst("stars", { x: w * 0.3, y: h * 0.3, count: 35 });
        onBurst("stars", { x: w * 0.7, y: h * 0.3, count: 35 });
      }, 280);
    }
  };

  return (
    <SceneContainer sceneKey="final">
      <FloatingBalloons count={hugSent ? 6 : 3} rising={hugSent} />

      {/* Subtle Heart-Shaped Star Constellation overhead */}
      <svg
        viewBox="0 0 260 150"
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-60 sm:w-72 opacity-65 z-0"
      >
        <path
          d="M130 128 L86 88 L72 56 L96 34 L130 56 L164 34 L188 56 L174 88 Z"
          stroke="#F5B95D"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          fill="none"
          opacity="0.7"
        />
        {[
          [130, 128],
          [86, 88],
          [72, 56],
          [96, 34],
          [130, 56],
          [164, 34],
          [188, 56],
          [174, 88],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5.5" fill="#FFF4D6" opacity="0.45" />
            <circle cx={cx} cy={cy} r="2.6" fill="#F5B95D" />
          </g>
        ))}
      </svg>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center gap-4">
        {/* Recurring Teddy Bear holding glowing heart + giant heart glow when hug is sent */}
        <div className="relative flex items-center justify-center">
          <AnimatePresence>
            {hugSent && (
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: [1, 1.15, 1], opacity: 0.9 }}
                transition={{
                  scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.45 },
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 flex items-center justify-center"
              >
                <Heart className="h-44 w-44 fill-[#ff94be]/30 text-[#ff7eb3]/50 blur-[1px]" />
              </motion.div>
            )}
          </AnimatePresence>
          <TeddyBear pose="heart" size="md" />
        </div>

        {/* Main emotional quote */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl px-5 py-5 sm:px-7 sm:py-6 space-y-3"
        >
          <p className="font-display text-xl sm:text-2xl font-bold text-[#5c2a42] leading-snug">
            {birthdayConfig.finalQuote}
          </p>

          <AnimatePresence>
            {hugSent && (
              <motion.div
                key="final-message"
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                data-testid="final-personal-message"
                className="rounded-2xl bg-gradient-to-r from-[#ffe4ef] via-[#fff4d6]/70 to-[#e8d7ff]/70 p-3.5 border border-white"
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#d94682] mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                  Forever &amp; Always
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#5c2a42]">
                  {birthdayConfig.finalMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Buttons */}
        <div className="flex flex-col items-center gap-3 w-full">
          {!hugSent ? (
            <MagicalButton
              size="lg"
              pulse
              onClick={handleSendHug}
              data-testid="send-hug-btn"
            >
              Send Me One More Hug ❤️
            </MagicalButton>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Feature #5: Hidden Gift Box */}
              <MagicalButton
                variant="gold"
                size="md"
                pulse
                onClick={onOpenGift}
                data-testid="open-gift-btn"
              >
                <Gift className="h-4 w-4" />
                {birthdayConfig.giftBox.label}
              </MagicalButton>

              <MagicalButton
                variant="secondary"
                size="md"
                onClick={handleSendHug}
              >
                More Hugs ❤️
              </MagicalButton>
            </div>
          )}

          {/* Replay button */}
          <MagicalButton
            variant="ghost"
            size="sm"
            onClick={onReplay}
            data-testid="replay-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Surprise
          </MagicalButton>
        </div>
      </div>
    </SceneContainer>
  );
}
