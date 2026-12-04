
import { Component, input } from '@angular/core';
import { CurrencyPipe,DecimalPipe  } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe,DecimalPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
