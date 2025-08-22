"use client";

import { useEffect, useState } from "react";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { Separator } from "./ui/separator";

// ✅ Custom hook
function useProgress(target: number, duration: number, fps: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = target / ((duration / 1000) * fps);

    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      setValue(Math.floor(current));
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [target, duration, fps]);

  return value;
}

const Progress = ({ val }: { val: number }) => {
  // duration depends on value (e.g., 100ms per unit)
  const value = useProgress(val, val * 100, 120);

  return (
    <AnimatedCircularProgressBar
      value={value}
      gaugePrimaryColor="var(--color-primary)"
      gaugeSecondaryColor="var(--color-secondary)"
    />
  );
};

export default Progress;
