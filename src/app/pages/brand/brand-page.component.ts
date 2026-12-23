import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './brand-page.component.html',
  styleUrl: './brand-page.component.css',
})
export class BrandPageComponent {}