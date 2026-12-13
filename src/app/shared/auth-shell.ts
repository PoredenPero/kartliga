import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faFlagCheckered } from '@fortawesome/free-solid-svg-icons';

/** Skupna postavitev strani za prijavo in registracijo: levo dirkalna slika, desno obrazec. */
@Component({
  selector: 'app-auth-shell',
  imports: [RouterLink, FaIconComponent],
  template: `
    <section class="shell surface anim-up">
      <div class="art">
        <div class="stripe check" aria-hidden="true"></div>
        <fa-icon [icon]="faFlagCheckered" class="flag" />
        <p class="kicker">{{ kicker() }}</p>
        <h1 class="display">{{ title() }}</h1>
        <p class="muted">{{ text() }}</p>
      </div>
      <div class="form">
        <nav class="switch" aria-label="Prijava ali registracija">
          <a routerLink="/prijava" [class.on]="mode() === 'prijava'" [attr.aria-current]="mode() === 'prijava' ? 'page' : null">Prijava</a>
          <a routerLink="/registracija" [class.on]="mode() === 'registracija'" [attr.aria-current]="mode() === 'registracija' ? 'page' : null">Registracija</a>
        </nav>
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    .shell {
      display: grid;
      grid-template-columns: 1fr 1fr;
      overflow: hidden;
      max-width: 980px;
      margin: 0 auto;
    }
    .art {
      position: relative;
      overflow: hidden;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      min-height: 460px;
      background: #1b0a0f;
      border-right: 6px solid var(--kl-red);
    }
    .stripe {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 36px;
      opacity: 0.12;
      animation: kl-stripe 2s linear infinite;
    }
    .flag {
      font-size: 40px;
      color: var(--kl-text);
      margin-bottom: auto;
    }
    h1 {
      font-size: clamp(40px, 5vw, 58px);
      margin: 6px 0 10px;
    }
    .art p {
      margin: 0;
    }
    .form {
      padding: 36px 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .switch {
      display: flex;
      gap: 4px;
      background: var(--kl-bg);
      border: 1px solid var(--kl-line);
      border-radius: var(--kl-radius);
      padding: 4px;
      width: fit-content;
      margin-bottom: 24px;
    }
    .switch a {
      padding: 8px 18px;
      border-radius: 2px;
      font-size: 14px;
      font-weight: 500;
      color: var(--kl-muted);
      text-decoration: none;
    }
    .switch a.on {
      background: var(--kl-raised);
      color: var(--kl-text);
    }
    @media (max-width: 760px) {
      .shell {
        grid-template-columns: 1fr;
      }
      .art {
        min-height: 220px;
        padding: 28px;
      }
      .form {
        padding: 28px 20px;
      }
    }
  `,
})
export class AuthShell {
  readonly mode = input.required<'prijava' | 'registracija'>();
  readonly kicker = input('');
  readonly title = input.required<string>();
  readonly text = input('');

  protected readonly faFlagCheckered = faFlagCheckered;
}
