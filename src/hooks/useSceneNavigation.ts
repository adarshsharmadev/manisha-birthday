"use client";

import { useCallback, useRef, useState } from "react";

export const SCENES = [
  { id: "welcome", label: "Welcome", index: 0 },
  { id: "envelope", label: "Envelope", index: 1 },
  { id: "reveal", label: "Birthday Reveal", index: 2 },
  { id: "cake", label: "Birthday Cake", index: 3 },
  { id: "memories", label: "Memories", index: 4 },
  { id: "letter", label: "Love Letter", index: 5 },
  { id: "final", label: "Final Surprise", index: 6 },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

export interface SceneNavigationState {
  currentScene: SceneId;
  currentIndex: number;
  totalScenes: number;
  direction: 1 | -1;
  isTransitioning: boolean;
  replayCount: number;
  goToScene: (scene: SceneId) => void;
  nextScene: () => void;
  prevScene: () => void;
  replay: () => void;
}

const TRANSITION_LOCK_MS = 550;

export function useSceneNavigation(
  initialScene: SceneId = "welcome"
): SceneNavigationState {
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const found = SCENES.findIndex((s) => s.id === initialScene);
    return found >= 0 ? found : 0;
  });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const lockRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerLock = useCallback(() => {
    lockRef.current = true;
    setIsTransitioning(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      lockRef.current = false;
      setIsTransitioning(false);
    }, TRANSITION_LOCK_MS);
  }, []);

  const goToScene = useCallback(
    (scene: SceneId) => {
      if (lockRef.current) return;
      const targetIndex = SCENES.findIndex((s) => s.id === scene);
      if (targetIndex < 0 || targetIndex === currentIndex) return;
      triggerLock();
      setDirection(targetIndex > currentIndex ? 1 : -1);
      setCurrentIndex(targetIndex);
    },
    [currentIndex, triggerLock]
  );

  const nextScene = useCallback(() => {
    if (lockRef.current) return;
    setCurrentIndex((prev) => {
      if (prev >= SCENES.length - 1) return prev;
      triggerLock();
      setDirection(1);
      return prev + 1;
    });
  }, [triggerLock]);

  const prevScene = useCallback(() => {
    if (lockRef.current) return;
    setCurrentIndex((prev) => {
      if (prev <= 0) return prev;
      triggerLock();
      setDirection(-1);
      return prev - 1;
    });
  }, [triggerLock]);

  const replay = useCallback(() => {
    if (lockRef.current) return;
    triggerLock();
    setDirection(-1);
    setCurrentIndex(0);
    setReplayCount((c) => c + 1);
  }, [triggerLock]);

  return {
    currentScene: SCENES[currentIndex].id,
    currentIndex,
    totalScenes: SCENES.length,
    direction,
    isTransitioning,
    replayCount,
    goToScene,
    nextScene,
    prevScene,
    replay,
  };
}
