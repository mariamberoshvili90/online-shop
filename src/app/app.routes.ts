import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home),
    title: 'Home | STEP TECH'
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products').then(m => m.Products),
    title: 'Shop | STEP TECH'
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./pages/product-details/product-details')
        .then(m => m.ProductDetails),
    title: 'Product Details | STEP TECH'
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/auth/login/login').then(m => m.Login),
    title: 'Sign In | STEP TECH'
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./pages/auth/register/register').then(m => m.Register),
    title: 'Create Account | STEP TECH'
  },
  {
    path: 'api-test',
    loadComponent: () =>
      import('./shared/components/api-test/api-test')
        .then(m => m.ApiTest)
  },
  {
    path: 'not-found',
    loadComponent: () =>
      import('./pages/not-found/not-found').then(m => m.NotFound),
    title: 'Page Not Found | STEP TECH'
  },
  {
    path: '**',
    redirectTo: 'not-found'
  }
];