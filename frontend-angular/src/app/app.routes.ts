import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { ProductosComponent } from './features/productos/productos.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'productos', component: ProductosComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: '**', redirectTo: 'productos' }
];