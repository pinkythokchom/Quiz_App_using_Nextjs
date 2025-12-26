"use client";

import { useEffect, useRef, useState } from "react";

export default function Timer({ resetKey, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const onTimeUpRef = useRef(onTimeUp);

  // keep latest callback without retriggering timer
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  // reset ONLY when question changes
  useEffect(() => {
    setTimeLeft(60);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          setTimeout(() => {
            onTimeUpRef.current();
          }, 0);

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [resetKey]);

  return (
    <div
      className={`
        w-20 text-right font-mono text-sm
        transition-colors duration-300
        ${timeLeft <= 10 ? "text-red-600 animate-pulse" : "text-gray-600"}
      `}
    >
      ⏱ {timeLeft}s
    </div>
  );
}
