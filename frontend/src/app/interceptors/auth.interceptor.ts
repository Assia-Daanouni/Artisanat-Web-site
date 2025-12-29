import { Injectable } from '@angular/core';
import { 
  HttpInterceptor, 
  HttpRequest, 
  HttpHandler, 
  HttpEvent, 
  HttpErrorResponse 
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('=== AUTH INTERCEPTOR START ===');
    console.log('Request URL:', req.url);
    console.log('Request Method:', req.method);
    
    const token = this.authService.getToken();
    console.log('Token available:', !!token);
    
    // Liste EXPLICITE des routes publiques
    const publicRoutes = [
      '/api/auth/login',
      '/api/auth/register',
      '/api/auth/refresh',
      '/api/products/public',
      '/api/categories/public',
      '/api/cart/public'
    ];
    
    const isPublicRoute = publicRoutes.some(route => req.url.includes(route));
    console.log('Is public route:', isPublicRoute);
    
    let authReq = req;
    
    // Cas spécial : /api/auth/me nécessite un token même si c'est une route /auth/
    const isAuthMeEndpoint = req.url.includes('/api/auth/me');
    
    if (token && (isAuthMeEndpoint || !isPublicRoute)) {
      console.log('Adding Authorization header');
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log('Authorization header added for:', req.url);
    } else {
      console.log('Not adding Authorization header');
    }
    
    console.log('=== AUTH INTERCEPTOR END ===');
    
    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Interceptor error:', error);
        
        if (error.status === 401 || error.status === 403) {
          console.log('Unauthorized/Forbidden - Token might be invalid');
          // Ne pas déconnecter immédiatement pour /api/auth/me
          if (!req.url.includes('/api/auth/me')) {
            this.authService.logout();
            this.router.navigate(['/login']);
          }
        }
        
        return throwError(() => error);
      })
    );
  }
}