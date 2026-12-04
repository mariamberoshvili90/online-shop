import { Category } from './product.model';

export interface PaginatedData<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiResponse<T> {
  data: PaginatedData<T>;
  meta: {
    name: string;
    description: string;
    website: string;
    location: string;
    email: string;
  };
}

export interface CategoryApiResponse {
  data: Category[];
  meta: {
    name: string;
    description: string;
    website: string;
    location: string;
    email: string;
  };
}
