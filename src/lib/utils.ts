/** Tiny class combiner (clsx-style, no dependency). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function formatTime(ts: number): string {
  return new Date(ts).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function excerpt(text: string, len = 90): string {
  const clean = text.replace(/\*\*/g, '');
  return clean.length > len ? `${clean.slice(0, len)}…` : clean;
}
