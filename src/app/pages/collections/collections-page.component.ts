import { Component, inject } from '@angular/core';
import { ZvezdaStoreService } from '../../services/zvezda-store.service';

@Component({
  selector: 'app-collections-page',
  standalone: true,
  templateUrl: './collections-page.component.html',
  styleUrl: './collections-page.component.css',
})
export class CollectionsPageComponent {
  readonly store = inject(ZvezdaStoreService);
}