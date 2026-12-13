import { TestBed } from '@angular/core/testing';
import { formatLap, parseLap } from './format';
import { LeagueService } from './league.service';
import { plural } from './race-status';

describe('LeagueService', () => {
  let league: LeagueService;

  beforeEach(() => {
    league = TestBed.inject(LeagueService);
  });

  it('razvrsti lestvico po točkah od največ do najmanj', () => {
    const points = league.standings().map((s) => s.points);
    expect(points).toEqual([...points].sort((a, b) => b - a));
    expect(league.standings()[0].position).toBe(1);
  });

  it('za zmago da 25 točk in za najhitrejši krog še 1 točko', () => {
    const race = league.race(1)!;
    const winner = race.results.find((r) => r.position === 1)!;
    const fastest = league.fastestLapDriverId(race);
    expect(league.pointsFor(race, winner)).toBe(fastest === winner.driverId ? 26 : 25);
  });

  it('kazen premakne voznika nižje po zaostanku', () => {
    const gaps = league.race(4)!.results.map((r) => r.gapMs);
    expect(gaps).toEqual([...gaps].sort((a, b) => a - b));
  });

  it('prijavi voznika na odprto dirko in ga odjavi', () => {
    expect(league.register(5, 1)).toBe(true);
    expect(league.race(5)!.registeredIds).toContain(1);
    league.unregister(5, 1);
    expect(league.race(5)!.registeredIds).not.toContain(1);
  });

  it('ne dovoli prijave na zaprto dirko', () => {
    expect(league.register(7, 1)).toBe(false);
  });

  it('po potrditvi rezultatov je dirka končana in lestvica preračunana', () => {
    const before = league.completedRaces().length;
    const race = league.race(5)!;
    league.saveResults(
      5,
      race.registeredIds.map((driverId, i) => ({
        driverId,
        position: i + 1,
        bestLapMs: 43000 + i * 100,
        gapMs: i * 1000,
        penaltyS: 0,
      })),
    );
    expect(league.race(5)!.status).toBe('koncana');
    expect(league.completedRaces().length).toBe(before + 1);
    expect(league.stats(race.registeredIds[0]).wins).toBeGreaterThan(0);
  });
});

describe('pomožne funkcije', () => {
  it('pretvori čas kroga iz besedila in nazaj', () => {
    expect(parseLap('42,318')).toBe(42318);
    expect(parseLap('42.5')).toBe(42500);
    expect(parseLap('abc')).toBeNull();
    expect(formatLap(42318)).toBe('42,318');
  });

  it('pravilno sklanja slovensko množino', () => {
    const forms: [string, string, string, string] = ['mesto', 'mesti', 'mesta', 'mest'];
    expect(plural(1, forms)).toBe('mesto');
    expect(plural(2, forms)).toBe('mesti');
    expect(plural(4, forms)).toBe('mesta');
    expect(plural(11, forms)).toBe('mest');
    expect(plural(101, forms)).toBe('mesto');
  });
});
