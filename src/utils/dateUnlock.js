export const UNLOCK_DATE = new Date('2026-05-21T00:00:00-03:00');

export function isUnlocked(now = new Date()) {
  return now.getTime() >= UNLOCK_DATE.getTime();
}

export function getTimeRemaining(now = new Date()) {
  const diff = Math.max(0, UNLOCK_DATE.getTime() - now.getTime());

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}
