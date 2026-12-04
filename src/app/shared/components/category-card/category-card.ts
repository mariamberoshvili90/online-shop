import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Category } from '../../../core/models/product.model';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './category-card.html',
  styleUrl: './category-card.scss'
})
export class CategoryCard {
  readonly category = input.required<Category>();
}