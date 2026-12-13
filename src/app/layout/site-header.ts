import { Component, computed, inject, output } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatToolbar } from '@angular/material/toolbar';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBars,
  faChevronDown,
  faFlagCheckered,
  faGaugeHigh,
  faGavel,
  faRightFromBracket,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../core/auth.service';
import { NAV_LINKS, ROLE_LABELS } from '../core/nav';
import { StatusBadge } from '../shared/status-badge';

/** Glava: logotip, glavna navigacija in meni prijavljenega uporabnika. */
@Component({
  selector: 'app-site-header',
  host: { role: 'banner' },
  imports: [
    MatToolbar,
    MatButton,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatDivider,
    RouterLink,
    RouterLinkActive,
    FaIconComponent,
    StatusBadge,
  ],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly menuToggle = output<void>();

  protected readonly links = NAV_LINKS;
  protected readonly icons = {
    faFlagCheckered,
    faBars,
    faUser,
    faChevronDown,
    faGavel,
    faGaugeHigh,
    faRightFromBracket,
  };

  protected readonly initials = computed(() =>
    (this.auth.user()?.name ?? '')
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );

  protected readonly roleLabel = computed(() => {
    const role = this.auth.role();
    return role ? ROLE_LABELS[role] : '';
  });

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
