"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface GiftBoxModalProps {
  open: boolean;
  onClose: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

export function GiftBoxModal({
  open,
  onClose,
  onBurst,
  onChime,
}: GiftBoxModalProps) {
  const [opened, setOpened] = useState(false);

  const handleOpenBox = () => {
    if (opened) return;
    setOpened(true);
    onChime("wish");
    onBurst("stars", { count: 55 });
    onBurst("hearts", { count: 40 });
    onBurst("confetti", { count: 60 });
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setOpened(false), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gift-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          data-testid="gift-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3d172c]/55 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 18 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#fffafc] to-[#ffeaf3] p-6 text-center shadow-2xl border-2 border-white"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gift box"
              className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#6b2d4b] shadow-xs cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {!opened ? (
              <div className="flex flex-col items-center gap-4 py-2">
                <p className="font-display text-xl font-bold text-[#5c2a42]">
                  A Little Pink Gift Just For You 🎀
                </p>

                {/* Interactive Animated Gift Box (stationary hit-target, floating inner SVG) */}
                <button
                  type="button"
                  onClick={handleOpenBox}
                  aria-label="Tap to open your hidden gift box"
                  data-testid="tap-gift-box-btn"
                  className="relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e55b8f] rounded-2xl p-2"
                >
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <svg viewBox="0 0 160 150" className="w-36 h-36 drop-shadow-[0_14px_24px_rgba(229,91,143,0.3)]">
                      {/* Box base */}
                      <rect x="26" y="62" width="108" height="74" rx="12" fill="#FFB5D2" stroke="#FFFFFF" strokeWidth="2.5" />
                      <rect x="70" y="62" width="20" height="74" fill="#F5B95D" />
                      {/* Box lid */}
                      <rect x="18" y="42" width="124" height="24" rx="8" fill="#FF9AC2" stroke="#FFFFFF" strokeWidth="2.5" />
                      <rect x="70" y="42" width="20" height="24" fill="#F5B95D" />
                      {/* Ribbon bow */}
                      <ellipse cx="64" cy="34" rx="18" ry="12" transform="rotate(-18 64 34)" fill="#E55B8F" stroke="#FFFFFF" strokeWidth="2" />
                      <ellipse cx="96" cy="34" rx="18" ry="12" transform="rotate(18 96 34)" fill="#E55B8F" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="80" cy="38" r="8" fill="#F5B95D" stroke="#FFFFFF" strokeWidth="2" />
                    </svg>
                  </motion.div>
                </button>

                <MagicalButton
                  variant="gold"
                  size="md"
                  pulse
                  onClick={handleOpenBox}
                >
                  <Sparkles className="h-4 w-4" />
                  Tap to Unwrap ✨
                </MagicalButton>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                data-testid="gift-opened-content"
                className="flex flex-col items-center gap-3 py-1"
              >
                <TeddyBear pose="gift" size="sm" />
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d94682]">
                  <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
                  Surprise!
                </span>
                <h3 className="font-display text-xl font-bold text-[#5c2a42]">
                  {birthdayConfig.giftBox.title}
                </h3>
                <p className="rounded-2xl bg-white/90 p-4 text-sm font-medium leading-relaxed text-[#5c2a42] border border-[#ffd6e7]">
                  {birthdayConfig.giftBox.message}
                </p>
                <p className="font-script text-xl text-[#d94682]">
                  {birthdayConfig.giftBox.footerNote}
                </p>
                <MagicalButton size="sm" onClick={handleClose}>
                  Aww, Thank You! ❤️
                </MagicalButton>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
