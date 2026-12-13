import { Component, computed, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatSlideToggle, MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faFlagCheckered, faGavel, faUsers, faUserShield } from '@fortawesome/free-solid-svg-icons';
import { formatShortDate } from '../../core/format';
import { DEMO_USERS } from '../../core/league-data';
import { LeagueService } from '../../core/league.service';
import { Race } from '../../core/models';
import { ROLE_LABELS } from '../../core/nav';
import { raceBadge } from '../../core/race-status';
import { PageHeader } from '../../shared/page-header';
import { StatTile } from '../../shared/stat-tile';
import { StatusBadge } from '../../shared/status-badge';

/** Administracija: pregled lige, odpiranje prijav na dirke in seznam uporabnikov z vlogami. */
@Component({
  selector: 'app-admin-page',
  imports: [
    RouterLink,
    MatButton,
    MatSlideToggle,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    FaIconComponent,
    PageHeader,
    StatTile,
    StatusBadge,
  ],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.css',
})
export class AdminPage {
  protected readonly league = inject(LeagueService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly icons = { faUsers, faCalendarDays, faFlagCheckered, faGavel, faUserShield };

  protected readonly raceColumns = ['round', 'name', 'date', 'registered', 'status', 'open', 'actions'];
  protected readonly userColumns = ['name', 'email', 'role'];

  protected readonly users = DEMO_USERS.map((u) => ({ ...u, roleLabel: ROLE_LABELS[u.role] }));

  protected readonly totalRegistrations = computed(() =>
    this.league.upcomingRaces().reduce((sum, r) => sum + r.registeredIds.length, 0),
  );

  protected date(race: Race): string {
    return formatShortDate(race.date);
  }

  protected badge(race: Race) {
    return raceBadge(race);
  }

  protected toggle(race: Race, event: MatSlideToggleChange): void {
    this.league.setRegistrationOpen(race.id, event.checked);
    this.snackBar.open(
      event.checked ? `Prijave na ${race.name} so odprte.` : `Prijave na ${race.name} so zaprte.`,
      'V redu',
      { duration: 3000 },
    );
  }
}
