import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { Passport } from '../_models/passport';

export interface LoginData {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class PassportService {

  private _storage_key = 'passport';
  private _api_url = environment.baseUrl + 'api';
  private _http = inject(HttpClient);

  data = signal<Passport | undefined>(undefined);

  constructor() {
    this.getPassportFromLocalStorage();
  }

  // ================= LocalStorage =================
  private getPassportFromLocalStorage(): void {
    const jsonStr = localStorage.getItem(this._storage_key);
    if (!jsonStr) return;

    try {
      const passport = JSON.parse(jsonStr) as Passport;
      this.data.set(passport);
    } catch (error) {
      console.error(error);
    }
  }

  private savePassportToLocalStorage(): void {
    const passport = this.data();
    if (!passport) return;

    localStorage.setItem(this._storage_key, JSON.stringify(passport));
  }

  clearPassport(): void {
    localStorage.removeItem(this._storage_key);
    this.data.set(undefined);
  }

  // ================= HTTP (Login) =================
  async get(loginData: LoginData): Promise<string> {
    try {
      const url = this._api_url + '/auth/login';

      const accessToken = await firstValueFrom(
        this._http.post<string>(url, loginData)
      );

      this.data.set({ access_token: accessToken });
      this.savePassportToLocalStorage();

      return '';
    } catch (error: any) {
      return error?.error ?? 'login failed';
    }
  }

  // ================= Helper =================
  isLoggedIn(): boolean {
    return !!this.data();
  }

  getAccessToken(): string | undefined {
    return this.data()?.access_token;
  }
}
