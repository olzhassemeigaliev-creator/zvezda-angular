import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../services/zvezda-store.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  readonly store = inject(ZvezdaStoreService);
}