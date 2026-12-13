import { Component, inject, input, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../core/auth.service';
import { AuthShell } from '../../shared/auth-shell';

interface LoginModel {
  email: string;
  password: string;
}

/** Prijava v račun (DEMO: geslo se ne preverja). Obrazec uporablja Signal Forms. */
@Component({
  selector: 'app-login-page',
  imports: [FormField, MatFormField, MatLabel, MatInput, MatError, MatHint, MatButton, FaIconComponent, AuthShell],
  templateUrl: './login-page.html',
  styleUrl: '../../shared/auth-form.css',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  /** Kam naj se uporabnik vrne po prijavi (?nazaj=/admin). */
  readonly nazaj = input<string>();

  protected readonly faRightToBracket = faRightToBracket;

  private readonly model = signal<LoginModel>({ email: '', password: '' });

  protected readonly loginForm = form(this.model, (p) => {
    required(p.email, { message: 'Vpiši e-poštni naslov.' });
    email(p.email, { message: 'E-poštni naslov ni pravilen.' });
    required(p.password, { message: 'Vpiši geslo.' });
    minLength(p.password, 6, { message: 'Geslo ima vsaj 6 znakov.' });
  });

  protected readonly demoAccounts = [
    { email: 'luka@kartliga.si', role: 'voznik' },
    { email: 'sodnik@kartliga.si', role: 'sodnik' },
    { email: 'admin@kartliga.si', role: 'administrator' },
  ];

  protected useDemo(address: string): void {
    this.model.set({ email: address, password: 'demo1234' });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.loginForm, async () => {
      const user = this.auth.login(this.model().email);
      this.snackBar.open(`Pozdravljen, ${user.name}!`, 'V redu', { duration: 3000 });
      await this.router.navigateByUrl(this.nazaj() ?? '/');
      return undefined;
    });
  }
}
