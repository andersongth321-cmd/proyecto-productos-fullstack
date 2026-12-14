import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  precio: number;
  stock: number;
}

export interface CrearProductoDto {
  codigo: string;
  nombre: string;
  precio: number;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7284/api/productos';

  productos = signal<Producto[]>([]);

  cargarProductos() {
    return this.http.get<Producto[]>(this.apiUrl).pipe(
      tap(lista => this.productos.set(lista))
    );
  }

  crearProducto(dto: CrearProductoDto) {
    return this.http.post<Producto>(this.apiUrl, dto).pipe(
      tap(nuevo => this.productos.update(actual => [...actual, nuevo]))
    );
  }
}