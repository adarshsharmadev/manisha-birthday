"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import { FloatingBalloons } from "@/components/effects/FloatingBalloons";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface WelcomeSceneProps {
  onNext: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onPartClouds: (part: boolean) => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

export function WelcomeScene({
  onNext,
  onBurst,
  onPartClouds,
  onChime,
}: WelcomeSceneProps) {
  const [isEntering, setIsEntering] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isEntering) return;
    setIsEntering(true);

    const rect = e.currentTarget.getBoundingClientRect();
    onBurst("hearts", {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      count: 42,
    });
    onChime("sparkle");
    onPartClouds(true);

    timerRef.current = setTimeout(() => {
      onPartClouds(false);
      onNext();
    }, 680);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <SceneContainer sceneKey="welcome">
      <FloatingBalloons count={4} />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center gap-4 sm:gap-5">
        {/* Glowing animated heart badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.14, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ff94be] to-[#e55b8f] text-white shadow-[0_0_28px_rgba(229,91,143,0.45)]"
          >
            <Heart className="h-6 w-6 fill-white" aria-hidden="true" />
          </motion.div>
          <Sparkles
            className="absolute -right-5 -top-1 h-4 w-4 text-[#f5b95d]"
            aria-hidden="true"
          />
        </motion.div>

        {/* Teddy bear sitting on a fluffy cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          <TeddyBear pose="cloud" size="lg" />
        </motion.div>

        {/* Opening headline */}
        <div className="space-y-2.5 px-2">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#5c2a42] text-glow-pink"
          >
            Hey, Beautiful...
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.95 }}
            className="text-base sm:text-lg font-medium text-[#7e4562] leading-relaxed"
          >
            I have a little surprise waiting for you,{" "}
            <span className="font-bold text-[#d94682]">
              {birthdayConfig.girlfriendName}
            </span>
            .
          </motion.p>
        </div>

        {/* Interactive Enter button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.35 }}
          className="pt-2"
        >
          <MagicalButton
            size="lg"
            pulse
            disabled={isEntering}
            onClick={handleEnter}
            data-testid="enter-wonderland-btn"
          >
            Enter My Wonderland ❤️
          </MagicalButton>
        </motion.div>
      </div>
    </SceneContainer>
  );
}
