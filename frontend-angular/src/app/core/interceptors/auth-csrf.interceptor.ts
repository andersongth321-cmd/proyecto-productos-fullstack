import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

export const authCsrfInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  let headers = req.headers;
  const isMutating = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method.toUpperCase());

  if (isMutating) {
    const xsrfToken = getCookie('XSRF-TOKEN');
    if (xsrfToken) {
      headers = headers.set('X-XSRF-TOKEN', xsrfToken);
    }
  }

  const authReq = req.clone({
    withCredentials: true,
    headers
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.limpiarEstadoLocal();
        router.navigate(['/login'], { queryParams: { motivo: 'sesion-expirada' } });
      } else if (error.status === 403) {
        alert('Acceso denegado: no tienes permisos o el token de seguridad (CSRF) no es válido.');
      }
      return throwError(() => error);
    })
  );
};