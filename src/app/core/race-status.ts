import { BadgeTone } from '../shared/status-badge';
import { Race } from './models';

/** Slovenska množina: 1 mesto, 2 mesti, 3 mesta, 5 mest. */
export function plural(n: number, forms: [string, string, string, string]): string {
  const mod = n % 100;
  if (mod === 1) return forms[0];
  if (mod === 2) return forms[1];
  if (mod === 3 || mod === 4) return forms[2];
  return forms[3];
}

export function freeSpots(race: Race): number {
  return Math.max(0, race.maxDrivers - race.registeredIds.length);
}

/** Besedilo in barva oznake stanja dirke. */
export function raceBadge(race: Race): { label: string; tone: BadgeTone } {
  if (race.status === 'koncana') {
    return { label: 'Končano', tone: 'neutral' };
  }
  if (race.status === 'zaprte') {
    return { label: 'Prijave še niso odprte', tone: 'neutral' };
  }
  const free = freeSpots(race);
  if (free === 0) {
    return { label: 'Polno – čakalna vrsta', tone: 'danger' };
  }
  if (free <= 2) {
    return { label: `Še ${free} ${plural(free, ['prosto mesto', 'prosti mesti', 'prosta mesta', 'prostih mest'])}`, tone: 'warning' };
  }
  return { label: 'Prijave odprte', tone: 'success' };
}

/** Delež zasedenosti (0–100) in CSS razred za barvo vrstice napredka. */
export function capacity(race: Race): { percent: number; barClass: string } {
  const percent = Math.round((race.registeredIds.length / race.maxDrivers) * 100);
  const barClass = percent >= 100 ? 'bar-full' : percent >= 85 ? 'bar-warn' : '';
  return { percent, barClass };
}
