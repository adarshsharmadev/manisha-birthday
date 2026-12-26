"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";
import type { ParticleBurstType } from "@/components/effects/ParticleCanvas";

interface EnvelopeSceneProps {
  onNext: () => void;
  onBurst: (
    type: ParticleBurstType,
    options?: { x?: number; y?: number; count?: number }
  ) => void;
  onStartMusic: () => Promise<void>;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

export function EnvelopeScene({
  onNext,
  onBurst,
  onStartMusic,
  onChime,
}: EnvelopeSceneProps) {
  const [stage, setStage] = useState<"closed" | "opening" | "burst">("closed");
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const handleOpen = () => {
    if (stage !== "closed") return;
    setStage("opening");
    onChime("wish");
    // Start birthday music on this explicit user tap so it flows seamlessly into Scene 3
    void onStartMusic();

    const t1 = setTimeout(() => {
      onBurst("hearts", { count: 40 });
      onBurst("stars", { count: 28 });
    }, 450);

    const t2 = setTimeout(() => {
      setStage("burst");
    }, 950);

    const t3 = setTimeout(() => {
      onNext();
    }, 1500);

    timersRef.current.push(t1, t2, t3);
  };

  const isOpen = stage !== "closed";

  return (
    <SceneContainer sceneKey="envelope">
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center gap-5">
        {/* Teddy bear delivering the envelope */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="-mb-4"
        >
          <TeddyBear pose="envelope" size="sm" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-2xl sm:text-3xl font-semibold text-[#5c2a42] leading-snug px-2"
        >
          Someone has prepared something special for you...
        </motion.p>

        {/* 3D Pastel Pink Envelope */}
        <motion.div
          className="relative my-2 perspective-1000"
          animate={
            isOpen
              ? { y: 0, scale: 1.04 }
              : { y: [0, -8, 0] }
          }
          transition={
            isOpen
              ? { duration: 0.4 }
              : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          {/* Ambient glow behind envelope */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[#ffc1d9]/50 blur-2xl"
          />

          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpen}
            aria-label="Open birthday envelope"
            className="relative block w-64 h-44 sm:w-72 sm:h-48 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e55b8f] rounded-2xl"
          >
            {/* Envelope back */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ffd2e4] to-[#f7a8c8] shadow-[0_18px_40px_rgba(229,91,143,0.28)] border border-white/80" />

            {/* Letter peeking out */}
            <motion.div
              className="absolute left-4 right-4 top-3 bottom-3 rounded-xl bg-[#fffafc] border border-[#ffd8e7] shadow-md flex flex-col items-center justify-center p-3"
              initial={{ y: 0 }}
              animate={isOpen ? { y: -74, scale: 1.03 } : { y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Sparkles className="h-5 w-5 text-[#f5b95d] mb-1" />
              <span className="font-script text-2xl text-[#d94682]">
                For You ❤️
              </span>
              <span className="mt-1 h-1 w-16 rounded-full bg-[#ffe4ef]" />
              <span className="mt-1.5 h-1 w-12 rounded-full bg-[#ffe4ef]" />
            </motion.div>

            {/* Envelope front pocket */}
            <div
              className="absolute inset-x-0 bottom-0 h-[62%] rounded-b-2xl bg-gradient-to-t from-[#ffb3d1] to-[#ffcbe0] border-t border-white/60 z-10"
              style={{
                clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)",
              }}
            />

            {/* 3D Animated Top Flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[56%] origin-top preserve-3d z-20"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: isOpen ? -175 : 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="w-full h-full rounded-t-2xl bg-gradient-to-b from-[#ffbfd9] to-[#ff9ec7] border-b border-white/70 shadow-sm"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />
            </motion.div>

            {/* Golden Heart Wax Seal */}
            <motion.div
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe29f] via-[#f5b95d] to-[#d99335] shadow-[0_6px_16px_rgba(217,147,53,0.45)] border-2 border-[#fff4d6]"
              animate={
                isOpen
                  ? { scale: 0, opacity: 0, rotate: 20 }
                  : { scale: [1, 1.08, 1] }
              }
              transition={
                isOpen
                  ? { duration: 0.3 }
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#FFF8EB"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          </button>
        </motion.div>

        {/* Open Surprise Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <MagicalButton
            size="lg"
            pulse={!isOpen}
            disabled={isOpen}
            onClick={handleOpen}
            data-testid="open-surprise-btn"
          >
            {isOpen ? "Opening Your Surprise... ✨" : "Open Your Surprise 💌"}
          </MagicalButton>
        </motion.div>
      </div>

      {/* Magical golden-white light burst transition */}
      <AnimatePresence>
        {stage === "burst" && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: 18, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-50 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #ffffff 0%, #fff4d6 45%, rgba(255,193,217,0.8) 80%, transparent 100%)",
            }}
          />
        )}
      </AnimatePresence>
    </SceneContainer>
  );
}
