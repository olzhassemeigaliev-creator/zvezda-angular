import { Component, signal } from '@angular/core';
import { COLLECTION_LINES } from '../../../data/zvezda-catalog.data';

@Component({
  selector: 'app-lines-tab',
  standalone: true,
  template: `
    <div class="zvezda-flacons-grid">
      @for (line of lines(); track line.id) {
        <article class="zvezda-flacon-card">
          <h3>#0{{ line.order }} • {{ line.title }}</h3>
          <p>{{ line.visualIdea }}</p>
        </article>
      }
    </div>
  `,
})
export class LinesTabComponent {
  readonly lines = signal(COLLECTION_LINES);
}