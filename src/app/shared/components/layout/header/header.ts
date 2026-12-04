import {
  Component,
  inject,
  signal,
  OnInit
} from '@angular/core';

import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { CategoryService } from '../../../../core/services/category';
import { Category } from '../../../../core/models/product.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  private readonly router = inject(Router);
  private readonly categoryService = inject(CategoryService);

  readonly categories = signal<Category[]>([]);
  readonly isLoadingCategories = signal(false);
  readonly categoryError = signal<string | null>(null);

  readonly isMobileMenuOpen = signal(false);
  readonly isCategoriesOpen = signal(false);

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoadingCategories.set(true);
    this.categoryError.set(null);

    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoadingCategories.set(false);
      },
      error: (error: unknown) => {
        console.error('Categories loading error:', error);
        this.categoryError.set('Categories could not be loaded.');
        this.isLoadingCategories.set(false);
      }
    });
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(value => !value);
    this.isCategoriesOpen.set(false);
  }

  toggleCategories(): void {
    this.isCategoriesOpen.update(value => !value);
  }

  closeMenus(): void {
    this.isMobileMenuOpen.set(false);
    this.isCategoriesOpen.set(false);
  }

  openCategory(categoryId: number): void {
    this.closeMenus();

    this.router.navigate(['/products'], {
      queryParams: { categoryId }
    });
  }

  onSearch(event: SubmitEvent, searchValue: string): void {
    event.preventDefault();

    const search = searchValue.trim();

    if (!search) {
      return;
    }

    this.closeMenus();

    this.router.navigate(['/products'], {
      queryParams: { search }
    });
  }
}