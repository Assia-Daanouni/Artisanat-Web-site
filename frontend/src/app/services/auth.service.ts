import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  provider?: string;
}

export interface AuthResponse {
  token?: string;
  email?: string;
  name?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    console.log('AuthService initialisé');
    this.loadUserFromStorage();
    this.checkUrlForOAuthToken(); // Vérifier si on revient d'OAuth
  }

  // Vérifie si l'URL contient un token OAuth (après redirection)
  private checkUrlForOAuthToken(): void {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const email = urlParams.get('email');
    const name = urlParams.get('name');

    if (token && email) {
      console.log('Token OAuth détecté dans l\'URL');
      this.handleOAuthSuccess(token, email, name || '');
      
      // Nettoyer l'URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  private handleOAuthSuccess(token: string, email: string, name: string): void {
    console.log('Gestion du succès OAuth:', { token, email, name });
    
    // Sauvegarder le token
    localStorage.setItem('token', token);
    
    // Créer un utilisateur temporaire
    const tempUser: User = {
      id: 0,
      email: email,
      name: name,
      role: 'USER',
      provider: 'GOOGLE'
    };
    
    localStorage.setItem('user', JSON.stringify(tempUser));
    this.currentUserSubject.next(tempUser);
    
    // Rediriger vers la page d'accueil
    setTimeout(() => {
      window.location.href = '/';
    }, 100);
  }

  // MODIFIEZ CETTE MÉTHODE :
  loginWithGoogle(): void {
    console.log('Début de la connexion Google...');
    
    // URL de redirection vers le backend OAuth2
    const googleAuthUrl = 'http://localhost:8080/oauth2/authorization/google';
    
    console.log('Redirection vers:', googleAuthUrl);
    window.location.href = googleAuthUrl;
  }

  // OU méthode alternative avec popup (optionnelle)
  loginWithGooglePopup(): void {
    // Dimensions de la popup
    const width = 600;
    const height = 600;
    const left = (screen.width - width) / 2;
    const top = (screen.height - height) / 2;
    
    // Ouvrir une popup pour l'authentification Google
    const popup = window.open(
      'http://localhost:8080/oauth2/authorization/google',
      'google-login',
      `width=${width},height=${height},left=${left},top=${top}`
    );
    
    // Vérifier périodiquement si la popup est fermée
    const checkPopup = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(checkPopup);
        console.log('Popup Google fermée');
        
        // Vérifier si un token a été stocké (via l'URL ou autre)
        this.checkUrlForOAuthToken();
      }
    }, 500);
  }

  // Méthode pour traiter le token Google côté backend (si vous préférez cette approche)
  loginWithGoogleToken(googleToken: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/google`, {
      token: googleToken
    }).pipe(
      tap(response => {
        console.log('Google login response:', response);
        this.handleAuthResponse(response);
      })
    );
  }

  // Le reste de votre code reste inchangé...
  register(email: string, password: string, name: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, { 
      email, 
      password, 
      name 
    }).pipe(
      tap(response => {
        console.log('Register response:', response);
        this.handleAuthResponse(response);
      })
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    console.log('Login attempt for:', email);
    
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { 
      email, 
      password 
    }).pipe(
      tap({
        next: (response) => {
          console.log('Login successful! Response:', response);
          this.handleAuthResponse(response);
        },
        error: (error) => {
          console.error('Login error:', error);
        }
      })
    );
  }

  private handleAuthResponse(response: AuthResponse): void {
    console.log('=== HANDLE AUTH RESPONSE START ===');
    
    const token = response.token;
    console.log('Token from response:', token ? 'YES' : 'NO');
    
    if (!token) {
      console.error('ERROR: No token in response!', response);
      return;
    }
    
    localStorage.setItem('token', token);
    console.log('Token saved to localStorage');
    
    const tempUser: User = {
      id: 0,
      email: response.email || '',
      name: response.name || '',
      role: response.role || 'USER'
    };
    
    console.log('Temp user created:', tempUser);
    
    localStorage.setItem('user', JSON.stringify(tempUser));
    this.currentUserSubject.next(tempUser);
    console.log('Temp user saved and emitted');
    
    this.refreshUserDetails();
    
    console.log('=== HANDLE AUTH RESPONSE END ===');
  }

  private refreshUserDetails(): void {
    console.log('Refreshing user details...');
    
    this.getCurrentUser().subscribe({
      next: (user: User) => {
        console.log('Full user details received:', user);
        this.currentUserSubject.next(user);
        localStorage.setItem('user', JSON.stringify(user));
        console.log('User updated in service and localStorage');
      },
      error: (error: any) => {
        console.error('Error refreshing user details:', error);
      }
    });
  }

  getCurrentUser(): Observable<User> {
    console.log('Fetching current user from API...');
    return this.http.get<User>(`${this.apiUrl}/me`);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === 'ADMIN';
  }

  logout(): void {
    console.log('Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  private loadUserFromStorage(): void {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Erreur parsing user:', error);
        this.logout();
      }
    }
  }
}