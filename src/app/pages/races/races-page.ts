import { Component, computed, inject } from '@angular/core';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { LeagueService } from '../../core/league.service';
import { PageHeader } from '../../shared/page-header';
import { RaceCard } from '../../shared/race-card';

/** Koledar dirk sezone: prihajajoče in končane dirke. */
@Component({
  selector: 'app-races-page',
  imports: [MatTabGroup, MatTab, PageHeader, RaceCard],
  template: `
    <div class="container page">
      <app-page-header
        kicker="Zimska liga 2026/27"
        title="Koledar dirk"
        description="Prijave na dirko so odprte do zapolnitve mest. Ko je dirka polna, se lahko vpišeš v čakalno vrsto."
      />
      <mat-tab-group animationDuration="250ms" mat-stretch-tabs="false" mat-align-tabs="start">
        <mat-tab [label]="'Prihajajoče (' + upcoming().length + ')'">
          <h2 class="visually-hidden">Prihajajoče dirke</h2>
          <div class="grid grid-3 cards">
            @for (race of upcoming(); track race.id; let i = $index) {
              <app-race-card class="anim-up" [style.--i]="i" [race]="race" />
            } @empty {
              <p class="empty">V tej sezoni ni več prihajajočih dirk.</p>
            }
          </div>
        </mat-tab>
        <mat-tab [label]="'Končane (' + completed().length + ')'">
          <h2 class="visually-hidden">Končane dirke</h2>
          <div class="grid grid-3 cards">
            @for (race of completed(); track race.id; let i = $index) {
              <app-race-card class="anim-up" [style.--i]="i" [race]="race" />
            } @empty {
              <p class="empty">Nobena dirka še ni končana.</p>
            }
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: `
    .cards {
      margin-top: 24px;
    }
  `,
})
export class RacesPage {
  private readonly league = inject(LeagueService);

  protected readonly upcoming = this.league.upcomingRaces;
  /** Končane dirke od najnovejše proti najstarejši. */
  protected readonly completed = computed(() => [...this.league.completedRaces()].reverse());
}
