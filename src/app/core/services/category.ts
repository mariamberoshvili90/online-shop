import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { API_URL } from '../config/api.config';
import { Category } from '../models/product.model';
import { CategoryApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly http = inject(HttpClient);

  getCategories(): Observable<Category[]> {
    return this.http
      .get<CategoryApiResponse>(`${API_URL}/categories`, {
        headers: {
          Accept: 'text/plain'
        }
      })
      .pipe(
        map(response => response.data)
      );
  }
}