"use client";

import React, { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { birthdayConfig } from "@/config/birthday";
import { SCENES, useSceneNavigation } from "@/hooks/useSceneNavigation";
import { useMusic } from "@/hooks/useMusic";
import {
  DreamyBackground,
  type BackgroundMood,
} from "@/components/animations/DreamyBackground";
import {
  ParticleCanvas,
  type ParticleBurstType,
  type ParticleCanvasHandle,
} from "@/components/effects/ParticleCanvas";
import { MusicControl } from "@/components/ui/MusicControl";
import { AudioPromptModal } from "@/components/ui/AudioPromptModal";
import { BirthdayCountdown } from "@/components/ui/BirthdayCountdown";
import { SecretMessageModal } from "@/components/ui/SecretMessageModal";
import { GiftBoxModal } from "@/components/ui/GiftBoxModal";
import { WelcomeScene } from "@/components/scenes/WelcomeScene";
import { EnvelopeScene } from "@/components/scenes/EnvelopeScene";
import { BirthdayRevealScene } from "@/components/scenes/BirthdayRevealScene";
import { CakeScene } from "@/components/scenes/CakeScene";
import { MemoriesScene } from "@/components/scenes/MemoriesScene";
import { LoveLetterScene } from "@/components/scenes/LoveLetterScene";
import { FinalScene } from "@/components/scenes/FinalScene";

export default function BirthdayWonderlandPage() {
  const nav = useSceneNavigation("welcome");
  const music = useMusic(birthdayConfig.backgroundMusic);
  const particleRef = useRef<ParticleCanvasHandle | null>(null);

  const [mood, setMood] = useState<BackgroundMood>("dreamy");
  const [partClouds, setPartClouds] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [audioPromptOpen, setAudioPromptOpen] = useState(true);

  const [showCountdown, setShowCountdown] = useState(() => {
    if (!birthdayConfig.countdown.enabled) return false;
    const diff =
      new Date(birthdayConfig.countdown.targetDate).getTime() - Date.now();
    return !Number.isNaN(diff) && diff > 0;
  });

  const handleBurst = useCallback(
    (
      type: ParticleBurstType,
      options?: { x?: number; y?: number; count?: number }
    ) => {
      particleRef.current?.burst(type, options);
    },
    []
  );

  const handleReplay = useCallback(() => {
    particleRef.current?.clear();
    setMood("dreamy");
    setPartClouds(false);
    setGiftOpen(false);
    setSecretOpen(false);
    nav.replay();
  }, [nav]);

  return (
    <main className="wonderland-viewport">
      {/* Persistent dreamy pastel sky & floating particles */}
      <DreamyBackground mood={mood} partClouds={partClouds} />

      {/* Single Canvas-based particle engine */}
      <ParticleCanvas ref={particleRef} />

      {/* Top-left minimal scene progress dots */}
      {!showCountdown && (
        <nav
          aria-label="Birthday story progress"
          className="fixed top-[calc(env(safe-area-inset-top,0px)+18px)] left-[calc(env(safe-area-inset-left,0px)+14px)] z-50 flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-2 shadow-sm border border-[#ffc1d9]/80 backdrop-blur-md"
        >
          {SCENES.map((scene) => {
            const isActive = scene.id === nav.currentScene;
            const isPassed = scene.index < nav.currentIndex;
            return (
              <span
                key={scene.id}
                aria-current={isActive ? "step" : undefined}
                title={scene.label}
                className={[
                  "block h-2 rounded-full transition-all duration-300",
                  isActive
                    ? "w-5 bg-[#e55b8f]"
                    : isPassed
                      ? "w-2 bg-[#ff9ac2]"
                      : "w-2 bg-[#f1d4e3]",
                ].join(" ")}
              />
            );
          })}
        </nav>
      )}

      {/* Persistent floating music control */}
      <MusicControl
        isPlaying={music.isPlaying}
        onToggle={() => void music.toggleMusic()}
      />

      {/* Optional Birthday Countdown or 7-Scene Wonderland */}
      {showCountdown ? (
        <BirthdayCountdown onComplete={() => setShowCountdown(false)} />
      ) : (
        <AnimatePresence mode="wait">
          {nav.currentScene === "welcome" && (
            <WelcomeScene
              key={`welcome-${nav.replayCount}`}
              onNext={nav.nextScene}
              onBurst={handleBurst}
              onPartClouds={setPartClouds}
              onChime={music.playChime}
            />
          )}

          {nav.currentScene === "envelope" && (
            <EnvelopeScene
              key={`envelope-${nav.replayCount}`}
              onNext={nav.nextScene}
              onBurst={handleBurst}
              onStartMusic={music.startMusic}
              onChime={music.playChime}
            />
          )}

          {nav.currentScene === "reveal" && (
            <BirthdayRevealScene
              key={`reveal-${nav.replayCount}`}
              onNext={nav.nextScene}
              onBurst={handleBurst}
              onMoodChange={setMood}
              onStartMusic={music.startMusic}
              onChime={music.playChime}
            />
          )}

          {nav.currentScene === "cake" && (
            <CakeScene
              key={`cake-${nav.replayCount}`}
              onNext={nav.nextScene}
              onBurst={handleBurst}
              onChime={music.playChime}
            />
          )}

          {nav.currentScene === "memories" && (
            <MemoriesScene
              key={`memories-${nav.replayCount}`}
              onNext={nav.nextScene}
              onChime={music.playChime}
            />
          )}

          {nav.currentScene === "letter" && (
            <LoveLetterScene
              key={`letter-${nav.replayCount}`}
              onNext={nav.nextScene}
              onOpenSecret={() => setSecretOpen(true)}
            />
          )}

          {nav.currentScene === "final" && (
            <FinalScene
              key={`final-${nav.replayCount}`}
              onReplay={handleReplay}
              onBurst={handleBurst}
              onMoodChange={setMood}
              onChime={music.playChime}
              onOpenGift={() => setGiftOpen(true)}
            />
          )}
        </AnimatePresence>
      )}

      {/* Initial Audio Permission Popup so music starts immediately on tap */}
      <AudioPromptModal
        open={!showCountdown && audioPromptOpen}
        onEnableMusic={() => {
          setAudioPromptOpen(false);
          void music.startMusic();
        }}
        onContinueMuted={() => setAudioPromptOpen(false)}
      />

      {/* Secret Message Modal (Feature #3) */}
      <SecretMessageModal
        open={secretOpen}
        onClose={() => setSecretOpen(false)}
        onBurst={handleBurst}
        onChime={music.playChime}
      />

      {/* Hidden Gift Box Modal (Feature #5) */}
      <GiftBoxModal
        open={giftOpen}
        onClose={() => setGiftOpen(false)}
        onBurst={handleBurst}
        onChime={music.playChime}
      />
    </main>
  );
}
