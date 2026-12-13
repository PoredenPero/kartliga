import { Component, computed, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatProgressBar } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowRight, faCalendarDays, faLocationDot, faStopwatch } from '@fortawesome/free-solid-svg-icons';
import { dayOfMonth, formatDate, formatGap, formatLap, formatTime, shortMonth } from '../../core/format';
import { LeagueService } from '../../core/league.service';
import { capacity } from '../../core/race-status';
import { Countdown } from '../../shared/countdown';
import { DriverRow } from '../../shared/driver-row';
import { Podium } from '../../shared/podium';

/** Domača stran: naslednja dirka, stopničke, statistika, prihajajoče dirke in zadnji rezultati. */
@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    MatButton,
    MatProgressBar,
    FaIconComponent,
    Countdown,
    Podium,
    DriverRow,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly league = inject(LeagueService);

  protected readonly icons = { faArrowRight, faCalendarDays, faLocationDot, faStopwatch };

  private readonly startedAt = Date.now();

  protected readonly nextRace = computed(
    () => this.league.upcomingRaces().find((r) => new Date(r.date).getTime() > this.startedAt) ?? null,
  );
  protected readonly nextTrack = computed(() => {
    const race = this.nextRace();
    return race ? this.league.track(race.trackId) : null;
  });
  protected readonly nextDate = computed(() => {
    const race = this.nextRace();
    return race ? `${formatDate(race.date)} ob ${formatTime(race.date)}` : '';
  });
  protected readonly nextCapacity = computed(() => {
    const race = this.nextRace();
    return race ? capacity(race) : null;
  });

  protected readonly top3 = computed(() => this.league.standings().slice(0, 3));

  /** Vseh 8 krogov sezone: končani z zmagovalcem, naslednji poudarjen, ostali s stanjem prijav. */
  protected readonly season = computed(() => {
    const nextId = this.nextRace()?.id;
    return this.league.races().map((race) => {
      const winner = race.results.find((r) => r.position === 1);
      const winnerDriver = winner ? this.league.driver(winner.driverId) : undefined;
      const state = race.status === 'koncana' ? 'is-done' : race.id === nextId ? 'is-next' : 'is-future';
      const label =
        state === 'is-done'
          ? `Zmaga: ${winnerDriver?.lastName ?? '–'}`
          : state === 'is-next'
            ? 'Naslednja'
            : race.status === 'odprte'
              ? 'Prijave odprte'
              : 'Kmalu';
      return {
        race,
        state,
        label,
        city: this.league.track(race.trackId).city,
        date: `${dayOfMonth(race.date)}. ${shortMonth(race.date)}`,
      };
    });
  });

  protected readonly lastRace = computed(() => this.league.completedRaces().at(-1) ?? null);
  protected readonly lastResults = computed(() => {
    const race = this.lastRace();
    if (!race) {
      return [];
    }
    return race.results.slice(0, 5).map((result) => {
      const driver = this.league.driver(result.driverId)!;
      return {
        result,
        driver,
        team: this.league.team(driver.teamId),
        points: this.league.pointsFor(race, result),
        gap: formatGap(result.gapMs),
        lap: formatLap(result.bestLapMs),
        fastest: this.league.fastestLapDriverId(race) === driver.id,
      };
    });
  });

  /** Najhitrejši krog sezone (rekord). */
  protected readonly record = computed(() => {
    let best: { ms: number; driverId: number; trackId: number } | null = null;
    for (const race of this.league.completedRaces()) {
      for (const r of race.results) {
        if (!best || r.bestLapMs < best.ms) {
          best = { ms: r.bestLapMs, driverId: r.driverId, trackId: race.trackId };
        }
      }
    }
    if (!best) {
      return null;
    }
    const driver = this.league.driver(best.driverId);
    return {
      value: formatLap(best.ms),
      note: `${driver ? this.league.driverName(driver) : ''} · ${this.league.track(best.trackId).city}`,
    };
  });

  protected readonly resultColumns = '56px minmax(0, 1fr) 110px 100px 70px';
}
