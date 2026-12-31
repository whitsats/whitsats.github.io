// Only a deliberate flag click writes a key. Keep it in memory if storage is blocked.
const prefix = 'wblog-cleared:';
const temporary = new Map<string, boolean>();

export function isCleared(path: string) {
  if (temporary.has(path)) return temporary.get(path)!;
  try { return localStorage.getItem(prefix + path) === '1'; } catch { return false; }
}

export function markCleared(path: string, cleared: boolean) {
  try {
    if (cleared) localStorage.setItem(prefix + path, '1');
    else localStorage.removeItem(prefix + path);
    temporary.delete(path);
  } catch {
    temporary.set(path, cleared);
  }
}
