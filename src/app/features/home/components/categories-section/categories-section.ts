import {
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

import { Category } from '../../../../core/models/product.model';
import { CategoryService } from '../../../../core/services/category';
import { CategoryCard } from '../../../../shared/components/category-card/category-card';

@Component({
  selector: 'app-categories-section',
  standalone: true,
  imports: [RouterLink, CategoryCard],
  templateUrl: './categories-section.html',
  styleUrl: './categories-section.scss'
})
export class CategoriesSection implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly destroyRef = inject(DestroyRef);

  readonly categories = signal<Category[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.categoryService
      .getCategories()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (categories) => {
          this.categories.set(categories);
        },
        error: () => {
          this.errorMessage.set(
            'Unable to load categories. Please try again.'
          );
        }
      });
  }
}