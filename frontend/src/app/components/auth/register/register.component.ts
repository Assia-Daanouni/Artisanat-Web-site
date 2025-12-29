import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, AuthResponse } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  template: `
    <div class="register-page">
      <div class="register-container">
        <div class="register-card">
          <div class="register-header">
            <div class="logo">
              <span class="logo-icon">⚱️</span>
              <span class="logo-text">Artisanat d'Exception</span>
            </div>
            <h1 class="register-title">Inscription</h1>
            <p class="register-subtitle">Rejoignez notre communauté</p>
          </div>

          @if (error) {
            <div class="alert-error">
              <svg class="error-icon" viewBox="0 0 24 24" width="18" height="18">
                <path fill="currentColor" d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
              </svg>
              {{ error }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
            <div class="form-group">
              <label for="name" class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
                </svg>
                Nom complet
              </label>
              <input type="text" id="name" 
                     [(ngModel)]="name" 
                     name="name" 
                     class="form-control" 
                     placeholder="Votre nom et prénom"
                     required>
            </div>

            <div class="form-group">
              <label for="email" class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                </svg>
                Email
              </label>
              <input type="email" id="email" 
                     [(ngModel)]="email" 
                     name="email" 
                     class="form-control" 
                     placeholder="artisan@exemple.com"
                     required
                     email>
            </div>

            <div class="form-group">
              <label for="password" class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
                </svg>
                Mot de passe
              </label>
              <div class="password-container">
                <input [type]="showPassword ? 'text' : 'password'" 
                       id="password" 
                       [(ngModel)]="password" 
                       name="password" 
                       class="form-control" 
                       placeholder="Votre mot de passe"
                       required
                       minlength="6">
                <button type="button" class="toggle-password" (click)="showPassword = !showPassword">
                  @if (showPassword) {
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/>
                    </svg>
                  } @else {
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/>
                    </svg>
                  }
                </button>
              </div>
              <div class="password-hint">
                <svg class="hint-icon" viewBox="0 0 24 24" width="14" height="14">
                  <path fill="currentColor" d="M13.5,8A1.5,1.5 0 0,1 15,9.5A1.5,1.5 0 0,1 13.5,11A1.5,1.5 0 0,1 12,9.5A1.5,1.5 0 0,1 13.5,8M21.1,15.5L22.5,16.92C21.84,17.94 21,18.87 20.07,19.68L18.64,18.26C20.14,16.89 21.34,15.3 21.1,15.5M11.5,9.8L15.2,13.5C15.46,13.15 15.64,12.75 15.64,12.32A2.14,2.14 0 0,0 13.5,10.18C13.07,10.18 12.67,10.36 12.32,10.62L11.5,9.8M4.93,19.68C3.97,18.94 3.11,18 2.41,17.1L3.83,15.64C4.53,16.59 5.36,17.44 6.32,18.18L4.93,19.68M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16Z"/>
                </svg>
                Minimum 6 caractères
              </div>
            </div>

            <div class="terms-agreement">
              <input type="checkbox" id="terms" [(ngModel)]="acceptTerms" name="terms" required>
              <label for="terms" class="terms-label">
                J'accepte les 
                <a href="#" class="terms-link">Conditions d'utilisation</a> 
                et la 
                <a href="#" class="terms-link">Politique de confidentialité</a>
              </label>
            </div>

            <button type="submit" 
                    class="btn-register" 
                    [disabled]="loading || !registerForm.form.valid"
                    [class.loading]="loading">
              @if (loading) {
                <svg class="spinner" viewBox="0 0 50 50" width="18" height="18">
                  <circle cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
                </svg>
                Inscription...
              } @else {
                <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M15,14C12.33,14 7,15.33 7,18V20H23V18C23,15.33 17.67,14 15,14M6,10V7H4V10H1V12H4V15H6V12H9V10M15,12A4,4 0 0,0 19,8A4,4 0 0,0 15,4A4,4 0 0,0 11,8A4,4 0 0,0 15,12Z"/>
                </svg>
                Créer mon compte
              }
            </button>
          </form>

          <div class="separator">
            <span class="separator-line"></span>
            <span class="separator-text">ou</span>
            <span class="separator-line"></span>
          </div>

          <button class="btn-google" (click)="loginWithGoogle()" [disabled]="loading">
            <svg class="google-icon" viewBox="0 0 24 24" width="18" height="18">
              <path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z"/>
            </svg>
            S'inscrire avec Google
          </button>

          <div class="login-link">
            <p>Déjà un compte ? 
              <a routerLink="/login">Se connecter</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');

    .register-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 80vh;
      padding: 20px;
      font-family: 'Inter', sans-serif;
      background: linear-gradient(135deg, #F8F4F0 0%, #FFFFFF 100%);
    }

    .register-container {
      width: 100%;
      max-width: 420px;
    }

    .register-card {
      background: white;
      padding: 40px 35px;
      border-radius: 20px;
      box-shadow: 0 8px 30px rgba(159, 85, 64, 0.1);
      border: 1px solid rgba(196, 157, 131, 0.2);
    }

    .register-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }

    .logo-icon {
      font-size: 2rem;
      color: #9F5540;
    }

    .logo-text {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem;
      font-weight: 600;
      color: #9F5540;
    }

    .register-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      color: #9F5540;
      margin-bottom: 8px;
      font-weight: 600;
    }

    .register-subtitle {
      color: #9E8277;
      font-size: 0.95rem;
    }

    /* Error Alert */
    .alert-error {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #FFF5F5;
      color: #9F5540;
      padding: 12px 15px;
      border-radius: 10px;
      margin-bottom: 25px;
      border-left: 3px solid #9F5540;
      font-size: 0.9rem;
    }

    .error-icon {
      color: #9F5540;
      flex-shrink: 0;
    }

    /* Form Styles */
    .form-group {
      margin-bottom: 20px;
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #80586D;
      font-weight: 500;
      margin-bottom: 8px;
      font-size: 0.9rem;
    }

    .label-icon {
      color: #C49D83;
    }

    .form-control {
      width: 100%;
      padding: 12px 15px;
      border: 1.5px solid rgba(196, 157, 131, 0.3);
      border-radius: 10px;
      font-size: 0.95rem;
      color: #5a5a5a;
      transition: all 0.3s ease;
      background: #FCFAF8;
    }

    .form-control::placeholder {
      color: #9E8277;
      opacity: 0.8;
    }

    .form-control:focus {
      outline: none;
      border-color: #9F5540;
      background: white;
      box-shadow: 0 0 0 3px rgba(159, 85, 64, 0.1);
    }

    .password-container {
      position: relative;
    }

    .toggle-password {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #9E8277;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .toggle-password:hover {
      color: #9F5540;
    }

    .password-hint {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      color: #9E8277;
      font-size: 0.85rem;
    }

    .hint-icon {
      color: #C49D83;
    }

    /* Terms Agreement */
    .terms-agreement {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 25px;
      padding: 15px;
      background: #F8F4F0;
      border-radius: 8px;
    }

    .terms-agreement input[type="checkbox"] {
      margin-top: 2px;
      width: 16px;
      height: 16px;
      accent-color: #9F5540;
      cursor: pointer;
      flex-shrink: 0;
    }

    .terms-label {
      color: #80586D;
      font-size: 0.9rem;
      line-height: 1.4;
      cursor: pointer;
    }

    .terms-link {
      color: #9F5540;
      text-decoration: none;
      font-weight: 500;
    }

    .terms-link:hover {
      text-decoration: underline;
    }

    /* Register Button */
    .btn-register {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #A76844 0%, #9F5540 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.3s ease;
      margin-bottom: 20px;
    }

    .btn-register:hover:not(:disabled):not(.loading) {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(159, 85, 64, 0.2);
    }

    .btn-register:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-register.loading {
      background: #C49D83;
    }

    .btn-icon {
      color: white;
    }

    .spinner {
      animation: rotate 2s linear infinite;
    }

    .spinner circle {
      stroke: white;
      stroke-linecap: round;
      animation: dash 1.5s ease-in-out infinite;
    }

    @keyframes rotate {
      100% { transform: rotate(360deg); }
    }

    @keyframes dash {
      0% {
        stroke-dasharray: 1, 150;
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray: 90, 150;
        stroke-dashoffset: -35;
      }
      100% {
        stroke-dasharray: 90, 150;
        stroke-dashoffset: -124;
      }
    }

    /* Separator */
    .separator {
      display: flex;
      align-items: center;
      margin: 25px 0;
    }

    .separator-line {
      flex: 1;
      height: 1px;
      background: rgba(196, 157, 131, 0.3);
    }

    .separator-text {
      padding: 0 15px;
      color: #9E8277;
      font-size: 0.85rem;
    }

    /* Google Button */
    .btn-google {
      width: 100%;
      padding: 12px;
      background: white;
      color: #5a5a5a;
      border: 1.5px solid rgba(196, 157, 131, 0.3);
      border-radius: 10px;
      font-size: 0.95rem;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all 0.3s ease;
      margin-bottom: 25px;
    }

    .btn-google:hover:not(:disabled) {
      background: #F8F4F0;
      border-color: #C49D83;
    }

    .btn-google:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .google-icon {
      color: #DB4437;
    }

    /* Login Link */
    .login-link {
      text-align: center;
      font-size: 0.9rem;
    }

    .login-link p {
      color: #9E8277;
      margin: 0;
    }

    .login-link a {
      color: #9F5540;
      text-decoration: none;
      font-weight: 600;
      margin-left: 5px;
      transition: all 0.3s ease;
    }

    .login-link a:hover {
      color: #80586D;
      text-decoration: underline;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .register-card {
        padding: 30px 25px;
        box-shadow: 0 5px 20px rgba(159, 85, 64, 0.1);
      }

      .logo-text {
        font-size: 1.2rem;
      }

      .register-title {
        font-size: 1.6rem;
      }

      .terms-agreement {
        padding: 12px;
      }

      .terms-label {
        font-size: 0.85rem;
      }
    }
  `]
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';
  error: string = '';
  loading: boolean = false;
  showPassword: boolean = false;
  acceptTerms: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error = '';
    
    if (!this.acceptTerms) {
      this.error = 'Vous devez accepter les conditions d\'utilisation pour vous inscrire.';
      return;
    }
    
    if (this.password.length < 6) {
      this.error = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }

    this.loading = true;

    this.authService.register(this.email, this.password, this.name).subscribe({
      next: (response: AuthResponse) => {
        this.loading = false;
        this.router.navigate(['/products']);
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Erreur lors de l\'inscription. L\'email existe peut-être déjà.';
        console.error('Register error:', error);
      }
    });
  }

  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }
}