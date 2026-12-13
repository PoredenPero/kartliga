// Podatkovni model aplikacije. Enake tabele bo kasneje imela podatkovna baza (glej README, poglavje 5).

export type Role = 'voznik' | 'sodnik' | 'admin';

export type DriverClass = 'Junior' | 'Senior';

export type RaceStatus = 'odprte' | 'zaprte' | 'koncana';

export interface Team {
  id: number;
  name: string;
  /** Barva ekipe v obliki #rrggbb. */
  color: string;
}

export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  /** Startna številka na kartu. */
  number: number;
  teamId: number;
  driverClass: DriverClass;
  memberSince: number;
}

export interface Track {
  id: number;
  name: string;
  city: string;
  lengthM: number;
  /** SVG pot (viewBox 0 0 200 80) za obris proge. */
  outline: string;
}

export interface RaceResult {
  driverId: number;
  /** Končno mesto (že upoštevane kazni). */
  position: number;
  bestLapMs: number;
  /** Zaostanek za zmagovalcem v milisekundah. */
  gapMs: number;
  penaltyS: number;
  penaltyReason?: string;
}

export interface Race {
  id: number;
  round: number;
  name: string;
  trackId: number;
  /** Datum in ura v obliki ISO, npr. 2026-12-20T10:00. */
  date: string;
  maxDrivers: number;
  registeredIds: number[];
  status: RaceStatus;
  results: RaceResult[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  /** Če je uporabnik tudi voznik. */
  driverId?: number;
}

/** Vrstica lestvice prvenstva, izračunana iz rezultatov. */
export interface StandingRow {
  position: number;
  driver: Driver;
  team: Team;
  races: number;
  wins: number;
  podiums: number;
  fastestLaps: number;
  points: number;
  gap: number;
}

export interface TeamStandingRow {
  position: number;
  team: Team;
  drivers: Driver[];
  wins: number;
  points: number;
}
