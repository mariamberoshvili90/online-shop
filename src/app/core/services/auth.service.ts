import { Injectable, inject, signal, computed } from '@angular/core';

import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly storageService = inject(StorageService);

  private readonly accessToken = signal<string | null>(
    this.storageService.getAccessToken()
  );

  readonly isAuthenticated = computed(
    () => !!this.accessToken()
  );

  readonly token = this.accessToken.asReadonly();

  setSession(token: string): void {
    this.storageService.setAccessToken(token);
    this.accessToken.set(token);
  }

  logout(): void {
    this.storageService.removeAccessToken();
    this.accessToken.set(null);
  }
}