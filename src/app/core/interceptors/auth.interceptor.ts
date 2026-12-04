import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { StorageService } from '../services/storage.service';
import { API_KEY } from '../config/api.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const storageService = inject(StorageService);

  let headers = req.headers;

  // API Key
  if (API_KEY && API_KEY !== 'YOUR_API_KEY') {
    headers = headers.set('X-STEP-KEY', API_KEY);
  }

  // JWT Token
  const token = storageService.getAccessToken();

  if (token) {
    headers = headers.set(
      'Authorization',
      `Bearer ${token}`
    );
  }

  const modifiedRequest = req.clone({
    headers
  });

  return next(modifiedRequest);
};