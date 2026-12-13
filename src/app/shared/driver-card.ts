import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Driver, Team } from '../core/models';

/** Kartica voznika z veliko startno številko v barvi ekipe. Uporabljena v seznamu voznikov in pri prijavljenih na dirko. */
@Component({
  selector: 'app-driver-card',
  imports: [RouterLink],
  template: `
    <a class="card" [routerLink]="['/vozniki', driver().id]" [style.--team]="team().color">
      <span class="num" aria-hidden="true">{{ driver().number }}</span>
      <span class="name">{{ driver().firstName }} {{ driver().lastName }}</span>
      <span class="meta">{{ team().name }} · {{ driver().driverClass }}</span>
      @if (detail()) {
        <span class="detail">{{ detail() }}</span>
      }
    </a>
  `,
  styles: `
    :host {
      display: block;
    }
    .card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 2px;
      height: 100%;
      padding: 18px 18px 16px;
      overflow: hidden;
      text-decoration: none;
      background: var(--kl-panel);
      border-left: 4px solid var(--team);
      border-radius: 0 var(--kl-radius) var(--kl-radius) 0;
      transition: background 0.2s;
    }
    .card:hover {
      background: var(--kl-card);
    }
    .card:hover .name {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .num {
      font-family: var(--kl-display);
      font-style: italic;
      font-weight: 800;
      font-size: 52px;
      line-height: 0.9;
      color: var(--team);
      margin-bottom: 8px;
    }
    .name {
      font-weight: 600;
      font-size: 16px;
    }
    .meta {
      font-size: 13px;
      color: var(--kl-muted);
    }
    .detail {
      margin-top: 8px;
      font-size: 13px;
      font-weight: 600;
    }
  `,
})
export class DriverCard {
  readonly driver = input.required<Driver>();
  readonly team = input.required<Team>();
  readonly detail = input('');
}
