import { useEffect, useMemo, useState } from 'react';
import { getTimeRemaining, isUnlocked } from '../utils/dateUnlock';

export function useUnlockCountdown() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(
    () => ({
      unlocked: isUnlocked(now),
      remaining: getTimeRemaining(now),
    }),
    [now],
  );
}
