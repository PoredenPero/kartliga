import { Component, input } from '@angular/core';

export type BadgeTone = 'success' | 'warning' | 'neutral' | 'danger' | 'role';

/** Barvna oznaka stanja, npr. »Prijave odprte«, »Končano«, »+5 s kazen«. */
@Component({
  selector: 'app-status-badge',
  template: `{{ label() }}`,
  host: {
    '[class]': '"badge badge-" + tone()',
    '[class.with-dot]': 'dot()',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      line-height: 1;
      padding: 5px 8px;
      border-radius: 2px;
      white-space: nowrap;
    }
    :host(.with-dot)::before {
      content: '';
      width: 6px;
      height: 6px;
      background: currentColor;
    }
    :host(.badge-success) { color: var(--kl-green); background: rgba(61, 220, 132, 0.12); }
    :host(.badge-warning) { color: var(--kl-gold); background: rgba(255, 204, 51, 0.12); }
    :host(.badge-warning)::before { animation: kl-pulse 1.4s infinite; }
    :host(.badge-neutral) { color: var(--kl-muted); background: rgba(163, 171, 189, 0.12); }
    :host(.badge-danger) { color: #ff6b7a; background: rgba(255, 51, 71, 0.14); }
    :host(.badge-role) { color: var(--kl-purple); background: rgba(185, 140, 255, 0.14); }
  `,
})
export class StatusBadge {
  readonly label = input.required<string>();
  readonly tone = input<BadgeTone>('neutral');
  readonly dot = input(true);
}
