import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INITIAL_FLACONS } from '../../../data/zvezda-catalog.data';

@Component({
  selector: 'app-flacons-tab',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="zvezda-flacons-grid">
      @for (flacon of flacons(); track flacon.id) {
        <article class="zvezda-flacon-card">
          <h3>{{ flacon.name }}</h3>
          <p>{{ flacon.scentProfile }}</p>
          <a class="zvezda-collect-btn" [routerLink]="['/catalog', flacon.id]">Открыть</a>
        </article>
      }
    </div>
  `,
})
export class FlaconsTabComponent {
  readonly flacons = signal(INITIAL_FLACONS);
}