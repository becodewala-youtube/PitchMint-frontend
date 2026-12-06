import { useEffect, useRef, useState } from 'react';

interface NumberTickerProps {
  value: number;
  suffix?: string;
  className?: string;
  durationMs?: number;
}

/**
 * Smoothly animates numeric transitions on value updates while displaying
 * the exact target immediately on initial mount for crisp, test-safe reads.
 */
export const NumberTicker = ({
  value,
  suffix = '',
  className = '',
  durationMs = 450,
}: NumberTickerProps) => {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const previousValueRef = useRef<number>(value);

  useEffect(() => {
    const startVal = previousValueRef.current;
    if (startVal === value) {
      setDisplayValue(value);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      previousValueRef.current = value;
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startVal + (value - startVal) * eased);
      setDisplayValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        previousValueRef.current = value;
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs]);

  return (
    <span className={`tabular-nums ${className}`}>
      {displayValue}
      {suffix}
    </span>
  );
};

export default NumberTicker;
