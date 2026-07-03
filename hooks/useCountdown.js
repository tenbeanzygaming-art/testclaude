import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';

// Timer states: 'idle' -> not started (or freshly reset), 'running', 'paused', 'finished'
export function useCountdown(initialMinutes) {
  const [selectedMinutes, setSelectedMinutes] = useState(initialMinutes);
  const [status, setStatus] = useState('idle');
  const [displaySeconds, setDisplaySeconds] = useState(initialMinutes * 60);

  // The ground-truth countdown. This advances every real second regardless
  // of what the screen is currently showing.
  const actualSecondsRef = useRef(initialMinutes * 60);
  const totalSecondsRef = useRef(initialMinutes * 60);
  const intervalRef = useRef(null);

  // Smooth ring animation is allowed to move every second; only the digit
  // readout is throttled to 2-second steps.
  const ringProgress = useRef(new Animated.Value(1)).current;

  const clearTick = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const animateRingTo = useCallback(
    (fraction, durationMs) => {
      Animated.timing(ringProgress, {
        toValue: fraction,
        duration: durationMs,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    },
    [ringProgress]
  );

  const tick = useCallback(() => {
    const next = actualSecondsRef.current - 1;
    actualSecondsRef.current = next;

    if (next <= 0) {
      clearTick();
      actualSecondsRef.current = 0;
      setDisplaySeconds(0);
      animateRingTo(0, 1000);
      setStatus('finished');
      return;
    }

    animateRingTo(next / totalSecondsRef.current, 1000);

    // Ground truth ticks every second, but the visible number only
    // refreshes on even seconds-remaining, i.e. every 2 seconds.
    if (next % 2 === 0) {
      setDisplaySeconds(next);
    }
  }, [animateRingTo, clearTick]);

  const start = useCallback(() => {
    if (status === 'idle' || status === 'finished') {
      const total = selectedMinutes * 60;
      totalSecondsRef.current = total;
      actualSecondsRef.current = total;
      setDisplaySeconds(total);
      ringProgress.setValue(1);
    }
    clearTick();
    setStatus('running');
    intervalRef.current = setInterval(tick, 1000);
  }, [clearTick, ringProgress, selectedMinutes, status, tick]);

  const pause = useCallback(() => {
    clearTick();
    setStatus('paused');
  }, [clearTick]);

  const reset = useCallback(() => {
    clearTick();
    const total = selectedMinutes * 60;
    totalSecondsRef.current = total;
    actualSecondsRef.current = total;
    setDisplaySeconds(total);
    ringProgress.setValue(1);
    setStatus('idle');
  }, [clearTick, ringProgress, selectedMinutes]);

  // Keep the idle display in sync while the user is still spinning the picker.
  useEffect(() => {
    if (status === 'idle') {
      const total = selectedMinutes * 60;
      totalSecondsRef.current = total;
      actualSecondsRef.current = total;
      setDisplaySeconds(total);
      ringProgress.setValue(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMinutes]);

  useEffect(() => clearTick, [clearTick]);

  return {
    status,
    displaySeconds,
    ringProgress,
    selectedMinutes,
    setSelectedMinutes,
    start,
    pause,
    reset,
  };
}
