import { Service, computed, signal } from '@angular/core';
import { DRIVERS, FASTEST_LAP_POINT, POINTS, RACES, TEAMS, TRACKS } from './league-data';
import { Driver, Race, RaceResult, StandingRow, Team, TeamStandingRow, Track } from './models';

/** Statistika enega voznika v sezoni. */
export interface DriverStats {
  races: number;
  wins: number;
  podiums: number;
  points: number;
  bestLapMs: number | null;
  history: { race: Race; result: RaceResult }[];
}

/**
 * Hrani podatke lige in iz njih izračuna lestvice.
 * Zdaj dela s statičnimi podatki, kasneje bo klical REST API zaledja.
 */
@Service()
export class LeagueService {
  readonly teams = signal<Team[]>(TEAMS).asReadonly();
  readonly drivers = signal<Driver[]>(DRIVERS).asReadonly();
  readonly tracks = signal<Track[]>(TRACKS).asReadonly();

  private readonly racesState = signal<Race[]>(RACES);
  readonly races = this.racesState.asReadonly();

  readonly completedRaces = computed(() => this.races().filter((r) => r.status === 'koncana'));
  readonly upcomingRaces = computed(() => this.races().filter((r) => r.status !== 'koncana'));

  /** Lestvica vseh voznikov, razvrščena po točkah. */
  readonly standings = computed<StandingRow[]>(() => {
    const rows = this.drivers().map((driver) => {
      const stats = this.calcStats(driver.id, this.completedRaces());
      return {
        position: 0,
        driver,
        team: this.team(driver.teamId),
        races: stats.races,
        wins: stats.wins,
        podiums: stats.podiums,
        fastestLaps: this.completedRaces().filter((r) => this.fastestLapDriverId(r) === driver.id).length,
        points: stats.points,
        gap: 0,
      };
    });
    return rankRows(rows);
  });

  /** Lestvica ekip: seštevek točk obeh voznikov. */
  readonly teamStandings = computed<TeamStandingRow[]>(() => {
    const rows = this.teams().map((team) => {
      const members = this.standings().filter((s) => s.team.id === team.id);
      return {
        position: 0,
        team,
        drivers: members.map((m) => m.driver),
        wins: members.reduce((sum, m) => sum + m.wins, 0),
        points: members.reduce((sum, m) => sum + m.points, 0),
      };
    });
    return rows
      .sort((a, b) => b.points - a.points)
      .map((row, index) => ({ ...row, position: index + 1 }));
  });

  team(id: number): Team {
    return this.teams().find((t) => t.id === id) ?? this.teams()[0];
  }

  track(id: number): Track {
    return this.tracks().find((t) => t.id === id) ?? this.tracks()[0];
  }

  driver(id: number): Driver | undefined {
    return this.drivers().find((d) => d.id === id);
  }

  race(id: number): Race | undefined {
    return this.races().find((r) => r.id === id);
  }

  driverName(driver: Driver): string {
    return `${driver.firstName} ${driver.lastName}`;
  }

  fastestLapDriverId(race: Race): number | null {
    if (race.results.length === 0) {
      return null;
    }
    return race.results.reduce((best, r) => (r.bestLapMs < best.bestLapMs ? r : best)).driverId;
  }

  pointsFor(race: Race, result: RaceResult): number {
    const base = POINTS[result.position - 1] ?? 0;
    return base + (this.fastestLapDriverId(race) === result.driverId ? FASTEST_LAP_POINT : 0);
  }

  stats(driverId: number): DriverStats {
    return this.calcStats(driverId, this.completedRaces());
  }

  /** Prijava voznika na dirko. Vrne false, če je dirka polna ali zaprta. */
  register(raceId: number, driverId: number): boolean {
    const race = this.race(raceId);
    if (!race || race.status !== 'odprte' || race.registeredIds.length >= race.maxDrivers) {
      return false;
    }
    this.updateRace(raceId, (r) => ({ ...r, registeredIds: [...r.registeredIds, driverId] }));
    return true;
  }

  unregister(raceId: number, driverId: number): void {
    this.updateRace(raceId, (r) => ({ ...r, registeredIds: r.registeredIds.filter((id) => id !== driverId) }));
  }

  setRegistrationOpen(raceId: number, open: boolean): void {
    this.updateRace(raceId, (r) => (r.status === 'koncana' ? r : { ...r, status: open ? 'odprte' : 'zaprte' }));
  }

  /** Sodnik potrdi rezultate: dirka postane končana, lestvica se sama preračuna. */
  saveResults(raceId: number, results: RaceResult[]): void {
    this.updateRace(raceId, (r) => ({ ...r, status: 'koncana', results }));
  }

  private updateRace(raceId: number, change: (race: Race) => Race): void {
    this.racesState.update((races) => races.map((r) => (r.id === raceId ? change(r) : r)));
  }

  private calcStats(driverId: number, races: Race[]): DriverStats {
    const history = races
      .map((race) => ({ race, result: race.results.find((r) => r.driverId === driverId) }))
      .filter((h): h is { race: Race; result: RaceResult } => h.result !== undefined);
    const laps = history.map((h) => h.result.bestLapMs);
    return {
      races: history.length,
      wins: history.filter((h) => h.result.position === 1).length,
      podiums: history.filter((h) => h.result.position <= 3).length,
      points: history.reduce((sum, h) => sum + this.pointsFor(h.race, h.result), 0),
      bestLapMs: laps.length ? Math.min(...laps) : null,
      history,
    };
  }
}

/** Razvrsti vrstice po točkah (pri enakih točkah odločajo zmage) in izračuna zaostanek. */
export function rankRows(rows: StandingRow[]): StandingRow[] {
  const sorted = [...rows].sort((a, b) => b.points - a.points || b.wins - a.wins);
  const leaderPoints = sorted[0]?.points ?? 0;
  return sorted.map((row, index) => ({ ...row, position: index + 1, gap: row.points - leaderPoints }));
}
