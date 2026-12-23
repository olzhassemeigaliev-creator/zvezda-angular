import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../services/zvezda-store.service';

@Component({
  selector: 'app-brand-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './brand-page.component.html',
  styleUrl: './brand-page.component.css',
})
export class BrandPageComponent {
  readonly store = inject(ZvezdaStoreService);
}