import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="max-width: 360px; margin: 4rem auto; font-family: sans-serif;">
      <h2>Iniciar sesión</h2>
      <form (ngSubmit)="onSubmit()">
        <div style="margin-bottom: 1rem;">
          <label>Usuario</label><br />
          <input name="usuario" [(ngModel)]="usuario" required style="width: 100%; padding: 0.4rem;" />
        </div>
        <div style="margin-bottom: 1rem;">
          <label>Contraseña</label><br />
          <input type="password" name="password" [(ngModel)]="password" required style="width: 100%; padding: 0.4rem;" />
        </div>
        <button type="submit" [disabled]="cargando()" style="padding: 0.5rem 1rem;">
          {{ cargando() ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
      @if (error()) {
        <p style="color: crimson; margin-top: 0.75rem;">{{ error() }}</p>
      }
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  usuario = 'admin';
  password = '';
  cargando = signal(false);
  error = signal<string | null>(null);

  onSubmit() {
    this.cargando.set(true);
    this.error.set(null);

    this.authService.inicializarCsrf().subscribe({
      next: () => {
        this.authService.login({ usuario: this.usuario, password: this.password }).subscribe({
          next: () => {
            this.cargando.set(false);
            this.router.navigate(['/productos']);
          },
          error: () => {
            this.cargando.set(false);
            this.error.set('Credenciales inválidas.');
          }
        });
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('No se pudo conectar con el servidor.');
      }
    });
  }
}