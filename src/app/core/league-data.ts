import { Driver, Race, RaceResult, Team, Track, User } from './models';

// Statični podatki lige. V končni različici jih bo vračalo zaledje (Node.js) iz podatkovne baze.
// Vsa imena so izmišljena.

export const TEAMS: Team[] = [
  { id: 1, name: 'Drava Motorsport', color: '#5b8cff' },
  { id: 2, name: 'Apex Racing', color: '#3ddc84' },
  { id: 3, name: 'Pit Stop Crew', color: '#ff8a3d' },
  { id: 4, name: 'Vrtinec', color: '#ff4fa3' },
  { id: 5, name: 'Turbo Štajerska', color: '#ffcc33' },
  { id: 6, name: 'Nitro Kurenti', color: '#2ad4d4' },
];

export const DRIVERS: Driver[] = [
  { id: 1, firstName: 'Luka', lastName: 'Petrovič', number: 27, teamId: 1, driverClass: 'Senior', memberSince: 2025 },
  { id: 2, firstName: 'Nik', lastName: 'Kmetec', number: 11, teamId: 2, driverClass: 'Senior', memberSince: 2024 },
  { id: 3, firstName: 'Ana', lastName: 'Zorec', number: 8, teamId: 1, driverClass: 'Junior', memberSince: 2025 },
  { id: 4, firstName: 'Tim', lastName: 'Horvat', number: 44, teamId: 3, driverClass: 'Senior', memberSince: 2023 },
  { id: 5, firstName: 'Eva', lastName: 'Kos', number: 3, teamId: 4, driverClass: 'Junior', memberSince: 2026 },
  { id: 6, firstName: 'Jan', lastName: 'Bezjak', number: 17, teamId: 5, driverClass: 'Senior', memberSince: 2024 },
  { id: 7, firstName: 'Maja', lastName: 'Lah', number: 21, teamId: 6, driverClass: 'Junior', memberSince: 2025 },
  { id: 8, firstName: 'Žan', lastName: 'Vidovič', number: 9, teamId: 2, driverClass: 'Senior', memberSince: 2026 },
  { id: 9, firstName: 'Sara', lastName: 'Potočnik', number: 33, teamId: 3, driverClass: 'Junior', memberSince: 2025 },
  { id: 10, firstName: 'Matic', lastName: 'Golob', number: 5, teamId: 5, driverClass: 'Senior', memberSince: 2023 },
  { id: 11, firstName: 'Nejc', lastName: 'Turk', number: 71, teamId: 6, driverClass: 'Senior', memberSince: 2024 },
  { id: 12, firstName: 'Lana', lastName: 'Kralj', number: 14, teamId: 4, driverClass: 'Junior', memberSince: 2026 },
];

export const TRACKS: Track[] = [
  {
    id: 1,
    name: 'Proga Ptuj',
    city: 'Ptuj',
    lengthM: 1050,
    outline: 'M20 60 C20 20, 60 15, 80 30 S120 55, 140 30 S185 15, 180 50 S120 72, 90 62 S20 75, 20 60Z',
  },
  {
    id: 2,
    name: 'Proga Maribor',
    city: 'Maribor',
    lengthM: 1230,
    outline: 'M25 50 L60 18 L120 22 L130 45 L175 40 L170 65 L60 68 Z',
  },
  {
    id: 3,
    name: 'Proga Novo mesto',
    city: 'Novo mesto',
    lengthM: 1100,
    outline: 'M30 40 C30 15, 90 15, 100 35 C110 55, 170 15, 175 40 C180 65, 30 70, 30 40Z',
  },
  {
    id: 4,
    name: 'Proga Celje',
    city: 'Celje',
    lengthM: 980,
    outline: 'M20 40 L50 14 L150 14 L180 40 L150 66 L110 66 L100 46 L90 66 L50 66 Z',
  },
  {
    id: 5,
    name: 'Proga Ljubljana',
    city: 'Ljubljana',
    lengthM: 1320,
    outline: 'M20 55 C25 20, 70 10, 95 30 C110 42, 120 18, 150 15 C185 12, 190 55, 160 62 C130 70, 100 50, 80 62 C60 74, 18 75, 20 55Z',
  },
];

/**
 * Pripravi rezultate dirke iz vrstnega reda voznikov.
 * Časi so izmišljeni, a ponovljivi (vedno enaki).
 */
function buildResults(
  order: number[],
  baseLapMs: number,
  fastestId: number,
  penalties: Record<number, { s: number; reason: string }> = {},
): RaceResult[] {
  const raw = order.map((driverId, index) => {
    const penalty = penalties[driverId];
    const bestLapMs = driverId === fastestId ? baseLapMs : baseLapMs + 140 + index * 85 + ((driverId * 37) % 110);
    const gapMs = index === 0 ? 0 : index * 1150 + ((driverId * 53) % 400) + (penalty ? penalty.s * 1000 : 0);
    return { driverId, bestLapMs, gapMs, penaltyS: penalty?.s ?? 0, penaltyReason: penalty?.reason };
  });
  // Kazen prišteje čas, zato se vrstni red po kazni lahko spremeni.
  return raw.sort((a, b) => a.gapMs - b.gapMs).map((r, index) => ({ ...r, position: index + 1 }));
}

export const RACES: Race[] = [
  {
    id: 1,
    round: 1,
    name: 'VN Ptuja',
    trackId: 1,
    date: '2026-10-04T10:00',
    maxDrivers: 20,
    registeredIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    status: 'koncana',
    results: buildResults([1, 3, 2, 4, 6, 5, 8, 10, 9, 7, 11, 12], 42318, 1),
  },
  {
    id: 2,
    round: 2,
    name: 'VN Maribora',
    trackId: 2,
    date: '2026-10-25T14:00',
    maxDrivers: 20,
    registeredIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    status: 'koncana',
    results: buildResults([2, 1, 4, 3, 8, 6, 10, 5, 7, 9, 12, 11], 47512, 2),
  },
  {
    id: 3,
    round: 3,
    name: 'VN Novega mesta',
    trackId: 3,
    date: '2026-11-15T10:00',
    maxDrivers: 20,
    registeredIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    status: 'koncana',
    results: buildResults([1, 2, 3, 6, 4, 8, 5, 7, 10, 11, 9, 12], 44207, 3),
  },
  {
    id: 4,
    round: 4,
    name: 'VN Celja',
    trackId: 4,
    date: '2026-12-06T13:00',
    maxDrivers: 24,
    registeredIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    status: 'koncana',
    results: buildResults([1, 3, 2, 4, 8, 6, 5, 10, 9, 7, 11, 12], 41902, 1, {
      2: { s: 5, reason: 'rezanje zavoja' },
    }),
  },
  {
    id: 5,
    round: 5,
    name: 'VN Ljubljane',
    trackId: 5,
    date: '2026-12-20T10:00',
    maxDrivers: 16,
    registeredIds: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    status: 'odprte',
    results: [],
  },
  {
    id: 6,
    round: 6,
    name: 'Novoletna VN Ptuja',
    trackId: 1,
    date: '2027-01-17T10:00',
    maxDrivers: 12,
    registeredIds: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    status: 'odprte',
    results: [],
  },
  {
    id: 7,
    round: 7,
    name: 'VN Maribora II',
    trackId: 2,
    date: '2027-02-07T14:00',
    maxDrivers: 20,
    registeredIds: [],
    status: 'zaprte',
    results: [],
  },
  {
    id: 8,
    round: 8,
    name: 'Veliki finale',
    trackId: 4,
    date: '2027-03-07T13:00',
    maxDrivers: 24,
    registeredIds: [],
    status: 'zaprte',
    results: [],
  },
];

/** Demo uporabniki za preizkus vlog (prave prijave še ni). */
export const DEMO_USERS: User[] = [
  { id: 1, name: 'Luka Petrovič', email: 'luka@kartliga.si', role: 'voznik', driverId: 1 },
  { id: 2, name: 'Marko Kovač', email: 'sodnik@kartliga.si', role: 'sodnik' },
  { id: 3, name: 'Petra Novak', email: 'admin@kartliga.si', role: 'admin' },
];

/** Točke po mestih; najhitrejši krog prinese še 1 točko. */
export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
export const FASTEST_LAP_POINT = 1;
