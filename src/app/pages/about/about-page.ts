import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FASTEST_LAP_POINT, POINTS } from '../../core/league-data';
import { LeagueService } from '../../core/league.service';
import { PageHeader } from '../../shared/page-header';
import { TrackOutline } from '../../shared/track-outline';

interface ContactModel {
  name: string;
  email: string;
  message: string;
}

/** O ligi: opis, pravila (harmonika), proge in kontaktni obrazec. */
@Component({
  selector: 'app-about-page',
  imports: [
    FormField,
    MatButton,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
    FaIconComponent,
    PageHeader,
    TrackOutline,
  ],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {
  protected readonly league = inject(LeagueService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly icons = { faEnvelope, faPhone, faPaperPlane };
  protected readonly points = POINTS.join(', ');
  protected readonly fastestLapPoint = FASTEST_LAP_POINT;

  private readonly model = signal<ContactModel>({ name: '', email: '', message: '' });

  protected readonly contactForm = form(this.model, (p) => {
    required(p.name, { message: 'Vpiši svoje ime.' });
    required(p.email, { message: 'Vpiši e-poštni naslov.' });
    email(p.email, { message: 'E-poštni naslov ni pravilen.' });
    required(p.message, { message: 'Napiši sporočilo.' });
    minLength(p.message, 10, { message: 'Sporočilo naj ima vsaj 10 znakov.' });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.contactForm, async () => {
      this.snackBar.open('Hvala! Sporočilo je poslano (demo).', 'V redu', { duration: 4000 });
      this.model.set({ name: '', email: '', message: '' });
      this.contactForm().reset();
      return undefined;
    });
  }
}
