import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZvezdaStoreService } from '../../services/zvezda-store.service';

@Component({
  selector: 'app-contacts-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contacts-page.component.html',
  styleUrl: './contacts-page.component.css',
})
export class ContactsPageComponent {
  readonly store = inject(ZvezdaStoreService);
}