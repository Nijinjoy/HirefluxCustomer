import { useCallback, useEffect, useState } from 'react';

export function useCountdown(durationSeconds: number) {
  const [endsAt, setEndsAt] = useState(
    () => Date.now() + durationSeconds * 1000,
  );
  const [remaining, setRemaining] = useState(durationSeconds);

  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(left);
      return left;
    };
    if (tick() === 0) {
      return;
    }
    const timer = setInterval(() => {
      if (tick() === 0) {
        clearInterval(timer);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [endsAt]);

  const restart = useCallback(() => {
    setEndsAt(Date.now() + durationSeconds * 1000);
    setRemaining(durationSeconds);
  }, [durationSeconds]);

  return { remaining, isDone: remaining === 0, restart };
}
