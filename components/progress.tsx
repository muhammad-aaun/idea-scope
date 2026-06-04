"use client";

import { useEffect, useState } from "react";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { Separator } from "./ui/separator";

// ✅ Custom hook
function useProgress(target: number, duration: number, fps: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const safeTarget = Number.isFinite(target) ? Math.max(0, target) : 0;
    const safeDuration =
      Number.isFinite(duration) && duration > 0 ? duration : 0;

    if (safeDuration === 0) {
      setValue(safeTarget);
      return;
    }

    let current = 0;
    const step = safeTarget / ((safeDuration / 1000) * fps);

    const interval = setInterval(() => {
      current += step;
      if (current >= safeTarget) {
        current = safeTarget;
        clearInterval(interval);
      }
      setValue(Math.floor(current));
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [target, duration, fps]);

  return value;
}

const Progress = ({ val }: { val: number }) => {
  const normalizedTarget = Number.isFinite(val) && val > 0 ? val : 0;
  const duration = normalizedTarget > 0 ? normalizedTarget * 100 : 0;
  const value = useProgress(normalizedTarget, duration, 120);

  return (
    <AnimatedCircularProgressBar
      value={value}
      gaugePrimaryColor="var(--color-primary)"
      gaugeSecondaryColor="var(--color-secondary)"
    />
  );
};

export default Progress;
