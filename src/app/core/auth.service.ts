import { DOCUMENT, Service, computed, effect, inject, signal } from '@angular/core';
import { DEMO_USERS } from './league-data';
import { Role, User } from './models';

const STORAGE_KEY = 'kartliga-uporabnik';

/**
 * Prijava uporabnika (DEMO).
 * Prave avtentikacije še ni: gesla se ne preverjajo. Prijavljeni uporabnik se hrani v
 * sessionStorage, da osvežitev strani ne odjavi. Kasneje bo login() poslal e-pošto in geslo
 * zaledju in dobil JWT žeton.
 */
@Service()
export class AuthService {
  private readonly storage = inject(DOCUMENT).defaultView?.sessionStorage ?? null;
  private readonly currentUser = signal<User | null>(this.restore());

  constructor() {
    effect(() => {
      const user = this.currentUser();
      if (user) {
        this.storage?.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        this.storage?.removeItem(STORAGE_KEY);
      }
    });
  }

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly role = computed<Role | null>(() => this.currentUser()?.role ?? null);

  /** Demo prijava: znan e-naslov prijavi tega uporabnika, vsak drug pa novega voznika. */
  login(email: string): User {
    const known = DEMO_USERS.find((u) => u.email === email.trim().toLowerCase());
    const user = known ?? { id: 99, name: email.split('@')[0], email, role: 'voznik' as const };
    this.currentUser.set(user);
    return user;
  }

  /** Hiter preklop vloge za predstavitev aplikacije. */
  loginAs(role: Role): void {
    const user = DEMO_USERS.find((u) => u.role === role);
    if (user) {
      this.currentUser.set(user);
    }
  }

  register(name: string, email: string): User {
    const user: User = { id: 100, name, email, role: 'voznik' };
    this.currentUser.set(user);
    return user;
  }

  logout(): void {
    this.currentUser.set(null);
  }

  hasRole(roles: Role[]): boolean {
    const role = this.role();
    return role !== null && roles.includes(role);
  }

  private restore(): User | null {
    try {
      const saved = this.storage?.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as User) : null;
    } catch {
      return null;
    }
  }
}
