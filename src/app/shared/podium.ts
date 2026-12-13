import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faTrophy } from '@fortawesome/free-solid-svg-icons';
import { StandingRow } from '../core/models';

/** Stopničke: prvi trije v prvenstvu. Stolpci se ob prikazu dvignejo (3., 2., nato 1.). */
@Component({
  selector: 'app-podium',
  imports: [RouterLink, FaIconComponent],
  template: `
    <ol class="podium" aria-label="Stopničke prvenstva">
      @for (row of ordered(); track row.driver.id) {
        <li [class]="'step p' + row.position" [style.--d]="delay(row.position)">
          <span class="place">{{ row.position }}.</span>
          @if (row.position === 1) {
            <fa-icon [icon]="faTrophy" class="trophy" />
          }
          <span class="num" [style.color]="row.team.color">{{ row.driver.number }}</span>
          <a class="name" [routerLink]="['/vozniki', row.driver.id]">{{ row.driver.firstName }} {{ row.driver.lastName }}</a>
          <span class="team">{{ row.team.name }}</span>
          <span class="pts">{{ row.points }} <small>točk</small></span>
        </li>
      }
    </ol>
  `,
  styles: `
    .podium {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      align-items: end;
    }
    .step {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      background: var(--kl-card);
      border: 1px solid var(--kl-line);
      border-radius: var(--kl-radius) var(--kl-radius) 0 0;
      border-bottom: 0;
      padding: 22px 10px 16px;
      transform-origin: bottom;
      animation: kl-rise 0.7s var(--kl-ease) both;
      animation-delay: var(--d);
    }
    .p1 {
      padding-top: 34px;
      padding-bottom: 30px;
      border-top: 3px solid var(--kl-gold);
    }
    .place {
      position: absolute;
      top: -12px;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 12px;
      border-radius: 2px;
      color: #0b0d12;
    }
    .p1 .place { background: var(--kl-gold); }
    .p2 .place { background: var(--kl-silver); }
    .p3 .place { background: var(--kl-bronze); }
    .trophy {
      color: var(--kl-gold);
      font-size: 18px;
      margin-bottom: 4px;
    }
    .num {
      font-family: var(--kl-display);
      font-style: italic;
      font-weight: 800;
      font-size: 44px;
      line-height: 1;
    }
    .name {
      margin-top: 6px;
      font-weight: 600;
      font-size: 14px;
      text-decoration: none;
    }
    .name:hover {
      text-decoration: underline;
    }
    .team {
      font-size: 12px;
      color: var(--kl-muted);
    }
    .pts {
      margin-top: 8px;
      font-family: var(--kl-display);
      font-size: 24px;
      font-weight: 700;
    }
    .pts small {
      font-family: var(--kl-body);
      font-size: 12px;
      font-weight: 500;
      color: var(--kl-muted);
    }
  `,
})
export class Podium {
  /** Prvi trije na lestvici (v vrstnem redu 1., 2., 3.). */
  readonly top = input.required<StandingRow[]>();

  protected readonly faTrophy = faTrophy;

  /** Prikaz v vrstnem redu 2. – 1. – 3., kot na pravih stopničkah. */
  protected readonly ordered = computed(() => {
    const [first, second, third] = this.top();
    return [second, first, third].filter((row): row is StandingRow => row !== undefined);
  });

  protected delay(position: number): string {
    return `${(3 - position) * 160 + 200}ms`;
  }
}
