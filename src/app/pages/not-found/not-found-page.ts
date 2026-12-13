import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faRoute } from '@fortawesome/free-solid-svg-icons';

/** Stran 404, ko pot ne obstaja. */
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, MatButton, FaIconComponent],
  template: `
    <div class="container page wrap">
      <fa-icon [icon]="faRoute" class="icon" />
      <p class="kicker">Napaka 404</p>
      <h1 class="display">Zapeljal si s proge</h1>
      <p class="muted">Strani, ki jo iščeš, ni. Vrni se na štartno črto.</p>
      <a mat-flat-button routerLink="/">Na domačo stran</a>
    </div>
  `,
  styles: `
    .wrap {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding-top: 80px;
    }
    .icon {
      font-size: 56px;
      color: var(--kl-red);
      animation: kl-fade-up 0.6s var(--kl-ease) both;
    }
    h1 {
      font-size: clamp(40px, 7vw, 72px);
    }
    a {
      margin-top: 16px;
    }
  `,
})
export class NotFoundPage {
  protected readonly faRoute = faRoute;
}
