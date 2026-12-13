import { Component, input } from '@angular/core';

/** Obris proge (SVG), ki se ob prikazu »izriše«, kot da kart vozi po njej. */
@Component({
  selector: 'app-track-outline',
  template: `
    <svg viewBox="0 0 200 80" aria-hidden="true" focusable="false">
      <path class="base" [attr.d]="path()" />
      <path class="line" [attr.d]="path()" pathLength="1" [style.stroke]="color()" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    path {
      fill: none;
      stroke-width: 4;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .base {
      stroke: #232837;
      stroke-width: 9;
    }
    .line {
      stroke-dasharray: 1;
      animation: kl-draw 1.6s var(--kl-ease) both 0.15s;
    }
  `,
})
export class TrackOutline {
  readonly path = input.required<string>();
  readonly color = input('#ff3347');
}
