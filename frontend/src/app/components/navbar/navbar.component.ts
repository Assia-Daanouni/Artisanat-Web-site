import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <!-- Logo -->
        <div class="nav-brand">
          <a routerLink="/" class="logo-link">
            <span class="logo-icon">⚱️</span>
            <div class="logo-text">
              <span class="logo-title">Artisanat d'Exception</span>
              <span class="logo-subtitle">Créations faites main</span>
            </div>
          </a>
        </div>

        <!-- Navigation Links -->
        <div class="nav-menu">
          <a routerLink="/" 
             routerLinkActive="active" 
             [routerLinkActiveOptions]="{exact: true}" 
             class="nav-link">
            Accueil
          </a>
          <a routerLink="/products" 
             routerLinkActive="active" 
             class="nav-link">
            Galerie
          </a>

          
          <!-- Panier -->
          <a routerLink="/cart" class="cart-icon">
            <svg class="cart-svg" viewBox="0 0 24 24" width="22" height="22">
              <path fill="currentColor" d="M17,18C15.89,18 15,18.89 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20C19,18.89 18.1,18 17,18M1,2V4H3L6.6,11.59L5.24,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42A0.25,0.25 0 0,1 7.17,14.75C7.17,14.7 7.18,14.66 7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.58 17.3,11.97L20.88,5.5C20.95,5.34 21,5.17 21,5A1,1 0 0,0 20,4H5.21L4.27,2M7,18C5.89,18 5,18.89 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20C9,18.89 8.1,18 7,18Z"/>
            </svg>
            @if (cartItemsCount > 0) {
              <span class="cart-badge">{{ cartItemsCount }}</span>
            }
          </a>

          <!-- User Section -->
          <div class="user-section">
            @if (currentUser) {
              <div class="user-dropdown">
                <button class="user-btn">
                  <span class="user-avatar">👤</span>
                  <span class="user-name">{{ currentUser.name }}</span>
                  <svg class="dropdown-arrow" viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M7,10L12,15L17,10H7Z"/>
                  </svg>
                </button>
                <div class="dropdown-menu">
                  <div class="dropdown-header">
                    <strong>{{ currentUser.name }}</strong>
                    <span class="user-role">{{ getUserRoleName(currentUser.role) }}</span>
                  </div>
                  @if (currentUser.role === 'ADMIN') {
                    <a routerLink="/admin/products" class="dropdown-item">
                      <svg class="dropdown-icon" viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
                      </svg>
                      Administration
                    </a>
                    <a routerLink="/admin/orders" class="dropdown-item">
                      <svg class="dropdown-icon" viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M9,5A2,2 0 0,1 11,7V8H15V7A2,2 0 0,1 17,5H19V7H21V19H19V21H17V19H7V21H5V19H3V7H5V5H7A2,2 0 0,1 9,7V8H13V7A2,2 0 0,1 15,5H17V7H19V5M9,7H11V9H9M13,7H15V9H13M12,12A4,4 0 0,0 8,16A4,4 0 0,0 12,20A4,4 0 0,0 16,16A4,4 0 0,0 12,12Z"/>
                      </svg>
                      Commandes
                    </a>
                    <div class="dropdown-divider"></div>
                  }
                  <a routerLink="/profile" class="dropdown-item">
                    <svg class="dropdown-icon" viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
                    </svg>
                    Mon Profil
                  </a>
                  <a routerLink="/orders" class="dropdown-item">
                    <svg class="dropdown-icon" viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7Z"/>
                    </svg>
                    Mes Commandes
                  </a>
                  <button (click)="logout()" class="dropdown-item logout-item">
                    <svg class="dropdown-icon" viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M16,17V14H9V10H16V7L21,12L16,17M14,2A2,2 0 0,1 16,4V6H14V4H5V20H14V18H16V20A2,2 0 0,1 14,22H5A2,2 0 0,1 3,20V4A2,2 0 0,1 5,2H14Z"/>
                    </svg>
                    Déconnexion
                  </button>
                </div>
              </div>
            } @else {
              <div class="auth-buttons">
                <button (click)="router.navigate(['/login'])" class="btn-login">
                  Connexion
                </button>
                <button (click)="router.navigate(['/register'])" class="btn-register">
                  Inscription
                </button>
              </div>
            }
          </div>

          <!-- Mobile Menu Button -->
          <button class="mobile-menu-btn" (click)="toggleMobileMenu()">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (isMobileMenuOpen) {
        <div class="mobile-menu">
          <a routerLink="/" 
             (click)="toggleMobileMenu()" 
             class="mobile-nav-link">
            Accueil
          </a>
          <a routerLink="/products" 
             (click)="toggleMobileMenu()" 
             class="mobile-nav-link">
            Galerie
          </a>
          <a routerLink="/about" 
             (click)="toggleMobileMenu()" 
             class="mobile-nav-link">
            Notre Histoire
          </a>
          <a routerLink="/artisans" 
             (click)="toggleMobileMenu()" 
             class="mobile-nav-link">
            Nos Artisans
          </a>
          <a routerLink="/cart" 
             (click)="toggleMobileMenu()" 
             class="mobile-nav-link">
            Panier
            @if (cartItemsCount > 0) {
              <span class="mobile-cart-badge">{{ cartItemsCount }}</span>
            }
          </a>
          
          @if (currentUser) {
            <div class="mobile-user-info">
              <span class="mobile-user-name">{{ currentUser.name }}</span>
              <span class="mobile-user-role">{{ getUserRoleName(currentUser.role) }}</span>
            </div>
            @if (currentUser.role === 'ADMIN') {
              <a routerLink="/admin/products" 
                 (click)="toggleMobileMenu()" 
                 class="mobile-nav-link">
                Administration
              </a>
              <a routerLink="/admin/orders" 
                 (click)="toggleMobileMenu()" 
                 class="mobile-nav-link">
                Commandes
              </a>
            }
            <a routerLink="/profile" 
               (click)="toggleMobileMenu()" 
               class="mobile-nav-link">
              Mon Profil
            </a>
            <a routerLink="/orders" 
               (click)="toggleMobileMenu()" 
               class="mobile-nav-link">
              Mes Commandes
            </a>
            <button (click)="logout(); toggleMobileMenu()" class="mobile-logout">
              Déconnexion
            </button>
          } @else {
            <div class="mobile-auth-buttons">
              <button (click)="router.navigate(['/login']); toggleMobileMenu()" class="mobile-btn-login">
                Connexion
              </button>
              <button (click)="router.navigate(['/register']); toggleMobileMenu()" class="mobile-btn-register">
                Inscription
              </button>
            </div>
          }
        </div>
      }
    </nav>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');

    .navbar {
      background: linear-gradient(135deg, #9F5540 0%, #A76844 100%);
      padding: 0;
      box-shadow: 0 4px 20px rgba(159, 85, 64, 0.2);
      position: sticky;
      top: 0;
      z-index: 1000;
      font-family: 'Inter', sans-serif;
    }

    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 30px;
      height: 80px;
    }

    /* Logo */
    .nav-brand {
      flex-shrink: 0;
    }

    .logo-link {
      display: flex;
      align-items: center;
      text-decoration: none;
      gap: 12px;
    }

    .logo-icon {
      font-size: 2.2rem;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
    }

    .logo-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.6rem;
      font-weight: 600;
      color: white;
      line-height: 1;
    }

    .logo-subtitle {
      font-size: 0.8rem;
      color: #C49D83;
      letter-spacing: 1px;
      margin-top: 2px;
    }

    /* Navigation Menu */
    .nav-menu {
      display: flex;
      align-items: center;
      gap: 35px;
    }

    .nav-link {
      color: rgba(255, 255, 255, 0.9);
      text-decoration: none;
      font-weight: 500;
      font-size: 1rem;
      padding: 8px 0;
      position: relative;
      transition: color 0.3s ease;
    }

    .nav-link:hover {
      color: white;
    }

    .nav-link.active {
      color: white;
      font-weight: 600;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      height: 2px;
      background: #C49D83;
      border-radius: 1px;
    }

    /* Cart Icon */
    .cart-icon {
      position: relative;
      color: white;
      padding: 8px;
      border-radius: 50%;
      transition: background-color 0.3s ease;
    }

    .cart-icon:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    .cart-svg {
      display: block;
    }

    .cart-badge {
      position: absolute;
      top: -2px;
      right: -2px;
      background: #80586D;
      color: white;
      font-size: 0.7rem;
      font-weight: 600;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* User Section */
    .user-section {
      margin-left: 10px;
    }

    .user-dropdown {
      position: relative;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 25px;
      padding: 8px 16px;
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .user-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
    }

    .user-avatar {
      font-size: 1.2rem;
    }

    .user-name {
      font-weight: 500;
      font-size: 0.95rem;
    }

    .dropdown-arrow {
      transition: transform 0.3s ease;
    }

    .user-dropdown:hover .dropdown-arrow {
      transform: rotate(180deg);
    }

    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      width: 220px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      padding: 10px 0;
      margin-top: 10px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s ease;
      z-index: 1000;
    }

    .user-dropdown:hover .dropdown-menu {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-header {
      padding: 15px 20px 10px;
      border-bottom: 1px solid #f0f0f0;
      margin-bottom: 5px;
    }

    .dropdown-header strong {
      display: block;
      color: #80586D;
      font-size: 1rem;
    }

    .user-role {
      display: block;
      color: #9E8277;
      font-size: 0.85rem;
      margin-top: 2px;
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 12px 20px;
      background: none;
      border: none;
      text-align: left;
      color: #5a5a5a;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background-color 0.2s ease;
      text-decoration: none;
    }

    .dropdown-item:hover {
      background-color: #f8f4f0;
      color: #9F5540;
    }

    .dropdown-icon {
      color: #9E8277;
    }

    .dropdown-item:hover .dropdown-icon {
      color: #9F5540;
    }

    .dropdown-divider {
      height: 1px;
      background: #f0f0f0;
      margin: 8px 0;
    }

    .logout-item {
      color: #9F5540;
      font-weight: 500;
    }

    /* Auth Buttons */
    .auth-buttons {
      display: flex;
      gap: 12px;
    }

    .btn-login, .btn-register {
      padding: 10px 22px;
      border-radius: 25px;
      font-weight: 500;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-login {
      background: transparent;
      border: 2px solid rgba(255, 255, 255, 0.3);
      color: white;
    }

    .btn-login:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.5);
    }

    .btn-register {
      background: #80586D;
      border: 2px solid #80586D;
      color: white;
    }

    .btn-register:hover {
      background: #6f4c5e;
      border-color: #6f4c5e;
      transform: translateY(-2px);
    }

    /* Mobile Menu Button */
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 8px;
      border-radius: 5px;
    }

    .mobile-menu-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    /* Mobile Menu */
    .mobile-menu {
      display: none;
      background: #9F5540;
      padding: 20px 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .mobile-nav-link {
      display: block;
      color: white;
      text-decoration: none;
      padding: 15px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-weight: 500;
    }

    .mobile-nav-link:last-child {
      border-bottom: none;
    }

    .mobile-cart-badge {
      background: #80586D;
      color: white;
      font-size: 0.8rem;
      padding: 2px 8px;
      border-radius: 10px;
      margin-left: 10px;
    }

    .mobile-user-info {
      padding: 15px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .mobile-user-name {
      display: block;
      color: white;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .mobile-user-role {
      display: block;
      color: #C49D83;
      font-size: 0.9rem;
      margin-top: 2px;
    }

    .mobile-logout {
      width: 100%;
      padding: 15px 0;
      background: none;
      border: none;
      color: white;
      font-weight: 500;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      cursor: pointer;
    }

    .mobile-auth-buttons {
      display: flex;
      flex-direction: column;
      gap: 15px;
      padding: 20px 0 10px;
    }

    .mobile-btn-login, .mobile-btn-register {
      width: 100%;
      padding: 15px;
      border-radius: 8px;
      font-weight: 500;
      font-size: 1rem;
      cursor: pointer;
    }

    .mobile-btn-login {
      background: transparent;
      border: 2px solid rgba(255, 255, 255, 0.3);
      color: white;
    }

    .mobile-btn-register {
      background: #80586D;
      border: 2px solid #80586D;
      color: white;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .nav-menu {
        gap: 25px;
      }
    }

    @media (max-width: 768px) {
      .nav-container {
        padding: 0 20px;
        height: 70px;
      }

      .logo-title {
        font-size: 1.4rem;
      }

      .logo-icon {
        font-size: 1.8rem;
      }

      .nav-link, .auth-buttons, .user-dropdown, .cart-icon {
        display: none;
      }

      .mobile-menu-btn {
        display: block;
      }

      .mobile-menu {
        display: block;
      }
    }

    @media (max-width: 480px) {
      .logo-text {
        display: none;
      }

      .nav-container {
        padding: 0 15px;
      }
    }
  `]
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  cartItemsCount = 0;
  isMobileMenuOpen = false;

  constructor(public router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    
    // Simuler le nombre d'articles dans le panier
    // À remplacer par un service de panier réel
    this.cartItemsCount = 3;
  }

  getUserRoleName(role: string): string {
    const roleNames: {[key: string]: string} = {
      'ADMIN': 'Administrateur',
      'USER': 'Client',
      'ARTISAN': 'Artisan'
    };
    return roleNames[role] || role;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
    this.isMobileMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}