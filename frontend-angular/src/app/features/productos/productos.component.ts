import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductosService, CrearProductoDto } from '../../core/services/productos.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="max-width: 720px; margin: 2rem auto; font-family: sans-serif;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <h2>Productos ({{ authService.usuarioActual() }})</h2>
        <button (click)="cerrarSesion()">Cerrar sesión</button>
      </div>

      <form (ngSubmit)="agregar()" style="display: flex; gap: 0.5rem; margin: 1rem 0; flex-wrap: wrap;">
        <input placeholder="Código (PRD-003)" [(ngModel)]="nuevo.codigo" name="codigo" required />
        <input placeholder="Nombre" [(ngModel)]="nuevo.nombre" name="nombre" required />
        <input type="number" step="0.01" placeholder="Precio" [(ngModel)]="nuevo.precio" name="precio" required />
        <input type="number" placeholder="Stock" [(ngModel)]="nuevo.stock" name="stock" required />
        <button type="submit">Agregar</button>
      </form>

      @if (mensajeError()) {
        <p style="color: crimson;">{{ mensajeError() }}</p>
      }

      <table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          @for (p of productosService.productos(); track p.id) {
            <tr>
              <td>{{ p.id }}</td>
              <td>{{ p.codigo }}</td>
              <td>{{ p.nombre }}</td>
              <td>{{ p.precio }}</td>
              <td>{{ p.stock }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class ProductosComponent implements OnInit {
  productosService = inject(ProductosService);
  authService = inject(AuthService);
  private router = inject(Router);

  mensajeError = signal<string | null>(null);
  nuevo: CrearProductoDto = { codigo: '', nombre: '', precio: 10, stock: 5 };

  ngOnInit() {
    this.productosService.cargarProductos().subscribe({
      error: () => this.mensajeError.set('No se pudieron cargar los productos.')
    });
  }

  agregar() {
    this.mensajeError.set(null);
    this.productosService.crearProducto(this.nuevo).subscribe({
      next: () => {
        this.nuevo = { codigo: '', nombre: '', precio: 10, stock: 5 };
      },
      error: () => this.mensajeError.set('Verifica los datos del producto.')
    });
  }

  cerrarSesion() {
    this.authService.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}