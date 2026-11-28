const windows = new Map<string, { count: number; expiresAt: number }>();

export function isRateLimited(key: string, maximum: number, durationMs: number) {
  const now = Date.now();
  if (windows.size >= 4000) {
    for (const [candidate, window] of windows) {
      if (window.expiresAt <= now) windows.delete(candidate);
    }
  }
  const current = windows.get(key);
  if (!current || current.expiresAt <= now) {
    if (windows.size >= 5000) return true;
    windows.set(key, { count: 1, expiresAt: now + durationMs });
    return false;
  }
  if (current.count >= maximum) return true;
  current.count += 1;
  return false;
}
