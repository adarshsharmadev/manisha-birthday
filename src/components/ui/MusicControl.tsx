"use client";

import React from "react";
import { motion } from "motion/react";
import { Music, Volume2, VolumeX } from "lucide-react";

interface MusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicControl({ isPlaying, onToggle }: MusicControlProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause birthday music" : "Play birthday music"}
      aria-pressed={isPlaying}
      data-testid="music-control"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed top-[calc(env(safe-area-inset-top,0px)+14px)] right-[calc(env(safe-area-inset-right,0px)+14px)] z-50 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 text-[#6b2d4b] shadow-[0_6px_22px_rgba(229,91,143,0.22)] border border-[#ffc1d9]/90 backdrop-blur-md cursor-pointer select-none"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#ff94be] to-[#e55b8f] text-white shadow-inner">
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {isPlaying && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[#ff94be]"
            animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </span>

      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        {isPlaying ? "Playing" : "Music"}
      </span>

      <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
        {isPlaying ? (
          [0, 1, 2].map((bar) => (
            <motion.span
              key={bar}
              className="w-[3px] rounded-full bg-[#e55b8f]"
              animate={{ height: ["4px", "13px", "5px"] }}
              transition={{
                duration: 0.75 + bar * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: bar * 0.12,
              }}
            />
          ))
        ) : (
          <Music className="h-3.5 w-3.5 text-[#c97a9d]" />
        )}
      </span>
    </motion.button>
  );
}
