"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, KeyRound, Lock, Sparkles, Unlock, X } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { MagicalButton } from "@/components/ui/MagicalButton";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface SecretMessageModalProps {
  open: boolean;
  onClose: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

export function SecretMessageModal({
  open,
  onClose,
  onBurst,
  onChime,
}: SecretMessageModalProps) {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim().toLowerCase();
    const isMatch = birthdayConfig.secretMessage.acceptedAnswers.some(
      (ans) => ans.toLowerCase() === cleaned
    );

    if (isMatch) {
      setUnlocked(true);
      setError(false);
      onChime("wish");
      onBurst("hearts", { count: 45 });
      onBurst("stars", { count: 30 });
    } else {
      setError(true);
      onChime("pop");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="secret-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="secret-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3d172c]/55 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-[#fffafc] p-6 text-center shadow-2xl border-2 border-[#ffd6e7]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close secret note"
              className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#ffe4ef] text-[#6b2d4b] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ffc1d9] to-[#ff85b3] text-white shadow-md">
              {unlocked ? (
                <Unlock className="h-6 w-6" />
              ) : (
                <Lock className="h-6 w-6" />
              )}
            </div>

            {!unlocked ? (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <h3 className="font-display text-xl font-bold text-[#5c2a42]">
                  Secret Heart Lock 🔐
                </h3>
                <p className="text-xs sm:text-sm text-[#8a5670]">
                  {birthdayConfig.secretMessage.prompt}
                </p>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError(false);
                  }}
                  placeholder="Type the secret word..."
                  data-testid="secret-input"
                  className="w-full rounded-full border border-[#ffc1d9] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#5c2a42] placeholder:text-[#c795ae] focus:border-[#e55b8f] focus:outline-none focus:ring-2 focus:ring-[#ffc1d9]"
                />

                {error ? (
                  <p className="text-xs font-semibold text-[#d94682]">
                    Not quite! {birthdayConfig.secretMessage.hint}
                  </p>
                ) : (
                  <p className="text-[11px] font-medium text-[#b57c99]">
                    {birthdayConfig.secretMessage.hint}
                  </p>
                )}

                <MagicalButton
                  type="submit"
                  size="sm"
                  className="w-full"
                  data-testid="secret-unlock-btn"
                >
                  <KeyRound className="h-4 w-4" />
                  Unlock Secret Message
                </MagicalButton>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                data-testid="secret-unlocked-content"
                className="space-y-3"
              >
                <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d94682]">
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                  Unlocked!
                </div>
                <h3 className="font-display text-xl font-bold text-[#5c2a42]">
                  {birthdayConfig.secretMessage.title}
                </h3>
                <p className="rounded-2xl bg-[#ffe4ef]/65 p-4 text-sm font-medium leading-relaxed text-[#5c2a42]">
                  {birthdayConfig.secretMessage.message}
                </p>
                <MagicalButton size="sm" onClick={onClose}>
                  <Heart className="h-4 w-4 fill-white" />
                  Keep in My Heart
                </MagicalButton>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
