import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Driver, Team } from '../core/models';

/**
 * Vrstica voznika: mesto, barva ekipe, startna številka in ime.
 * Ostali stolpci (točke, časi, vnosna polja) pridejo od zunaj prek <ng-content>,
 * zato isto komponento uporabljajo lestvica, rezultati dirke in vnos rezultatov.
 * Postavitev stolpcev določa vhod `columns` (CSS grid).
 */
@Component({
  selector: 'app-driver-row',
  imports: [RouterLink],
  template: `
    <span role="cell" class="pos">{{ position() }}<span class="visually-hidden">. mesto</span></span>
    <div role="cell" class="drv">
      <span class="team-bar" [style.background]="team().color" aria-hidden="true"></span>
      <span class="kart" aria-hidden="true" [style.background]="team().color">{{ driver().number }}</span>
      <span class="names">
        @if (linked()) {
          <a [routerLink]="['/vozniki', driver().id]" class="name">{{ driver().firstName }} {{ driver().lastName }}</a>
        } @else {
          <span class="name">{{ driver().firstName }} {{ driver().lastName }}</span>
        }
        @if (showTeam()) {
          <span class="team">{{ team().name }} · {{ driver().driverClass }}</span>
        }
      </span>
    </div>
    <ng-content />
  `,
  host: {
    role: 'row',
    '[style.grid-template-columns]': 'columns()',
    '[class.leader]': 'highlight()',
  },
  styles: `
    :host {
      display: grid;
      align-items: center;
      gap: 12px;
      padding: 9px 16px;
      background: var(--kl-bg);
      border-bottom: 1px solid var(--kl-line);
      font-size: 14px;
      transition: background 0.15s;
    }
    :host(:nth-child(odd)) {
      background: #0f1218;
    }
    :host(:hover) {
      background: var(--kl-panel);
    }
    :host(.leader) {
      box-shadow: inset 4px 0 0 var(--kl-gold);
    }
    :host(.leader) .pos {
      color: var(--kl-gold);
    }
    .pos {
      font-family: var(--kl-display);
      font-style: italic;
      font-weight: 800;
      font-size: 26px;
    }
    .drv {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .team-bar {
      display: none;
    }
    .kart {
      flex: none;
      width: 40px;
      text-align: center;
      font-family: var(--kl-display);
      font-style: italic;
      font-weight: 700;
      font-size: 18px;
      line-height: 1.5;
      color: #0b0d12;
      border-radius: 2px;
    }
    .names {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .name {
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    a.name:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .team {
      font-size: 12px;
      color: var(--kl-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `,
})
export class DriverRow {
  readonly position = input.required<number>();
  readonly driver = input.required<Driver>();
  readonly team = input.required<Team>();
  readonly columns = input('56px minmax(0, 1fr) 90px');
  readonly highlight = input(false);
  readonly linked = input(true);
  readonly showTeam = input(true);
}
