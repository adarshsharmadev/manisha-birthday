"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Heart, Lock, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";

interface LoveLetterSceneProps {
  onNext: () => void;
  onOpenSecret: () => void;
}

const PETALS = [
  { id: 1, left: "8%", delay: 0, duration: 9 },
  { id: 2, left: "26%", delay: 1.8, duration: 10.5 },
  { id: 3, left: "62%", delay: 0.9, duration: 9.5 },
  { id: 4, left: "84%", delay: 2.6, duration: 11 },
];

export function LoveLetterScene({
  onNext,
  onOpenSecret,
}: LoveLetterSceneProps) {
  const prefersReduced = useReducedMotion();
  const fullText = birthdayConfig.loveLetter.trim();

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [displayedLength, setDisplayedLength] = useState(
    prefersReduced ? fullText.length : 0
  );

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setEnvelopeOpened(true);
    }, 350);
    return () => clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (!envelopeOpened) return;
    if (prefersReduced) {
      setDisplayedLength(fullText.length);
      return;
    }
    if (displayedLength >= fullText.length) return;

    const timer = setTimeout(() => {
      setDisplayedLength((prev) => Math.min(prev + 2, fullText.length));
    }, 26);

    return () => clearTimeout(timer);
  }, [envelopeOpened, displayedLength, fullText.length, prefersReduced]);

  const isTypingDone = displayedLength >= fullText.length;

  return (
    <SceneContainer sceneKey="letter">
      {/* Gentle floating rose petals */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          {PETALS.map((petal) => (
            <motion.div
              key={petal.id}
              className="absolute top-[-20px]"
              style={{ left: petal.left }}
              animate={{
                y: ["0vh", "105vh"],
                x: [0, 22, -16, 12],
                rotate: [0, 140, 280],
                opacity: [0, 0.75, 0.6, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="h-3.5 w-2.5 rounded-full bg-gradient-to-br from-[#ff94be] to-[#ffc1d9] shadow-xs" />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-3 sm:gap-4">
        {/* Top header with mini teddy bear & golden heart seal */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center gap-3"
        >
          <TeddyBear pose="heart" size="sm" className="!w-16 !h-16" />
          <div className="text-left">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#d94682]">
              <Sparkles className="h-3 w-3 text-[#f5b95d]" />
              Just For {birthdayConfig.girlfriendName}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#5c2a42] text-glow-pink">
              A Letter From My Heart
            </h2>
          </div>
        </motion.div>

        {/* Emerging Pink Stationery Letter Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={
            envelopeOpened
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0.3, y: 30, scale: 0.96 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-3xl bg-gradient-to-b from-[#fffafc] via-[#fff2f7] to-[#ffeaf3] p-5 sm:p-7 shadow-[0_18px_44px_rgba(229,91,143,0.2)] border-2 border-white"
        >
          {/* Golden Heart Wax Seal badge */}
          <div
            aria-hidden="true"
            className="absolute -top-4 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe29f] via-[#f5b95d] to-[#d99335] shadow-md border-2 border-[#fff4d6]"
          >
            <Heart className="h-4 w-4 fill-[#fff8eb] text-[#fff8eb]" />
          </div>

          <div
            data-testid="love-letter-content"
            className="letter-scroll max-h-[42dvh] sm:max-h-[46dvh] overflow-y-auto pr-1 text-left"
          >
            <p className="whitespace-pre-line text-sm sm:text-base font-medium leading-relaxed text-[#5c2a42]">
              {fullText.slice(0, displayedLength)}
              {!isTypingDone && (
                <span className="inline-block ml-0.5 h-4 w-0.5 bg-[#e55b8f] animate-pulse align-middle" />
              )}
            </p>

            {/* Handwritten signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isTypingDone ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className="mt-5 text-right"
            >
              <p className="font-script text-2xl sm:text-3xl text-[#d94682]">
                — {birthdayConfig.senderName} ❤️
              </p>
            </motion.div>
          </div>

          {!isTypingDone && (
            <button
              type="button"
              onClick={() => setDisplayedLength(fullText.length)}
              className="mt-2 text-xs font-semibold text-[#c94a80] underline underline-offset-2 cursor-pointer"
            >
              Show full letter
            </button>
          )}
        </motion.div>

        {/* Actions: Secret Note unlock + Continue to Final Surprise */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {birthdayConfig.secretMessage.enabled && (
            <MagicalButton
              variant="secondary"
              size="md"
              onClick={onOpenSecret}
              data-testid="open-secret-btn"
            >
              <Lock className="h-4 w-4 text-[#e55b8f]" />
              Secret Note 🔐
            </MagicalButton>
          )}
          <MagicalButton
            size="md"
            pulse
            onClick={onNext}
            data-testid="letter-next-btn"
          >
            One Last Surprise ✨
          </MagicalButton>
        </div>
      </div>
    </SceneContainer>
  );
}
