import { Component, input } from '@angular/core';

/** Naslov strani: nadnaslov, velik naslov, opis in prostor za gumbe (ng-content). */
@Component({
  selector: 'app-page-header',
  template: `
    <div class="text anim-up">
      @if (kicker()) {
        <p class="kicker">{{ kicker() }}</p>
      }
      <h1 class="display">{{ title() }}</h1>
      @if (description()) {
        <p class="muted desc">{{ description() }}</p>
      }
    </div>
    <div class="actions anim-up" style="--i: 1">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      flex-wrap: wrap;
      margin-bottom: 28px;
    }
    .kicker {
      margin: 0 0 6px;
    }
    h1 {
      font-size: clamp(38px, 6vw, 56px);
    }
    .desc {
      margin: 10px 0 0;
      max-width: 620px;
    }
    .actions:empty {
      display: none;
    }
  `,
})
export class PageHeader {
  readonly kicker = input('');
  readonly title = input.required<string>();
  readonly description = input('');
}
