"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface SceneContainerProps {
  children: React.ReactNode;
  className?: string;
  sceneKey: string;
}

export function SceneContainer({
  children,
  className = "",
  sceneKey,
}: SceneContainerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      key={sceneKey}
      data-testid={`scene-${sceneKey}`}
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.97, y: 14 }
      }
      animate={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      exit={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.02, y: -12 }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "relative z-10 flex h-full w-full flex-col items-center justify-center px-4 py-14 sm:px-6 overflow-hidden",
        className,
      ].join(" ")}
    >
      {children}
    </motion.section>
  );
}
