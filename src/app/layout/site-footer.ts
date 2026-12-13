import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faLocationDot, faPhone, faUserGear } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../core/auth.service';
import { NAV_LINKS } from '../core/nav';

/** Noga: povezave, kontakt in demo preklop vloge za predstavitev. */
@Component({
  selector: 'app-site-footer',
  host: { role: 'contentinfo' },
  imports: [RouterLink, FaIconComponent, MatButton, MatMenu, MatMenuItem, MatMenuTrigger],
  template: `
    <div class="stripe check" aria-hidden="true"></div>
    <div class="container cols">
      <div>
        <p class="logo">KART<em>LIGA</em></p>
        <p class="muted">Prijave na dirke, rezultati in lestvica amaterske karting lige na enem mestu.</p>
      </div>
      <nav aria-label="Povezave v nogi">
        <h2 class="head">Strani</h2>
        <ul>
          @for (link of links; track link.path) {
            <li><a [routerLink]="link.path">{{ link.label }}</a></li>
          }
        </ul>
      </nav>
      <div>
        <h2 class="head">Kontakt</h2>
        <ul>
          <li><fa-icon [icon]="faEnvelope" /><a href="mailto:info@kartliga.si">info&#64;kartliga.si</a></li>
          <li><fa-icon [icon]="faPhone" />041 123 456</li>
          <li><fa-icon [icon]="faLocationDot" />Ptuj, Slovenija</li>
        </ul>
      </div>
      <div>
        <h2 class="head">Predstavitev</h2>
        <p class="muted small">Prijava je za zdaj samo demo. Preizkusi, kaj vidi posamezna vloga:</p>
        <button mat-stroked-button [matMenuTriggerFor]="roles">
          <fa-icon [icon]="faUserGear" class="gap" />Preklopi vlogo
        </button>
        <mat-menu #roles="matMenu">
          <button mat-menu-item (click)="auth.logout()">Obiskovalec (neprijavljen)</button>
          <button mat-menu-item (click)="auth.loginAs('voznik')">Voznik</button>
          <button mat-menu-item (click)="auth.loginAs('sodnik')">Sodnik</button>
          <button mat-menu-item (click)="auth.loginAs('admin')">Administrator</button>
        </mat-menu>
      </div>
    </div>
    <div class="container bottom">
      <span>© 2026 KartLiga</span>
      <span>Šolski projekt · Angular, Angular Material, Font Awesome</span>
    </div>
  `,
  styles: `
    :host {
      display: block;
      background: var(--kl-panel);
      border-top: 1px solid var(--kl-line);
      margin-top: 40px;
    }
    .stripe {
      height: 10px;
      opacity: 0.18;
    }
    .cols {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
      gap: 32px;
      padding-top: 40px;
      padding-bottom: 32px;
    }
    .logo {
      margin: 0 0 8px;
      font-family: var(--kl-display);
      font-style: italic;
      font-weight: 800;
      font-size: 30px;
    }
    .logo em {
      font-style: inherit;
      color: var(--kl-red);
    }
    .head {
      font-size: 12px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: var(--kl-muted);
      margin: 0 0 12px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 8px;
      font-size: 14px;
    }
    li fa-icon {
      width: 16px;
      margin-right: 10px;
      color: var(--kl-red);
    }
    a {
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .small {
      font-size: 13px;
      margin: 0 0 12px;
    }
    .gap {
      margin-right: 8px;
    }
    .bottom {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding-top: 16px;
      padding-bottom: 24px;
      border-top: 1px solid var(--kl-line);
      font-size: 13px;
      color: var(--kl-muted);
    }
    @media (max-width: 900px) {
      .cols {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 560px) {
      .cols {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class SiteFooter {
  protected readonly auth = inject(AuthService);
  protected readonly links = NAV_LINKS;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faPhone = faPhone;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faUserGear = faUserGear;
}
