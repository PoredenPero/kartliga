import { Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faFlagCheckered, faMedal, faStopwatch, faTrophy } from '@fortawesome/free-solid-svg-icons';
import { formatLap, formatShortDate } from '../../core/format';
import { LeagueService } from '../../core/league.service';
import { RaceCard } from '../../shared/race-card';
import { StatTile } from '../../shared/stat-tile';
import { StatusBadge } from '../../shared/status-badge';

/** Točka grafa uvrstitev. */
interface ChartPoint {
  x: number;
  y: number;
  label: string;
  position: number;
}

/** Profil voznika: osebna kartica, statistika, graf uvrstitev, rezultati in prihajajoče dirke. */
@Component({
  selector: 'app-driver-profile-page',
  imports: [RouterLink, MatButton, FaIconComponent, StatTile, StatusBadge, RaceCard],
  templateUrl: './driver-profile-page.html',
  styleUrl: './driver-profile-page.css',
})
export class DriverProfilePage {
  private readonly league = inject(LeagueService);

  readonly id = input.required<string>();

  protected readonly icons = { faArrowLeft, faTrophy, faMedal, faStopwatch, faFlagCheckered };

  protected readonly driver = computed(() => this.league.driver(Number(this.id())) ?? null);
  protected readonly team = computed(() => {
    const driver = this.driver();
    return driver ? this.league.team(driver.teamId) : null;
  });
  protected readonly standing = computed(
    () => this.league.standings().find((s) => s.driver.id === this.driver()?.id) ?? null,
  );
  protected readonly stats = computed(() => {
    const driver = this.driver();
    return driver ? this.league.stats(driver.id) : null;
  });
  protected readonly bestLap = computed(() => {
    const ms = this.stats()?.bestLapMs;
    return ms ? formatLap(ms) : '–';
  });

  protected readonly history = computed(() =>
    (this.stats()?.history ?? []).map((h) => ({
      race: h.race,
      track: this.league.track(h.race.trackId),
      date: formatShortDate(h.race.date),
      position: h.result.position,
      lap: formatLap(h.result.bestLapMs),
      points: this.league.pointsFor(h.race, h.result),
      fastest: this.league.fastestLapDriverId(h.race) === h.result.driverId,
    })),
  );

  protected readonly upcoming = computed(() => {
    const driver = this.driver();
    return driver ? this.league.upcomingRaces().filter((r) => r.registeredIds.includes(driver.id)) : [];
  });

  /** Graf: os y so mesta (1. zgoraj), os x so dirke. */
  protected readonly chartMax = computed(() => Math.max(4, ...this.history().map((h) => h.position)));
  protected readonly chart = computed<ChartPoint[]>(() => {
    const items = this.history();
    const max = this.chartMax();
    const step = items.length > 1 ? 440 / (items.length - 1) : 0;
    return items.map((h, i) => ({
      x: 60 + i * step,
      y: 20 + ((h.position - 1) / (max - 1)) * 100,
      label: h.track.city,
      position: h.position,
    }));
  });
  protected readonly chartLine = computed(() =>
    this.chart()
      .map((p) => `${p.x},${p.y}`)
      .join(' '),
  );
  protected readonly gridLines = computed(() => {
    const max = this.chartMax();
    const positions = max <= 6 ? Array.from({ length: max }, (_, i) => i + 1) : [1, Math.ceil(max / 2), max];
    return positions.map((pos) => ({ pos, y: 20 + ((pos - 1) / (max - 1)) * 100 }));
  });
  protected readonly chartLabel = computed(
    () => `Uvrstitve po dirkah: ${this.history().map((h) => `${h.track.city} ${h.position}. mesto`).join(', ')}`,
  );
}
