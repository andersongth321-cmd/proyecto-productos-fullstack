import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7284';

  usuarioActual = signal<string | null>(null);

  inicializarCsrf() {
    return this.http.get(`${this.apiUrl}/antiforgery/token`);
  }

  login(credentials: { usuario: string; password: string }) {
    return this.http.post<{ usuario: string }>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(res => this.usuarioActual.set(res.usuario))
    );
  }

  verificarSesion() {
    return this.http.get<{ usuario: string }>(`${this.apiUrl}/auth/me`).pipe(
      tap({
        next: res => this.usuarioActual.set(res.usuario),
        error: () => this.usuarioActual.set(null)
      })
    );
  }

  logout() {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}).pipe(
      tap(() => this.limpiarEstadoLocal())
    );
  }

  limpiarEstadoLocal() {
    this.usuarioActual.set(null);
  }
}