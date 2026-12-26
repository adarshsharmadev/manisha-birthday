"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface FloatingBalloonsProps {
  count?: number;
  rising?: boolean;
}

const BALLOON_SPECS = [
  { left: "6%", color: "#FF9AC2", delay: 0, size: 42 },
  { left: "18%", color: "#E8D7FF", delay: 0.8, size: 36 },
  { left: "80%", color: "#FFC1D9", delay: 0.4, size: 44 },
  { left: "90%", color: "#F5D08A", delay: 1.1, size: 36 },
  { left: "34%", color: "#FFB3D1", delay: 1.4, size: 34 },
  { left: "66%", color: "#D9C2FF", delay: 0.6, size: 38 },
];

export function FloatingBalloons({
  count = 4,
  rising = false,
}: FloatingBalloonsProps) {
  const prefersReduced = useReducedMotion();
  const balloons = BALLOON_SPECS.slice(0, Math.min(count, BALLOON_SPECS.length));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {balloons.map((b, idx) => (
        <motion.div
          key={idx}
          className="absolute"
          style={{
            left: b.left,
            bottom: rising ? "-15%" : idx % 2 === 0 ? "18%" : "58%",
          }}
          initial={rising ? { y: 0, opacity: 0.9 } : { y: 0, opacity: 0.85 }}
          animate={
            prefersReduced
              ? { opacity: 0.7 }
              : rising
                ? {
                    y: ["0vh", "-125vh"],
                    x: [0, 12, -12, 8],
                    opacity: [0, 0.92, 0.92, 0],
                  }
                : {
                    y: [0, -16, 0],
                    x: [0, idx % 2 === 0 ? 6 : -6, 0],
                  }
          }
          transition={
            rising
              ? {
                  duration: 6.5 + idx * 0.7,
                  delay: b.delay * 0.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }
              : {
                  duration: 4.8 + idx * 0.5,
                  delay: b.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <svg
            width={b.size}
            height={b.size * 1.65}
            viewBox="0 0 50 86"
            fill="none"
          >
            <ellipse
              cx="25"
              cy="28"
              rx="20"
              ry="24"
              fill={b.color}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <ellipse
              cx="18"
              cy="20"
              rx="4.5"
              ry="8"
              fill="#FFFFFF"
              opacity="0.55"
              transform="rotate(-18 18 20)"
            />
            <polygon points="22,52 28,52 25,56" fill={b.color} />
            <path
              d="M25 56 Q21 68 27 78 T24 86"
              stroke="#D89AB6"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
