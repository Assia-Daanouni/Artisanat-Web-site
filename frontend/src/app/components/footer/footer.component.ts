import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="footer-container">
        <!-- Top Section -->
        <div class="footer-top">
          <div class="footer-brand">
            <div class="footer-logo">
              <span class="logo-icon">⚱️</span>
              <div class="logo-text">
                <span class="logo-title">Artisanat d'Exception</span>
                <span class="logo-subtitle">L'art du fait main</span>
              </div>
            </div>
            <p class="footer-description">
              Depuis 1995, nous préservons et valorisons les savoir-faire 
              artisanaux traditionnels à travers des créations uniques et authentiques.
            </p>
            <div class="social-links">
              <a href="#" class="social-link">
                <svg class="social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C15.9164 21.5878 18.0622 20.3855 19.6099 18.57C21.1576 16.7546 22.0054 14.4456 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/>
                </svg>
              </a>
              <a href="#" class="social-link">
                <svg class="social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
                </svg>
              </a>
              <a href="#" class="social-link">
                <svg class="social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z"/>
                </svg>
              </a>
              <a href="#" class="social-link">
                <svg class="social-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M20,8L8,20L4,16L16,4L20,8Z" />
                </svg>
              </a>
            </div>
          </div>

          <div class="footer-links">
            <div class="link-column">
              <h3>Navigation</h3>
              <ul>
                <li><a routerLink="/">Accueil</a></li>
                <li><a routerLink="/products">Galerie</a></li>
                <li><a routerLink="/about">Notre Histoire</a></li>
                <li><a routerLink="/artisans">Nos Artisans</a></li>
                <li><a routerLink="/contact">Contact</a></li>
              </ul>
            </div>
            <div class="link-column">
              <h3>Catégories</h3>
              <ul>
                <li><a href="#">Céramique</a></li>
                <li><a href="#">Textile</a></li>
                <li><a href="#">Bois</a></li>
                <li><a href="#">Métal</a></li>
                <li><a href="#">Cuir</a></li>
              </ul>
            </div>
            <div class="link-column">
              <h3>Informations</h3>
              <ul>
                <li><a href="#">Livraison & Retours</a></li>
                <li><a href="#">Conditions de vente</a></li>
                <li><a href="#">Politique de confidentialité</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Devenir artisan</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-contact">
            <h3>Contactez-nous</h3>
            <div class="contact-info">
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                </svg>
                <span>123 Rue de l'Artisanat, 75000 Paris</span>
              </div>
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                </svg>
                <span>+33 1 23 45 67 89</span>
              </div>
              <div class="contact-item">
                <svg class="contact-icon" viewBox="0 0 24 24" width="18" height="18">
                  <path fill="currentColor" d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                </svg>
                <span>contact&#64;artisanat-exception.com</span>
              </div>
            </div>
            <div class="newsletter">
              <h4>Newsletter</h4>
              <p>Recevez nos dernières créations et actualités</p>
              <div class="newsletter-form">
                <input type="email" placeholder="Votre email" class="newsletter-input">
                <button class="newsletter-btn">S'abonner</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Section -->
        <div class="footer-bottom">
          <div class="copyright">
            <p>&copy; {{ currentYear }} Artisanat d'Exception. Tous droits réservés.</p>
            <p>Made with ❤️ by artisans passionnés</p>
          </div>
          <div class="payment-methods">
            <div class="payment-icon">💳</div>
            <div class="payment-icon">🏦</div>
            <div class="payment-icon">📱</div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');

    .footer {
      background: linear-gradient(135deg, #9F5540 0%, #80586D 100%);
      color: white;
      padding: 60px 0 30px;
      margin-top: 80px;
      font-family: 'Inter', sans-serif;
    }

    .footer-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 30px;
    }

    /* Footer Top */
    .footer-top {
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 50px;
      margin-bottom: 50px;
    }

    /* Brand Section */
    .footer-brand {
      display: flex;
      flex-direction: column;
    }

    .footer-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .logo-icon {
      font-size: 2.5rem;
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
      font-size: 0.85rem;
      color: #C49D83;
      letter-spacing: 1px;
      margin-top: 2px;
    }

    .footer-description {
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.95rem;
      line-height: 1.6;
      margin-bottom: 25px;
    }

    .social-links {
      display: flex;
      gap: 15px;
    }

    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: #C49D83;
      transform: translateY(-3px);
    }

    .social-icon {
      color: white;
    }

    /* Links Section */
    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }

    .link-column h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem;
      font-weight: 600;
      color: white;
      margin-bottom: 20px;
      position: relative;
      padding-bottom: 10px;
    }

    .link-column h3::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 2px;
      background: #C49D83;
    }

    .link-column ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .link-column li {
      margin-bottom: 12px;
    }

    .link-column a {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      font-size: 0.95rem;
      transition: color 0.3s ease;
      position: relative;
      padding-left: 0;
      transition: all 0.3s ease;
    }

    .link-column a:hover {
      color: #C49D83;
      padding-left: 8px;
    }

    .link-column a::before {
      content: '→';
      position: absolute;
      left: -15px;
      opacity: 0;
      transition: all 0.3s ease;
    }

    .link-column a:hover::before {
      left: 0;
      opacity: 1;
    }

    /* Contact Section */
    .footer-contact h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem;
      font-weight: 600;
      color: white;
      margin-bottom: 20px;
      position: relative;
      padding-bottom: 10px;
    }

    .footer-contact h3::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 2px;
      background: #C49D83;
    }

    .contact-info {
      margin-bottom: 30px;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 15px;
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.95rem;
    }

    .contact-icon {
      color: #C49D83;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .newsletter h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.2rem;
      font-weight: 600;
      color: white;
      margin-bottom: 10px;
    }

    .newsletter p {
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
      margin-bottom: 20px;
    }

    .newsletter-form {
      display: flex;
      gap: 10px;
    }

    .newsletter-input {
      flex: 1;
      padding: 12px 15px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.1);
      border-radius: 25px;
      color: white;
      font-size: 0.95rem;
      transition: all 0.3s ease;
    }

    .newsletter-input::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    .newsletter-input:focus {
      outline: none;
      border-color: #C49D83;
      background: rgba(255, 255, 255, 0.15);
    }

    .newsletter-btn {
      padding: 12px 25px;
      background: #C49D83;
      color: white;
      border: none;
      border-radius: 25px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .newsletter-btn:hover {
      background: #B58A6F;
      transform: translateY(-2px);
    }

    /* Footer Bottom */
    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .copyright {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .copyright p {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.9rem;
      margin: 0;
    }

    .payment-methods {
      display: flex;
      gap: 15px;
    }

    .payment-icon {
      font-size: 1.8rem;
      opacity: 0.8;
      transition: opacity 0.3s ease;
    }

    .payment-icon:hover {
      opacity: 1;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .footer-top {
        grid-template-columns: 1fr 1fr;
        gap: 40px;
      }
      
      .footer-links {
        grid-column: span 2;
        grid-template-columns: repeat(3, 1fr);
      }
      
      .footer-contact {
        grid-column: span 2;
      }
    }

    @media (max-width: 768px) {
      .footer {
        padding: 40px 0 20px;
      }
      
      .footer-top {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      
      .footer-links {
        grid-column: span 1;
        grid-template-columns: 1fr;
        gap: 40px;
      }
      
      .footer-contact {
        grid-column: span 1;
      }
      
      .footer-bottom {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }
      
      .newsletter-form {
        flex-direction: column;
      }
      
      .newsletter-btn {
        width: 100%;
      }
    }

    @media (max-width: 480px) {
      .footer-container {
        padding: 0 20px;
      }
      
      .footer-logo {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      
      .social-links {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}