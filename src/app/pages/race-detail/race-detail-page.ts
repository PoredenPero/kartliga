import { Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowLeft,
  faCalendarDays,
  faFlagCheckered,
  faGavel,
  faLocationDot,
  faRoad,
  faStopwatch,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../core/auth.service';
import { formatDate, formatGap, formatLap, formatTime } from '../../core/format';
import { LeagueService } from '../../core/league.service';
import { capacity, freeSpots, raceBadge } from '../../core/race-status';
import { Countdown } from '../../shared/countdown';
import { DriverCard } from '../../shared/driver-card';
import { DriverRow } from '../../shared/driver-row';
import { StatusBadge } from '../../shared/status-badge';
import { TrackOutline } from '../../shared/track-outline';

/** Podrobnosti dirke: podatki o progi, prijava/odjava, prijavljeni vozniki in rezultati. */
@Component({
  selector: 'app-race-detail-page',
  imports: [
    RouterLink,
    MatButton,
    MatProgressBar,
    MatTooltip,
    FaIconComponent,
    Countdown,
    DriverCard,
    DriverRow,
    StatusBadge,
    TrackOutline,
  ],
  templateUrl: './race-detail-page.html',
  styleUrl: './race-detail-page.css',
})
export class RaceDetailPage {
  private readonly league = inject(LeagueService);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly auth = inject(AuthService);

  /** Parameter :id iz poti (withComponentInputBinding). */
  readonly id = input.required<string>();

  protected readonly icons = {
    faArrowLeft,
    faCalendarDays,
    faLocationDot,
    faRoad,
    faUsers,
    faGavel,
    faStopwatch,
    faFlagCheckered,
  };

  protected readonly race = computed(() => this.league.race(Number(this.id())) ?? null);
  protected readonly track = computed(() => {
    const race = this.race();
    return race ? this.league.track(race.trackId) : null;
  });
  protected readonly badge = computed(() => {
    const race = this.race();
    return race ? raceBadge(race) : null;
  });
  protected readonly cap = computed(() => {
    const race = this.race();
    return race ? capacity(race) : null;
  });
  protected readonly dateText = computed(() => {
    const race = this.race();
    return race ? `${formatDate(race.date)} ob ${formatTime(race.date)}` : '';
  });

  protected readonly registered = computed(() => {
    const race = this.race();
    if (!race) {
      return [];
    }
    return race.registeredIds
      .map((id) => this.league.driver(id))
      .filter((d) => d !== undefined)
      .map((driver) => ({ driver, team: this.league.team(driver.teamId) }));
  });

  protected readonly results = computed(() => {
    const race = this.race();
    if (!race) {
      return [];
    }
    const fastestId = this.league.fastestLapDriverId(race);
    return race.results.map((result) => {
      const driver = this.league.driver(result.driverId)!;
      return {
        result,
        driver,
        team: this.league.team(driver.teamId),
        lap: formatLap(result.bestLapMs),
        gap: formatGap(result.gapMs),
        points: this.league.pointsFor(race, result),
        fastest: fastestId === driver.id,
      };
    });
  });

  /** Ali je prijavljeni uporabnik (voznik) že prijavljen na to dirko. */
  protected readonly myDriverId = computed(() => this.auth.user()?.driverId ?? null);
  protected readonly isRegistered = computed(() => {
    const id = this.myDriverId();
    return id !== null && (this.race()?.registeredIds.includes(id) ?? false);
  });
  protected readonly isFull = computed(() => {
    const race = this.race();
    return race ? freeSpots(race) === 0 : false;
  });
  protected readonly canJudge = computed(() => this.auth.hasRole(['sodnik', 'admin']));

  protected readonly resultColumns = '56px minmax(0, 1fr) 110px 100px 190px 60px';

  protected register(): void {
    const race = this.race();
    const driverId = this.myDriverId();
    if (!race || driverId === null) {
      return;
    }
    if (this.league.register(race.id, driverId)) {
      this.snackBar.open(`Prijavljen si na dirko ${race.name}.`, 'V redu', { duration: 4000 });
    } else {
      this.snackBar.open('Dirka je polna. Vpisan si v čakalno vrsto (demo).', 'V redu', { duration: 4000 });
    }
  }

  protected unregister(): void {
    const race = this.race();
    const driverId = this.myDriverId();
    if (!race || driverId === null) {
      return;
    }
    this.league.unregister(race.id, driverId);
    this.snackBar.open(`Odjavljen si z dirke ${race.name}.`, 'V redu', { duration: 4000 });
  }
}
