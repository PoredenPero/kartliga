import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';

interface Unit {
  label: string;
  value: string;
}

/** Odštevanje do začetka dirke, osveži se vsako sekundo. */
@Component({
  selector: 'app-countdown',
  template: `
    <p class="visually-hidden">Do začetka: {{ summary() }}</p>
    <div class="units" aria-hidden="true">
      @for (unit of units(); track unit.label) {
        <div class="unit">
          @for (v of [unit.value]; track v) {
            <b animate.enter="flip">{{ v }}</b>
          }
          <small>{{ unit.label }}</small>
        </div>
      }
    </div>
  `,
  styles: `
    .units {
      display: flex;
      gap: 10px;
    }
    .unit {
      flex: 1;
      min-width: 64px;
      max-width: 84px;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid var(--kl-line);
      border-radius: var(--kl-radius);
      padding: 8px 6px;
      text-align: center;
      overflow: hidden;
    }
    b {
      display: block;
      font-family: var(--kl-display);
      font-size: var(--count-size, 36px);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    small {
      color: var(--kl-muted);
      font-size: 11px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .flip {
      animation: count-flip 0.35s var(--kl-ease);
    }
    @keyframes count-flip {
      from {
        transform: translateY(-60%);
        opacity: 0;
      }
    }
  `,
})
export class Countdown {
  /** Čas začetka v obliki ISO. */
  readonly target = input.required<string>();

  private readonly now = signal(Date.now());

  private readonly remaining = computed(() => Math.max(0, new Date(this.target()).getTime() - this.now()));

  protected readonly units = computed<Unit[]>(() => {
    const totalSeconds = Math.floor(this.remaining() / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return [
      { label: 'dni', value: pad(days) },
      { label: 'ur', value: pad(hours) },
      { label: 'min', value: pad(minutes) },
      { label: 'sek', value: pad(seconds) },
    ];
  });

  protected readonly summary = computed(() => {
    const [d, h, m] = this.units();
    return `${Number(d.value)} dni, ${Number(h.value)} ur in ${Number(m.value)} minut`;
  });

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
