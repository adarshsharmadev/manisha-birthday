"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { TeddyBear } from "@/components/ui/TeddyBear";

interface BirthdayCountdownProps {
  onComplete: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft | null {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function BirthdayCountdown({ onComplete }: BirthdayCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() =>
    calculateTimeLeft(birthdayConfig.countdown.targetDate)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const next = calculateTimeLeft(birthdayConfig.countdown.targetDate);
      if (!next) {
        clearInterval(interval);
        onComplete();
      } else {
        setTimeLeft(next);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [onComplete]);

  if (!timeLeft) return null;

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md rounded-3xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex justify-center">
          <TeddyBear pose="gift" size="sm" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe4ef] px-3 py-1 text-xs font-bold text-[#d94682]">
            <Sparkles className="h-3.5 w-3.5 text-[#f5b95d]" />
            Counting Down
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#5c2a42]">
            {birthdayConfig.countdown.title}
          </h1>
          <p className="text-sm text-[#8a5670]">
            {birthdayConfig.countdown.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-2xl bg-white/90 py-3 px-2 shadow-sm border border-[#ffd6e7]"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#d94682]">
                {String(u.value).padStart(2, "0")}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9c6380]">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
