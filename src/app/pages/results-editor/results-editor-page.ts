import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faCheck, faCircleExclamation, faStopwatch, faUpload } from '@fortawesome/free-solid-svg-icons';
import { formatLap, parseLap } from '../../core/format';
import { FASTEST_LAP_POINT, POINTS } from '../../core/league-data';
import { LeagueService } from '../../core/league.service';
import { Driver, RaceResult, Team } from '../../core/models';
import { DriverRow } from '../../shared/driver-row';
import { PageHeader } from '../../shared/page-header';
import { StatusBadge } from '../../shared/status-badge';

/** Vrstica v urejevalniku: vnosna polja so besedilo, da lahko sodnik vpiše »42,318«. */
interface EditorRow {
  driverId: number;
  lap: string;
  gap: string;
  penaltyS: number;
}

interface PreviewRow {
  row: EditorRow;
  driver: Driver;
  team: Team;
  position: number;
  lapMs: number | null;
  gapMs: number | null;
  points: number;
  fastest: boolean;
  /** Ali sta oba časa vpisana pravilno. */
  complete: boolean;
}

const PENALTY_REASONS: Record<number, string> = {
  5: 'rezanje zavoja',
  10: 'nevarna vožnja',
};

/** Sodnik vnese najhitrejše kroge, zaostanke in kazni; mesta in točke se izračunajo sproti. */
@Component({
  selector: 'app-results-editor-page',
  imports: [
    RouterLink,
    MatButton,
    MatFormField,
    MatSelect,
    MatOption,
    FaIconComponent,
    PageHeader,
    DriverRow,
    StatusBadge,
  ],
  templateUrl: './results-editor-page.html',
  styleUrl: './results-editor-page.css',
})
export class ResultsEditorPage {
  private readonly league = inject(LeagueService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input.required<string>();

  protected readonly icons = { faArrowLeft, faCheck, faUpload, faCircleExclamation, faStopwatch };
  protected readonly penalties = [0, 5, 10];

  protected readonly race = computed(() => this.league.race(Number(this.id())) ?? null);

  /**
   * Urejevalne vrstice: ob menjavi dirke se napolnijo iz obstoječih rezultatov
   * ali iz seznama prijavljenih voznikov (linkedSignal ostane povezan z dirko, a ga lahko spreminjamo).
   */
  protected readonly rows = linkedSignal<EditorRow[]>(() => {
    const race = this.race();
    if (!race) {
      return [];
    }
    if (race.results.length > 0) {
      return race.results.map((r) => ({
        driverId: r.driverId,
        lap: formatLap(r.bestLapMs),
        gap: formatLap(r.gapMs - r.penaltyS * 1000),
        penaltyS: r.penaltyS,
      }));
    }
    return race.registeredIds.map((driverId) => ({ driverId, lap: '', gap: '', penaltyS: 0 }));
  });

  /** Predogled: razvrstitev po zaostanku + kazni, točke in najhitrejši krog. */
  protected readonly preview = computed<PreviewRow[]>(() => {
    const parsed = this.rows().map((row) => {
      const driver = this.league.driver(row.driverId)!;
      const lapMs = parseLap(row.lap);
      const gapMs = parseLap(row.gap);
      return { row, driver, team: this.league.team(driver.teamId), lapMs, gapMs };
    });
    const total = (p: { gapMs: number | null; row: EditorRow }) =>
      p.gapMs === null ? Number.MAX_SAFE_INTEGER : p.gapMs + p.row.penaltyS * 1000;
    const sorted = [...parsed].sort((a, b) => total(a) - total(b));
    const validLaps = parsed.filter((p) => p.lapMs !== null).map((p) => p.lapMs as number);
    const fastestMs = validLaps.length ? Math.min(...validLaps) : null;
    return sorted.map((p, index) => {
      const fastest = fastestMs !== null && p.lapMs === fastestMs;
      return {
        ...p,
        position: index + 1,
        fastest,
        complete: p.lapMs !== null && p.gapMs !== null,
        points: (POINTS[index] ?? 0) + (fastest ? FASTEST_LAP_POINT : 0),
      };
    });
  });

  protected readonly invalidCount = computed(() => this.preview().filter((p) => !p.complete).length);

  protected readonly columns = '56px minmax(0, 1fr) 130px 130px 150px 60px';

  protected update(driverId: number, field: 'lap' | 'gap', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.rows.update((rows) => rows.map((r) => (r.driverId === driverId ? { ...r, [field]: value } : r)));
  }

  protected setPenalty(driverId: number, penaltyS: number): void {
    this.rows.update((rows) => rows.map((r) => (r.driverId === driverId ? { ...r, penaltyS } : r)));
  }

  /** Uvoz CSV iz časomerilnega sistema: vrstice »startna_stevilka;naj_krog;zaostanek«. */
  protected async importCsv(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) {
      return;
    }
    const text = await file.text();
    let imported = 0;
    const byNumber = new Map<string, { lap: string; gap: string }>();
    for (const line of text.split(/\r?\n/)) {
      const [num, lap, gap] = line.split(/[;\t]/).map((s) => s.trim());
      if (num && lap && gap && /^\d+$/.test(num)) {
        byNumber.set(num, { lap, gap });
      }
    }
    this.rows.update((rows) =>
      rows.map((r) => {
        const driver = this.league.driver(r.driverId);
        const data = driver ? byNumber.get(String(driver.number)) : undefined;
        if (data) {
          imported++;
          return { ...r, lap: data.lap, gap: data.gap };
        }
        return r;
      }),
    );
    this.snackBar.open(`Uvoženih časov: ${imported}.`, 'V redu', { duration: 3000 });
    (event.target as HTMLInputElement).value = '';
  }

  protected save(): void {
    const race = this.race();
    if (!race) {
      return;
    }
    if (this.invalidCount() > 0) {
      this.snackBar.open('Najprej popravi označene čase (oblika 42,318).', 'V redu', { duration: 4000 });
      return;
    }
    const results: RaceResult[] = this.preview().map((p) => ({
      driverId: p.driver.id,
      position: p.position,
      bestLapMs: p.lapMs as number,
      gapMs: (p.gapMs as number) + p.row.penaltyS * 1000,
      penaltyS: p.row.penaltyS,
      penaltyReason: PENALTY_REASONS[p.row.penaltyS],
    }));
    this.league.saveResults(race.id, results);
    this.snackBar.open('Rezultati so potrjeni. Lestvica prvenstva je posodobljena.', 'V redu', { duration: 4000 });
    this.router.navigate(['/dirke', race.id]);
  }
}
