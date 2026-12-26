"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export type TeddyPose =
  | "cloud"
  | "envelope"
  | "balloons"
  | "cake"
  | "heart"
  | "gift";

interface TeddyBearProps {
  pose?: TeddyPose;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "w-24 h-24 sm:w-28 sm:h-28",
  md: "w-32 h-32 sm:w-40 sm:h-40",
  lg: "w-40 h-40 sm:w-48 sm:h-48",
};

/**
 * Recurring pastel-pink plush teddy bear character that appears across all 7 scenes
 * so Manisha sees her cute little companion guiding her through Wonderland.
 */
export function TeddyBear({
  pose = "heart",
  size = "md",
  className = "",
}: TeddyBearProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none pointer-events-none ${sizeMap[size]} ${className}`}
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -7, 0],
              rotate: [-1.2, 1.2, -1.2],
            }
      }
      transition={{
        duration: 4.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_18px_rgba(229,91,143,0.22)]"
      >
        <defs>
          <radialGradient id="teddyFur" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FBE6DC" />
            <stop offset="60%" stopColor="#EAC1B0" />
            <stop offset="100%" stopColor="#D6A18E" />
          </radialGradient>
          <radialGradient id="teddyEarInner" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFD6E7" />
            <stop offset="100%" stopColor="#F5A8C7" />
          </radialGradient>
          <radialGradient id="teddyMuzzle" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFF9F6" />
            <stop offset="100%" stopColor="#F7DFD5" />
          </radialGradient>
          <linearGradient id="teddyHeart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF9AC2" />
            <stop offset="100%" stopColor="#E55B8F" />
          </linearGradient>
          <linearGradient id="partyHat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF9AC2" />
            <stop offset="50%" stopColor="#E8D7FF" />
            <stop offset="100%" stopColor="#F5B95D" />
          </linearGradient>
        </defs>

        {/* Fluffy cloud underneath for Scene 1 */}
        {pose === "cloud" && (
          <g opacity="0.96">
            <ellipse cx="100" cy="186" rx="76" ry="20" fill="#FFFFFF" />
            <circle cx="54" cy="176" r="24" fill="#FFFFFF" />
            <circle cx="88" cy="168" r="28" fill="#FFFAFC" />
            <circle cx="124" cy="170" r="26" fill="#FFFFFF" />
            <circle cx="152" cy="178" r="20" fill="#FFF0F6" />
          </g>
        )}

        {/* Floating balloon in paw for Scene 3 */}
        {pose === "balloons" && (
          <g>
            <path
              d="M164 78 C160 108, 152 126, 145 142"
              stroke="#E5A2BE"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="166"
              cy="48"
              rx="22"
              ry="27"
              fill="#FF9AC2"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <ellipse
              cx="159"
              cy="39"
              rx="5"
              ry="9"
              fill="#FFFFFF"
              opacity="0.55"
              transform="rotate(-18 159 39)"
            />
            <polygon points="163,75 169,75 166,79" fill="#E55B8F" />
          </g>
        )}

        {/* Ears */}
        <circle cx="58" cy="56" r="24" fill="url(#teddyFur)" />
        <circle cx="58" cy="56" r="13" fill="url(#teddyEarInner)" />
        <circle cx="142" cy="56" r="24" fill="url(#teddyFur)" />
        <circle cx="142" cy="56" r="13" fill="url(#teddyEarInner)" />

        {/* Cute party hat for balloons or cake pose */}
        {(pose === "balloons" || pose === "cake") && (
          <g>
            <polygon
              points="100,8 78,44 122,44"
              fill="url(#partyHat)"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="100" cy="8" r="6" fill="#F5B95D" />
            <circle cx="94" cy="28" r="2.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="107" cy="34" r="2.5" fill="#FFFFFF" opacity="0.9" />
          </g>
        )}

        {/* Body */}
        <ellipse cx="100" cy="146" rx="44" ry="42" fill="url(#teddyFur)" />
        <ellipse cx="100" cy="149" rx="28" ry="27" fill="#FFF4F0" opacity="0.72" />

        {/* Feet */}
        <ellipse cx="70" cy="176" rx="18" ry="14" fill="url(#teddyFur)" />
        <ellipse cx="70" cy="176" rx="10" ry="7.5" fill="url(#teddyEarInner)" />
        <ellipse cx="130" cy="176" rx="18" ry="14" fill="url(#teddyFur)" />
        <ellipse cx="130" cy="176" rx="10" ry="7.5" fill="url(#teddyEarInner)" />

        {/* Head */}
        <circle cx="100" cy="86" r="46" fill="url(#teddyFur)" />

        {/* Pink bow on ear */}
        <g transform="translate(124, 42) rotate(18)">
          <ellipse cx="-8" cy="0" rx="9" ry="6" fill="#FF85B3" />
          <ellipse cx="8" cy="0" rx="9" ry="6" fill="#FF85B3" />
          <circle cx="0" cy="0" r="4" fill="#F5B95D" />
        </g>

        {/* Muzzle */}
        <ellipse cx="100" cy="98" rx="20" ry="15" fill="url(#teddyMuzzle)" />

        {/* Eyes with sparkle */}
        <circle cx="81" cy="80" r="5.5" fill="#4A2535" />
        <circle cx="79.2" cy="78" r="2" fill="#FFFFFF" />
        <circle cx="119" cy="80" r="5.5" fill="#4A2535" />
        <circle cx="117.2" cy="78" r="2" fill="#FFFFFF" />

        {/* Rosy Blush */}
        <ellipse cx="69" cy="92" rx="8" ry="5" fill="#FF9AC2" opacity="0.55" />
        <ellipse cx="131" cy="92" rx="8" ry="5" fill="#FF9AC2" opacity="0.55" />

        {/* Nose & Happy Smile */}
        <ellipse cx="100" cy="92" rx="6.5" ry="4.8" fill="#6B3A4D" />
        <path
          d="M93 100 Q100 106 107 100"
          stroke="#6B3A4D"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Paws */}
        <ellipse
          cx="62"
          cy="138"
          rx="15"
          ry="12"
          transform="rotate(-24 62 138)"
          fill="url(#teddyFur)"
        />
        <ellipse
          cx="138"
          cy="138"
          rx="15"
          ry="12"
          transform="rotate(24 138 138)"
          fill="url(#teddyFur)"
        />

        {/* Pose-specific held prop */}
        {(pose === "heart" || pose === "cloud" || pose === "cake") && (
          <path
            d="M100 164 C100 164 76 149 76 135 C76 127 83 122 90 122 C95 122 98.5 125 100 128 C101.5 125 105 122 110 122 C117 122 124 127 124 135 C124 149 100 164 100 164 Z"
            fill="url(#teddyHeart)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        )}

        {pose === "envelope" && (
          <g transform="translate(74, 125)">
            <rect
              x="0"
              y="0"
              width="52"
              height="35"
              rx="6"
              fill="#FFF5F9"
              stroke="#FF9AC2"
              strokeWidth="2"
            />
            <path
              d="M2 3 L26 21 L50 3"
              stroke="#FF9AC2"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="26" cy="20" r="5" fill="#F5B95D" />
          </g>
        )}

        {pose === "gift" && (
          <g transform="translate(78, 125)">
            <rect
              x="0"
              y="6"
              width="44"
              height="32"
              rx="6"
              fill="#FFC1D9"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <rect x="18" y="6" width="8" height="32" fill="#F5B95D" />
            <rect x="0" y="17" width="44" height="7" fill="#F5B95D" />
            <circle cx="17" cy="4" r="5" fill="#E55B8F" />
            <circle cx="27" cy="4" r="5" fill="#E55B8F" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
