import { Component, computed, inject, signal } from '@angular/core';
import { MatChipListbox, MatChipListboxChange, MatChipOption } from '@angular/material/chips';
import { MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from '@angular/material/expansion';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCircleInfo, faPeopleGroup } from '@fortawesome/free-solid-svg-icons';
import { FASTEST_LAP_POINT, POINTS } from '../../core/league-data';
import { LeagueService, rankRows } from '../../core/league.service';
import { DriverClass } from '../../core/models';
import { DriverRow } from '../../shared/driver-row';
import { PageHeader } from '../../shared/page-header';

type ClassFilter = 'vsi' | DriverClass;

/** Lestvica prvenstva: vozniki (s filtrom po razredu) in ekipe. */
@Component({
  selector: 'app-standings-page',
  imports: [
    RouterLink,
    MatTabGroup,
    MatTab,
    MatChipListbox,
    MatChipOption,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    FaIconComponent,
    PageHeader,
    DriverRow,
  ],
  templateUrl: './standings-page.html',
  styleUrl: './standings-page.css',
})
export class StandingsPage {
  protected readonly league = inject(LeagueService);

  protected readonly faCircleInfo = faCircleInfo;
  protected readonly faPeopleGroup = faPeopleGroup;
  protected readonly points = POINTS;
  protected readonly fastestLapPoint = FASTEST_LAP_POINT;

  protected readonly classFilter = signal<ClassFilter>('vsi');

  /** Lestvica, filtrirana po razredu; mesta se ponovno oštevilčijo. */
  protected readonly rows = computed(() => {
    const filter = this.classFilter();
    const all = this.league.standings();
    return filter === 'vsi' ? all : rankRows(all.filter((r) => r.driver.driverClass === filter));
  });

  protected readonly leaderPoints = computed(() => this.rows()[0]?.points || 1);

  protected readonly kicker = computed(
    () => `Zimska liga 2026/27 · po ${this.league.completedRaces().length}. dirki`,
  );

  protected readonly driverColumns = '56px minmax(0, 1fr) 64px 64px 84px 96px 90px';

  protected onFilter(event: MatChipListboxChange): void {
    this.classFilter.set((event.value as ClassFilter | undefined) ?? 'vsi');
  }

  protected barWidth(points: number): string {
    return `${Math.round((points / this.leaderPoints()) * 100)}%`;
  }
}
