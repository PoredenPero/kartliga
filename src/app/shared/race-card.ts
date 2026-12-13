import { Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatProgressBar } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faTrophy, faUsers } from '@fortawesome/free-solid-svg-icons';
import { dayOfMonth, formatShortDate, formatTime, shortMonth } from '../core/format';
import { LeagueService } from '../core/league.service';
import { Race } from '../core/models';
import { capacity, raceBadge } from '../core/race-status';
import { StatusBadge } from './status-badge';
import { TrackOutline } from './track-outline';

/** Kartica dirke: datum, obris proge, stanje prijav in gumb. Uporabljena na domači strani, v koledarju in na profilu. */
@Component({
  selector: 'app-race-card',
  imports: [MatCard, MatButton, MatProgressBar, RouterLink, FaIconComponent, StatusBadge, TrackOutline],
  template: `
    <mat-card appearance="outlined">
      <div class="map">
        <app-track-outline [path]="track().outline" [color]="race().status === 'koncana' ? '#5b6478' : '#ff3347'" />
        <div class="date" aria-hidden="true">
          <span class="day">{{ day() }}</span>
          <span class="month">{{ month() }}</span>
        </div>
        <span class="round">{{ race().round }}. dirka</span>
      </div>
      <div class="body">
        <app-status-badge [label]="badge().label" [tone]="badge().tone" />
        <h3 class="display">{{ race().name }}</h3>
        <p class="meta">
          <fa-icon [icon]="faLocationDot" />{{ track().name }} · {{ track().lengthM }} m
        </p>
        <p class="meta">{{ dateText() }}</p>
        @if (race().status === 'koncana') {
          <p class="meta winner">
            <fa-icon [icon]="faTrophy" />Zmagovalec: <strong>{{ winnerName() }}</strong>
          </p>
        } @else {
          <p class="meta">
            <fa-icon [icon]="faUsers" />{{ race().registeredIds.length }} / {{ race().maxDrivers }} mest
          </p>
          <mat-progress-bar
            mode="determinate"
            [value]="cap().percent"
            [class]="cap().barClass"
            [attr.aria-label]="'Zasedenost: ' + cap().percent + ' %'"
          />
        }
        <a
          mat-flat-button
          [routerLink]="['/dirke', race().id]"
          [class.secondary]="race().status !== 'odprte'"
        >
          {{ buttonText() }}
          <span class="visually-hidden">: {{ race().name }}</span>
        </a>
      </div>
    </mat-card>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
    }
    mat-card {
      height: 100%;
      overflow: hidden;
      transition: transform 0.25s var(--kl-ease), border-color 0.25s;
    }
    mat-card:hover {
      transform: translateY(-4px);
      --mat-card-outlined-outline-color: #3d4560;
    }
    .map {
      position: relative;
      height: 124px;
      background: #0f1218;
      border-bottom: 1px solid var(--kl-line);
    }
    app-track-outline {
      position: absolute;
      inset: 16px 16px 16px 84px;
    }
    .date {
      position: absolute;
      left: 16px;
      top: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: var(--kl-bg);
      border: 1px solid var(--kl-line);
      border-radius: 2px;
      padding: 4px 10px;
      line-height: 1.1;
    }
    .day {
      font-family: var(--kl-display);
      font-size: 26px;
      font-weight: 700;
    }
    .month {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--kl-red);
    }
    .round {
      position: absolute;
      left: 16px;
      bottom: 10px;
      font-size: 11px;
      color: var(--kl-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    h3 {
      font-size: 28px;
    }
    .meta {
      margin: 0;
      font-size: 13px;
      color: var(--kl-muted);
    }
    .meta fa-icon {
      margin-right: 8px;
    }
    .winner strong {
      color: var(--kl-text);
    }
    .winner fa-icon {
      color: var(--kl-gold);
    }
    a[mat-flat-button] {
      margin-top: auto;
    }
    a.secondary {
      --mat-button-filled-container-color: var(--kl-raised);
    }
  `,
})
export class RaceCard {
  private readonly league = inject(LeagueService);

  readonly race = input.required<Race>();

  protected readonly faLocationDot = faLocationDot;
  protected readonly faUsers = faUsers;
  protected readonly faTrophy = faTrophy;

  protected readonly track = computed(() => this.league.track(this.race().trackId));
  protected readonly badge = computed(() => raceBadge(this.race()));
  protected readonly cap = computed(() => capacity(this.race()));
  protected readonly day = computed(() => dayOfMonth(this.race().date));
  protected readonly month = computed(() => shortMonth(this.race().date));
  protected readonly dateText = computed(
    () => `${formatShortDate(this.race().date)} ob ${formatTime(this.race().date)}`,
  );
  protected readonly winnerName = computed(() => {
    const winner = this.race().results.find((r) => r.position === 1);
    const driver = winner ? this.league.driver(winner.driverId) : undefined;
    return driver ? this.league.driverName(driver) : '–';
  });
  protected readonly buttonText = computed(() => {
    switch (this.race().status) {
      case 'koncana':
        return 'Rezultati';
      case 'odprte':
        return 'Prijava na dirko';
      default:
        return 'Podrobnosti';
    }
  });
}
