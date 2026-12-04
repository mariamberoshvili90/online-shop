
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';
import {  ProductCardComponent } from '../../../../shared/components/product-card/product-card';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './featured-products.html',
  styleUrl: './featured-products.scss'
})
export class FeaturedProductsComponent implements OnInit {

  private readonly productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getProducts(1, 8).subscribe({
      next: (response) => {
        const featured = [...response.data.items]
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 4);

        this.products.set(featured);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set(
          'Unable to load featured products. Please try again.'
        );
        this.isLoading.set(false);
      }
    });
  }
}
