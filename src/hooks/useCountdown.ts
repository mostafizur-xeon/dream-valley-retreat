"use client";

import { useEffect, useState } from "react";

export default function useCountdown(initialSeconds: number = 30) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  function resetCountdown() {
    setSeconds(initialSeconds);
  }

  return {
    seconds,
    isActive: seconds > 0,
    resetCountdown,
  };
}
