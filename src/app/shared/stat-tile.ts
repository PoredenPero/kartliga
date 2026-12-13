import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/** Okvirček z oznako in veliko številko (statistika). */
@Component({
  selector: 'app-stat-tile',
  imports: [FaIconComponent],
  template: `
    <p class="label">
      @if (icon(); as icon) {
        <fa-icon [icon]="icon" />
      }
      {{ label() }}
    </p>
    <p class="value" [class]="'tone-' + tone()">{{ value() }}</p>
    @if (note()) {
      <p class="note">{{ note() }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
      border-top: 2px solid var(--kl-line);
      padding: 12px 0 4px;
    }
    p {
      margin: 0;
    }
    .label {
      color: var(--kl-muted);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .value {
      font-family: var(--kl-display);
      font-weight: 700;
      font-size: 38px;
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }
    .tone-purple { color: var(--kl-purple); }
    .tone-gold { color: var(--kl-gold); }
    .note {
      font-size: 13px;
      color: var(--kl-muted);
    }
  `,
})
export class StatTile {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly note = input('');
  readonly icon = input<IconDefinition | null>(null);
  readonly tone = input<'default' | 'purple' | 'gold'>('default');
}
