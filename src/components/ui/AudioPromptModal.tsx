"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Sparkles, Volume2 } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { MagicalButton } from "@/components/ui/MagicalButton";

interface AudioPromptModalProps {
  open: boolean;
  onEnableMusic: () => void;
  onContinueMuted: () => void;
}

export function AudioPromptModal({
  open,
  onEnableMusic,
  onContinueMuted,
}: AudioPromptModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="audio-prompt-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-testid="audio-prompt-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4a1c36]/45 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#fffafc] to-[#ffeaf3] p-6 sm:p-7 text-center shadow-[0_20px_50px_rgba(229,91,143,0.28)] border-2 border-white"
          >
            {/* Glowing animated music badge */}
            <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff94be] to-[#e55b8f] text-white shadow-[0_8px_24px_rgba(229,91,143,0.4)]">
              <Music className="h-7 w-7" aria-hidden="true" />
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-[#ff94be]"
                animate={{ scale: [1, 1.45], opacity: [0.75, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-[#ffe4ef] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#d94682] mb-2">
              <Sparkles className="h-3 w-3 text-[#f5b95d]" />
              Best With Sound On
              <Sparkles className="h-3 w-3 text-[#f5b95d]" />
            </div>

            <h2 className="font-display text-2xl font-bold text-[#5c2a42]">
              Play Birthday Music? 🎵
            </h2>

            <p className="mt-2 text-sm font-medium leading-relaxed text-[#7e4562]">
              A special song is waiting for you,{" "}
              <span className="font-bold text-[#d94682]">
                {birthdayConfig.girlfriendName}
              </span>
              . Turn on the music for the full magical experience!
            </p>

            <div className="mt-5 flex flex-col items-center gap-2.5">
              <MagicalButton
                size="lg"
                pulse
                className="w-full"
                onClick={onEnableMusic}
                data-testid="enable-music-btn"
              >
                <Volume2 className="h-5 w-5" />
                Play Music &amp; Enter ❤️
              </MagicalButton>

              <button
                type="button"
                onClick={onContinueMuted}
                data-testid="skip-music-btn"
                className="mt-1 text-xs font-semibold text-[#9e6683] hover:text-[#6b2d4b] underline underline-offset-2 cursor-pointer"
              >
                Continue without sound
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
