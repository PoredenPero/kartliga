import { Component, computed, inject, signal } from '@angular/core';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { LeagueService } from '../../core/league.service';
import { DriverCard } from '../../shared/driver-card';
import { PageHeader } from '../../shared/page-header';

/** Odstrani šumnike in velike črke, da iskanje »zan« najde »Žan«. */
function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Seznam voznikov z iskanjem po imenu, ekipi ali startni številki. */
@Component({
  selector: 'app-drivers-page',
  imports: [MatFormField, MatLabel, MatInput, MatPrefix, FaIconComponent, PageHeader, DriverCard],
  template: `
    <div class="container page">
      <app-page-header kicker="Zimska liga 2026/27" title="Vozniki" description="Vsi vozniki lige z ekipo, razredom in uvrstitvijo v prvenstvu.">
        <mat-form-field appearance="outline" subscriptSizing="dynamic" class="search">
          <mat-label>Išči voznika</mat-label>
          <fa-icon matPrefix [icon]="faMagnifyingGlass" class="prefix" />
          <input matInput type="search" [value]="query()" (input)="onSearch($event)" />
        </mat-form-field>
      </app-page-header>

      <p class="visually-hidden" aria-live="polite">Najdenih voznikov: {{ filtered().length }}</p>
      <div class="grid grid-4">
        @for (item of filtered(); track item.driver.id; let i = $index) {
          <app-driver-card
            class="anim-up"
            [style.--i]="i"
            [driver]="item.driver"
            [team]="item.team"
            [detail]="item.position + '. mesto · ' + item.points + ' točk'"
          />
        } @empty {
          <p class="empty">Ni voznika, ki bi ustrezal iskanju »{{ query() }}«.</p>
        }
      </div>
    </div>
  `,
  styles: `
    .search {
      width: 300px;
      max-width: 100%;
    }
    .prefix {
      padding: 0 8px 0 14px;
      color: var(--kl-muted);
    }
  `,
})
export class DriversPage {
  private readonly league = inject(LeagueService);

  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly query = signal('');

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected readonly filtered = computed(() => {
    const q = normalize(this.query().trim());
    return this.league
      .standings()
      .filter(
        (row) =>
          !q ||
          normalize(`${row.driver.firstName} ${row.driver.lastName} ${row.team.name}`).includes(q) ||
          String(row.driver.number) === q,
      )
      .map((row) => ({ driver: row.driver, team: row.team, position: row.position, points: row.points }));
  });
}
