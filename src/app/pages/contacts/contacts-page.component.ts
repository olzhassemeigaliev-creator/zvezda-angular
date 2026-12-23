import { Component } from '@angular/core';

@Component({
  selector: 'app-contacts-page',
  standalone: true,
  template: `
    <section class="zvezda-section">
      <h2>Контакты</h2>
      <p>Связь: Zvezda&#64;zvezda.ru</p>
    </section>
  `,
})
export class ContactsPageComponent {}