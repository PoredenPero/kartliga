// Pomožne funkcije za prikaz časov in datumov v slovenski obliki.

/** 42318 → "42,318" */
export function formatLap(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const rest = String(ms % 1000).padStart(3, '0');
  return `${seconds},${rest}`;
}

/** 1204 → "+1,204", 0 → "–" */
export function formatGap(ms: number): string {
  return ms === 0 ? '–' : `+${formatLap(ms)}`;
}

/** "42,318" ali "42.318" → 42318; neveljaven vnos → null */
export function parseLap(text: string): number | null {
  const match = /^(\d{1,3})[,.](\d{1,3})$/.exec(text.trim());
  if (!match) {
    return null;
  }
  return Number(match[1]) * 1000 + Number(match[2].padEnd(3, '0'));
}

const dateFormat = new Intl.DateTimeFormat('sl-SI', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const shortFormat = new Intl.DateTimeFormat('sl-SI', { day: 'numeric', month: 'numeric', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('sl-SI', { hour: '2-digit', minute: '2-digit' });
const monthFormat = new Intl.DateTimeFormat('sl-SI', { month: 'short' });

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(iso));
}

export function formatShortDate(iso: string): string {
  return shortFormat.format(new Date(iso));
}

export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}

export function dayOfMonth(iso: string): string {
  return String(new Date(iso).getDate()).padStart(2, '0');
}

export function shortMonth(iso: string): string {
  return monthFormat.format(new Date(iso)).replace('.', '').toUpperCase();
}
