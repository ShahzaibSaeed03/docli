import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { API_ENDPOINTS } from '../../core/constants/api-endpoint';

/* =======================
   Interfaces
======================= */

export interface TokenData {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface AuthResponse {
  status: boolean;
  message: string;
  data?: TokenData;
}

export interface RefreshResponse {
  status: boolean;
  message: string;
  data: TokenData;
}

/* =======================
   Service
======================= */

@Injectable({ providedIn: 'root' })
export class AuthService {

  private ACCESS_TOKEN_KEY = 'access_token';
  private REFRESH_TOKEN_KEY = 'refresh_token';

  constructor(private http: HttpClient) {}

  /* =======================
     AUTH APIS
  ======================= */

  login(payload: { email: string; password: string }) {
    return this.http.post<AuthResponse>(
      API_ENDPOINTS.auth.login,
      payload
    );
    // ❌ token yahan save mat karo
    // interceptor / component handle karega
  }

  register(payload: { email: string; password: string; full_name?: string }) {
    return this.http.post<AuthResponse>(
      API_ENDPOINTS.auth.register,
      payload
    );
  }

  refreshToken() {
    return this.http.post<RefreshResponse>(
      API_ENDPOINTS.auth.refresh,
      {
        refresh_token: this.getRefreshToken(),
      }
    );
  }

  logout() {
    return this.http.post(
      API_ENDPOINTS.auth.logout,
      {}
    ).pipe(
      tap(() => this.clearSession())
    );
  }

  /* =======================
     TOKEN HELPERS
  ======================= */

  saveTokens(tokens: TokenData) {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, tokens.access_token);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, tokens.refresh_token);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  clearSession() {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }
}
