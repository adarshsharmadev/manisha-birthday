"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Sparkles,
  X,
} from "lucide-react";
import { birthdayConfig, type MemoryPhoto } from "@/config/birthday";
import { SceneContainer } from "@/components/ui/SceneContainer";
import { MagicalButton } from "@/components/ui/MagicalButton";
import { TeddyBear } from "@/components/ui/TeddyBear";

interface MemoriesSceneProps {
  onNext: () => void;
  onChime: (type?: "sparkle" | "pop" | "wish") => void;
}

const SWIPE_THRESHOLD = 45;

export function MemoriesScene({ onNext, onChime }: MemoriesSceneProps) {
  const photos = birthdayConfig.photographs;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expandedPhoto, setExpandedPhoto] = useState<MemoryPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentPhoto = photos[index];

  const paginate = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + photos.length) % photos.length);
    onChime("pop");
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      paginate(-1);
    }
  };

  const rotation = index % 2 === 0 ? -1.8 : 1.8;

  return (
    <SceneContainer sceneKey="memories">
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center gap-3 sm:gap-4">
        {/* Scrapbook Header */}
        <div className="space-y-1 px-2">
          <div className="flex items-center justify-center gap-2">
            <TeddyBear pose="heart" size="sm" className="!w-14 !h-14" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#5c2a42] text-glow-pink text-left leading-tight">
              Some of My Favourite Moments ❤️
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#8a5670]">
            Every picture holds a little memory that I never want to forget.
          </p>
        </div>

        {/* Polaroid Card Stack with Swipe Support */}
        <div className="relative flex w-full items-center justify-center py-1">
          {/* Decorative stacked polaroid shadow behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[262px] sm:w-[292px] h-[335px] sm:h-[365px] rounded-2xl bg-white/65 border border-[#ffd6e7] shadow-md rotate-[4deg]"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPhoto.id}
              custom={direction}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={handleDragEnd}
              initial={{
                opacity: 0,
                x: direction > 0 ? 70 : -70,
                rotate: direction > 0 ? 5 : -5,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                x: 0,
                rotate: rotation,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: direction > 0 ? -70 : 70,
                rotate: direction > 0 ? -5 : 5,
                scale: 0.94,
              }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[264px] sm:w-[296px] rounded-2xl bg-[#fffafc] p-3 pb-4 shadow-[0_18px_40px_rgba(229,91,143,0.22)] border-2 border-white cursor-grab active:cursor-grabbing select-none"
              data-testid="polaroid-card"
            >
              {/* Cute pastel tape at top */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 rounded-sm bg-[#ffd6e7]/80 border border-white/70 rotate-[-2deg] shadow-xs"
              />

              {/* Photo container (object-top/20% keeps faces uncropped) */}
              <button
                type="button"
                onClick={() => setExpandedPhoto(currentPhoto)}
                aria-label={`Expand photo: ${currentPhoto.caption}`}
                data-testid="expand-photo-btn"
                className="group relative block w-full aspect-[4/4.3] overflow-hidden rounded-xl bg-[#ffe4ef] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e55b8f]"
              >
                {failedImages[currentPhoto.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-[#c94a80]">
                    <Heart className="h-10 w-10 fill-[#ffc1d9]" />
                    <span className="text-xs font-semibold">
                      Sweet Memory #{index + 1}
                    </span>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [currentPhoto.id]: true,
                      }))
                    }
                    draggable={false}
                    className="h-full w-full object-cover object-[center_20%] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}

                <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#d94682] shadow-sm backdrop-blur-xs">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* Polaroid Caption */}
              <div className="mt-3 px-1 text-center">
                <p
                  data-testid="polaroid-caption"
                  className="font-script text-xl sm:text-2xl text-[#6b2d4b] leading-snug"
                >
                  {currentPhoto.caption}
                </p>
                {currentPhoto.date && (
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#b97797]">
                    {currentPhoto.date} • {index + 1} / {photos.length}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center justify-center gap-4">
          <MagicalButton
            variant="secondary"
            size="sm"
            onClick={() => paginate(-1)}
            aria-label="Previous memory"
            data-testid="prev-photo-btn"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </MagicalButton>

          <span className="text-xs font-semibold text-[#8a5670]">
            Swipe or tap photo ✨
          </span>

          <MagicalButton
            variant="secondary"
            size="sm"
            onClick={() => paginate(1)}
            aria-label="Next memory"
            data-testid="next-photo-btn"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </MagicalButton>
        </div>

        {/* Proceed to Love Letter */}
        <div className="pt-0.5">
          <MagicalButton
            size="md"
            pulse
            onClick={onNext}
            data-testid="memories-next-btn"
          >
            Read My Letter 💌
          </MagicalButton>
        </div>
      </div>

      {/* Tap-to-Expand Full Photo Lightbox Modal */}
      <AnimatePresence>
        {expandedPhoto && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedPhoto(null)}
            data-testid="photo-lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3d172c]/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-[#fffafc] p-3.5 shadow-2xl border-2 border-white"
            >
              <button
                type="button"
                onClick={() => setExpandedPhoto(null)}
                aria-label="Close expanded photo"
                data-testid="close-lightbox-btn"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#6b2d4b] shadow-md cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#ffe4ef] flex items-center justify-center max-h-[64dvh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={expandedPhoto.src}
                  alt={expandedPhoto.caption}
                  className="max-h-[64dvh] w-full object-contain"
                />
              </div>

              <div className="pt-3 px-2 text-center space-y-1">
                <p className="font-script text-2xl text-[#6b2d4b]">
                  {expandedPhoto.caption}
                </p>
                {expandedPhoto.description && (
                  <p className="text-xs sm:text-sm text-[#8a5670]">
                    {expandedPhoto.description}
                  </p>
                )}
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e55b8f]">
                  <Sparkles className="h-3 w-3 text-[#f5b95d]" />
                  {expandedPhoto.date}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SceneContainer>
  );
}
