import {
  Component,
  inject,
  signal,
  OnInit
} from '@angular/core';

import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-api-test',
  standalone: true,
  templateUrl: './api-test.html',
  styleUrl: './api-test.scss'
})
export class ApiTest implements OnInit {

  private readonly productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getProducts(1, 10).subscribe({
      next: (response) => {
        this.products.set(response.data.items);
        this.isLoading.set(false);

        console.log('API Response:', response);
        console.log('Products:', response.data.items);
      },

      error: (error: unknown) => {
        console.error('API Error:', error);

        this.errorMessage.set(
          'პროდუქტების ჩატვირთვა ვერ მოხერხდა.'
        );

        this.isLoading.set(false);
      }
    });
  }
}