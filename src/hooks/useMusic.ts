"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface MusicController {
  isPlaying: boolean;
  isAvailable: boolean;
  isMuted: boolean;
  mode: "audio" | "musicbox";
  startMusic: () => Promise<void>;
  toggleMusic: () => Promise<void>;
  pauseMusic: () => void;
  playChime: (type?: "sparkle" | "pop" | "wish") => void;
}

// Gentle Happy Birthday melody in Hz (C major / pastel music-box register)
const BIRTHDAY_MELODY: Array<{ freq: number; beats: number }> = [
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 523.25, beats: 1 }, // C5
  { freq: 698.46, beats: 1 }, // F5
  { freq: 659.25, beats: 2 }, // E5
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 523.25, beats: 1 }, // C5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 698.46, beats: 2 }, // F5
  { freq: 523.25, beats: 0.75 }, // C5
  { freq: 523.25, beats: 0.25 }, // C5
  { freq: 1046.5, beats: 1 }, // C6
  { freq: 880.0, beats: 1 }, // A5
  { freq: 698.46, beats: 1 }, // F5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 587.33, beats: 2 }, // D5
  { freq: 932.33, beats: 0.75 }, // Bb5
  { freq: 932.33, beats: 0.25 }, // Bb5
  { freq: 880.0, beats: 1 }, // A5
  { freq: 698.46, beats: 1 }, // F5
  { freq: 783.99, beats: 1 }, // G5
  { freq: 698.46, beats: 2.5 }, // F5
];

export function useMusic(src: string): MusicController {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mode, setMode] = useState<"audio" | "musicbox">("audio");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioFailedRef = useRef(false);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Web Audio API music-box fallback refs
  const ctxRef = useRef<AudioContext | null>(null);
  const musicBoxTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteIndexRef = useRef(0);
  const playingRef = useRef(false);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, target: number, onComplete?: () => void) => {
      clearFade();
      const step = target > audio.volume ? 0.04 : -0.05;
      fadeIntervalRef.current = setInterval(() => {
        const next = Math.max(0, Math.min(1, audio.volume + step));
        audio.volume = next;
        if (
          (step > 0 && next >= target) ||
          (step < 0 && next <= target)
        ) {
          audio.volume = target;
          clearFade();
          onComplete?.();
        }
      }, 40);
    },
    [clearFade]
  );

  const stopMusicBox = useCallback(() => {
    if (musicBoxTimerRef.current) {
      clearTimeout(musicBoxTimerRef.current);
      musicBoxTimerRef.current = null;
    }
  }, []);

  const scheduleNextMusicBoxNote = useCallback(() => {
    if (!playingRef.current) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const note = BIRTHDAY_MELODY[noteIndexRef.current % BIRTHDAY_MELODY.length];
    noteIndexRef.current = (noteIndexRef.current + 1) % BIRTHDAY_MELODY.length;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(note.freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(note.freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + note.beats * 0.55);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + note.beats * 0.58);
    harmonic.stop(now + note.beats * 0.58);

    const ms = note.beats * 480;
    musicBoxTimerRef.current = setTimeout(scheduleNextMusicBoxNote, ms);
  }, [getAudioContext]);

  // Initialize single Audio element once (never duplicates across scenes or replays)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = 0;

    const handleError = () => {
      audioFailedRef.current = true;
      setMode("musicbox");
    };

    audio.addEventListener("error", handleError);
    audioRef.current = audio;

    return () => {
      clearFade();
      stopMusicBox();
      playingRef.current = false;
      audio.removeEventListener("error", handleError);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [src, clearFade, stopMusicBox]);

  const startMusicBox = useCallback(() => {
    stopMusicBox();
    playingRef.current = true;
    setMode("musicbox");
    setIsPlaying(true);
    setIsMuted(false);
    scheduleNextMusicBoxNote();
  }, [scheduleNextMusicBoxNote, stopMusicBox]);

  const startMusic = useCallback(async () => {
    if (playingRef.current) return;

    const audio = audioRef.current;
    if (audio && !audioFailedRef.current) {
      try {
        audio.volume = 0;
        await audio.play();
        playingRef.current = true;
        setMode("audio");
        setIsPlaying(true);
        setIsMuted(false);
        fadeVolume(audio, 0.45);
        return;
      } catch {
        audioFailedRef.current = true;
      }
    }

    // Graceful fallback: dreamy Web Audio music-box lullaby
    startMusicBox();
  }, [fadeVolume, startMusicBox]);

  const pauseMusic = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    setIsMuted(true);
    stopMusicBox();

    const audio = audioRef.current;
    if (audio && !audio.paused) {
      fadeVolume(audio, 0, () => {
        audio.pause();
      });
    }
  }, [fadeVolume, stopMusicBox]);

  const toggleMusic = useCallback(async () => {
    if (playingRef.current) {
      pauseMusic();
    } else {
      await startMusic();
    }
  }, [pauseMusic, startMusic]);

  const playChime = useCallback(
    (type: "sparkle" | "pop" | "wish" = "sparkle") => {
      const ctx = getAudioContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const notes =
          type === "wish"
            ? [659.25, 783.99, 1046.5, 1318.5]
            : type === "pop"
              ? [523.25, 659.25]
              : [783.99, 987.77, 1174.66];

        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const startAt = now + idx * 0.065;
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, startAt);
          gain.gain.setValueAtTime(0.001, startAt);
          gain.gain.exponentialRampToValueAtTime(0.06, startAt + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startAt);
          osc.stop(startAt + 0.38);
        });
      } catch {
        // Ignore Web Audio errors on restricted devices
      }
    },
    [getAudioContext]
  );

  return {
    isPlaying,
    isAvailable: true,
    isMuted,
    mode,
    startMusic,
    toggleMusic,
    pauseMusic,
    playChime,
  };
}
