import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../../services/zvezda-store.service';

@Component({
  selector: 'app-flacons-tab',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './flacons-tab.component.html',
  styleUrl: './flacons-tab.component.css',
})
export class FlaconsTabComponent {
  readonly store = inject(ZvezdaStoreService);
}