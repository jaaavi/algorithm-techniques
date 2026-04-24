'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export type Speed = 0.5 | 1 | 1.5 | 2 | 3;

export interface StepRunnerControls {
  stepIdx:    number;
  totalSteps: number;
  isPlaying:  boolean;
  speed:      Speed;
  canPrev:    boolean;
  canNext:    boolean;
  play:       () => void;
  pause:      () => void;
  toggle:     () => void;
  prev:       () => void;
  next:       () => void;
  goTo:       (i: number) => void;
  restart:    () => void;
  setSpeed:   (s: Speed) => void;
}

const BASE_INTERVAL = 1400; // ms per step at speed 1x

export function useStepRunner(totalSteps: number): StepRunnerControls {
  const [stepIdx,   setStepIdx]   = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed,     setSpeed]     = useState<Speed>(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
  }, []);

  const scheduleNext = useCallback((currentIdx: number) => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      setStepIdx(prev => {
        if (prev >= totalSteps - 1) { setIsPlaying(false); return prev; }
        scheduleNext(prev + 1);
        return prev + 1;
      });
    }, Math.round(BASE_INTERVAL / speed));
  }, [clearTimer, speed, totalSteps]);

  useEffect(() => {
    if (isPlaying) scheduleNext(stepIdx);
    else clearTimer();
    return clearTimer;
  }, [isPlaying, speed]); // eslint-disable-line

  // Reset when totalSteps changes (new sequence)
  useEffect(() => {
    clearTimer();
    setStepIdx(0);
    setIsPlaying(false);
  }, [totalSteps]); // eslint-disable-line

  const play    = useCallback(() => setIsPlaying(true),  []);
  const pause   = useCallback(() => { clearTimer(); setIsPlaying(false); }, [clearTimer]);
  const toggle  = useCallback(() => setIsPlaying(p => !p), []);
  const prev    = useCallback(() => { pause(); setStepIdx(i => Math.max(0, i - 1)); }, [pause]);
  const next    = useCallback(() => { pause(); setStepIdx(i => Math.min(totalSteps - 1, i + 1)); }, [pause, totalSteps]);
  const goTo    = useCallback((i: number) => { pause(); setStepIdx(i); }, [pause]);
  const restart = useCallback(() => { pause(); setStepIdx(0); }, [pause]);
  const changeSpeed = useCallback((s: Speed) => setSpeed(s), []);

  return {
    stepIdx,
    totalSteps,
    isPlaying,
    speed,
    canPrev: stepIdx > 0,
    canNext: stepIdx < totalSteps - 1,
    play, pause, toggle, prev, next, goTo, restart,
    setSpeed: changeSpeed,
  };
}
