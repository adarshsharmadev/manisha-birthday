"use client";

import React from "react";
import { motion } from "motion/react";

export interface MagicalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "ghost";
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<
  NonNullable<MagicalButtonProps["variant"]>,
  string
> = {
  primary:
    "bg-gradient-to-r from-[#ff7eb3] via-[#f472b6] to-[#e55b8f] text-white shadow-[0_8px_24px_rgba(229,91,143,0.34)] border border-white/60",
  secondary:
    "bg-white/85 text-[#6b2d4b] border border-[#ffc1d9] shadow-[0_6px_20px_rgba(229,91,143,0.14)] backdrop-blur-md",
  gold:
    "bg-gradient-to-r from-[#f8c977] via-[#f5b95d] to-[#f29f6d] text-[#5c2a42] shadow-[0_8px_24px_rgba(245,185,93,0.36)] border border-white/70",
  ghost:
    "bg-white/50 text-[#7d3b59] border border-white/70 hover:bg-white/75 backdrop-blur-sm",
};

const sizeClasses: Record<NonNullable<MagicalButtonProps["size"]>, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-6 py-3 text-base",
  lg: "min-h-14 px-7 py-3.5 text-base sm:text-lg",
};

export function MagicalButton({
  variant = "primary",
  size = "md",
  pulse = false,
  className = "",
  children,
  disabled,
  onClick,
  type = "button",
  ...rest
}: MagicalButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={[
        "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide cursor-pointer select-none overflow-hidden transition-opacity",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e55b8f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffe4ef]",
        "disabled:opacity-55 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        pulse && !disabled ? "animate-pulse-glow" : "",
        className,
      ].join(" ")}
      {...(rest as Record<string, unknown>)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 to-transparent opacity-80"
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
