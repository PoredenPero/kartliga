import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit, validate } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../core/auth.service';
import { DriverClass } from '../../core/models';
import { AuthShell } from '../../shared/auth-shell';

interface RegisterModel {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  driverClass: DriverClass;
  rules: boolean;
}

/** Registracija novega voznika (DEMO: podatki se ne shranijo na strežnik). */
@Component({
  selector: 'app-register-page',
  imports: [
    FormField,
    RouterLink,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
    MatHint,
    MatButton,
    MatCheckbox,
    MatChipListbox,
    MatChipOption,
    FaIconComponent,
    AuthShell,
  ],
  templateUrl: './register-page.html',
  styleUrl: '../../shared/auth-form.css',
})
export class RegisterPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly faUserPlus = faUserPlus;

  private readonly model = signal<RegisterModel>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    driverClass: 'Senior',
    rules: false,
  });

  protected readonly registerForm = form(this.model, (p) => {
    required(p.firstName, { message: 'Vpiši ime.' });
    required(p.lastName, { message: 'Vpiši priimek.' });
    required(p.email, { message: 'Vpiši e-poštni naslov.' });
    email(p.email, { message: 'E-poštni naslov ni pravilen.' });
    required(p.password, { message: 'Vpiši geslo.' });
    minLength(p.password, 8, { message: 'Geslo mora imeti vsaj 8 znakov.' });
    validate(p.rules, ({ value }) =>
      value() ? undefined : { kind: 'rules', message: 'Za registracijo moraš sprejeti pravila lige.' },
    );
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.registerForm, async () => {
      const { firstName, lastName, email: address } = this.model();
      this.auth.register(`${firstName} ${lastName}`, address);
      this.snackBar.open('Račun je ustvarjen. Profil voznika čaka na potrditev administratorja.', 'V redu', {
        duration: 5000,
      });
      await this.router.navigateByUrl('/dirke');
      return undefined;
    });
  }
}
