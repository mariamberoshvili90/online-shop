import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_URL } from '../config/api.config';
import { Product } from '../models/product.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly http = inject(HttpClient);

  getProducts(
    page: number = 1,
    take: number = 10
  ): Observable<ApiResponse<Product>> {

    const params = new HttpParams()
      .set('Take', take)
      .set('Page', page);

    return this.http.get<ApiResponse<Product>>(
      `${API_URL}/products`,
      {
        params,
        headers: {
          Accept: 'text/plain'
        }
      }
    );
  }
}