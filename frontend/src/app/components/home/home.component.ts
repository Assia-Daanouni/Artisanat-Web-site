import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-home',
  template: `
    <div class="home-container">
      <header class="hero-section">
        <div class="hero-content">
          <h1 class="site-title">Artisanat d'Exception</h1>
          <p class="tagline">
            Des créations uniques, façonnées avec passion par nos artisans
          </p>
          <div class="divider"></div>
          <p class="welcome-text">
            Depuis des générations, nous perpétuons les savoir-faire traditionnels 
            pour vous offrir des pièces authentiques et pleines d'âme
          </p>
        </div>
      </header>

      <section class="featured-section">
        <div class="section-header">
          <h2>Nos Créations Phares</h2>
          <p class="section-subtitle">
            Découvrez les pièces les plus appréciées de notre atelier
          </p>
        </div>
      
        <!-- État de chargement -->
        @if (loading) {
          <div class="loading-state">
            <div class="craft-loader">
              <div class="craft-spinner">
                <div class="pottery-wheel"></div>
              </div>
              <p>Chargement de nos créations...</p>
            </div>
          </div>
        }
        
        <!-- État d'erreur -->
        @if (error && !loading) {
          <div class="error-state">
            <div class="error-icon">⚒️</div>
            <p>{{ error }}</p>
            <button class="btn-retry" (click)="loadProducts()">
              Réessayer
            </button>
          </div>
        }
        
        <!-- Produits -->
        @if (!loading && !error) {
          @if (products.length > 0) {
            <div class="craft-grid">
              @for (product of products.slice(0, 6); track product.id) {
                <div class="craft-card" (click)="viewProduct(product.id)">
                  <div class="card-image-container">
                    <img [src]="product.imageUrl || 'https://via.placeholder.com/400x250/9E8277/FFFFFF?text=Artisanat'" 
                         [alt]="product.name" 
                         class="craft-image">
                    <div class="artisan-badge">Fait main</div>
                  </div>
                  <div class="craft-info">
                    <h3 class="craft-name">{{ product.name }}</h3>
                    <p class="craft-description">{{ getDescription(product) }}</p>
                    <div class="craft-footer">
                      <p class="craft-price">{{ product.price | number:'1.2-2' }} DH</p>
                      <button class="btn-discover" (click)="$event.stopPropagation(); viewProduct(product.id)">
                        <span>Découvrir</span>
                        <svg class="arrow-icon" viewBox="0 0 24 24" width="16" height="16">
                          <path fill="currentColor" d="M12,4L10.6,5.4L16.2,11H4V13H16.2L10.6,18.6L12,20L20,12L12,4Z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="empty-state">
              <div class="empty-icon">🧺</div>
              <p>Nos artisans préparent de nouvelles créations</p>
              <p class="empty-subtext">Revenez bientôt !</p>
            </div>
          }
        }
        
        <div class="explore-all">
          <button class="btn-explore" (click)="viewAllProducts()">
            <span>Explorer tout l'atelier</span>
            <svg class="explore-icon" viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M13,3V9H21V3M13,21H21V11H13M3,21H11V15H3M3,13H11V3H3V13Z"/>
            </svg>
          </button>
        </div>
      </section>
 <!-- Section inspiration -->
      <div class="inspiration-section">
        <h3>Inspirations Artisanales</h3>
        <p>Découvrez l'histoire derrière chaque création</p>
        <div class="inspiration-grid">
          <div class="inspiration-card">
            <div class="inspiration-image" style="background-image: url('https://img.kwcdn.com/product/fancy/45f3e333-18c6-450e-8a90-d5ad0d2e470a.jpg?imageView2/2/w/800/q/70/format/avif')"></div>
            <div class="inspiration-content">
              <div class="inspiration-icon">
                <svg viewBox="0 0 24 24" width="30" height="30">
                  <path fill="#9F5540" d="M12,2L15.09,8.26L22,9.27L17,14.14L18.18,21.02L12,17.77L5.82,21.02L7,14.14L2,9.27L8.91,8.26L12,2Z"/>
                </svg>
              </div>
              <h4>Savoir-faire ancestral</h4>
              <p>Techniques transmises de génération en génération</p>
            </div>
          </div>
          <div class="inspiration-card">
            <div class="inspiration-image" style="background-image: url('https://i.pinimg.com/1200x/4e/98/ce/4e98cebd8f2dc77dd36b2b8b0d73b65d.jpg')"></div>
            <div class="inspiration-content">
              <div class="inspiration-icon">
                <svg viewBox="0 0 24 24" width="30" height="30">
                  <path fill="#9F5540" d="M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z"/>
                </svg>
              </div>
              <h4>Matériaux naturels</h4>
              <p>Argile, laine, bois et cuir de qualité</p>
            </div>
          </div>
          <div class="inspiration-card">
            <div class="inspiration-image" style="background-image: url('https://i.pinimg.com/1200x/4f/02/b2/4f02b2bec78956f808f97436c2fc43f1.jpg')"></div>
            <div class="inspiration-content">
              <div class="inspiration-icon">
                <svg viewBox="0 0 24 24" width="30" height="30">
                  <path fill="#9F5540" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z"/>
                </svg>
              </div>
              <h4>Créations uniques</h4>
              <p>Chaque pièce raconte une histoire</p>
            </div>
          </div>
        </div>
      </div>
      <section class="values-section">
        <div class="value-card">
          <div class="value-icon">👐</div>
          <h3>Fait Main</h3>
          <p>Chaque pièce est unique et fabriquée à la main</p>
        </div>
        <div class="value-card">
          <div class="value-icon">🌿</div>
          <h3>Éco-responsable</h3>
          <p>Matériaux naturels et durables</p>
        </div>
        <div class="value-card">
          <div class="value-icon">❤️</div>
          <h3>Passion</h3>
          <p>Un savoir-faire transmis de génération en génération</p>
        </div>
      </section>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap');

    .home-container {
      padding: 0;
      max-width: 1400px;
      margin: 0 auto;
      font-family: 'Inter', sans-serif;
      background: linear-gradient(180deg, #F8F4F0 0%, #FFFFFF 100%);
    }

    /* Hero Section */
    .hero-section {
      background: linear-gradient(135deg, rgba(167,104,68,0.1) 0%, rgba(159,85,64,0.1) 50%, rgba(128,88,109,0.05) 100%);
      padding: 80px 30px;
      text-align: center;
      margin-bottom: 60px;
      border-bottom: 1px solid rgba(196, 157, 131, 0.3);
    }

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .site-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3.5rem;
      font-weight: 700;
      color: #9F5540;
      margin-bottom: 20px;
      letter-spacing: 1px;
    }

    .tagline {
      font-size: 1.4rem;
      color: #80586D;
      margin-bottom: 20px;
      font-weight: 500;
      font-style: italic;
    }

    .divider {
      width: 100px;
      height: 2px;
      background: #C49D83;
      margin: 30px auto;
      position: relative;
    }

    .divider:before,
    .divider:after {
      content: '';
      position: absolute;
      width: 10px;
      height: 10px;
      background: #C49D83;
      border-radius: 50%;
      top: -4px;
    }

    .divider:before { left: 20px; }
    .divider:after { right: 20px; }

    .welcome-text {
      font-size: 1.1rem;
      color: #9E8277;
      line-height: 1.8;
      max-width: 600px;
      margin: 0 auto;
    }

    /* Featured Section */
    .featured-section {
      padding: 0 30px 60px;
    }

    .section-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .section-header h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.5rem;
      color: #9F5540;
      margin-bottom: 15px;
    }

    .section-subtitle {
      color: #9E8277;
      font-size: 1.1rem;
    }

    /* Craft Grid */
    .craft-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 35px;
      margin: 40px 0;
    }

    .craft-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(167, 104, 68, 0.1);
      transition: all 0.4s ease;
      border: 1px solid rgba(196, 157, 131, 0.2);
      cursor: pointer;
    }
    
    .craft-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 40px rgba(167, 104, 68, 0.15);
      border-color: #C49D83;
    }

    .card-image-container {
      position: relative;
      overflow: hidden;
      height: 250px;
    }

    .craft-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    .craft-card:hover .craft-image {
      transform: scale(1.05);
    }

    .artisan-badge {
      position: absolute;
      top: 15px;
      right: 15px;
      background: #9F5540;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
      letter-spacing: 0.5px;
    }

    .craft-info {
      padding: 25px;
    }

    .craft-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem;
      color: #80586D;
      margin-bottom: 12px;
      font-weight: 600;
    }

    .craft-description {
      color: #9E8277;
      font-size: 0.95rem;
      line-height: 1.6;
      margin-bottom: 20px;
      min-height: 60px;
    }

    .craft-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px dashed #C49D83;
      padding-top: 20px;
    }

    .craft-price {
      color: #A76844;
      font-size: 1.5rem;
      font-weight: 600;
      font-family: 'Cormorant Garamond', serif;
    }

    /* Buttons */
    .btn-discover {
      background: transparent;
      color: #80586D;
      border: 1.5px solid #80586D;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
    }
    
    .btn-discover:hover {
      background: #80586D;
      color: white;
      transform: translateX(5px);
    }

    .btn-explore {
      background: linear-gradient(135deg, #A76844 0%, #9F5540 100%);
      color: white;
      border: none;
      padding: 15px 40px;
      border-radius: 30px;
      cursor: pointer;
      font-weight: 500;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 12px;
      transition: all 0.3s ease;
      box-shadow: 0 5px 20px rgba(167, 104, 68, 0.3);
    }
    
    .btn-explore:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(167, 104, 68, 0.4);
      gap: 15px;
    }

    .btn-retry {
      background: #C49D83;
      color: white;
      border: none;
      padding: 10px 25px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 500;
      margin-top: 15px;
      transition: background 0.3s ease;
    }
    
    .btn-retry:hover {
      background: #B58A6F;
    }

    /* Loading State */
    .loading-state {
      text-align: center;
      padding: 60px;
    }

    .craft-loader {
      text-align: center;
    }

    .craft-spinner {
      position: relative;
      width: 80px;
      height: 80px;
      margin: 0 auto 25px;
    }

    .pottery-wheel {
      width: 100%;
      height: 100%;
      border: 4px solid #C49D83;
      border-top-color: #9F5540;
      border-radius: 50%;
      animation: spin 2s linear infinite;
    }

    .craft-loader p {
      color: #9E8277;
      font-size: 1.1rem;
    }

    /* Error & Empty States */
    .error-state, .empty-state {
      text-align: center;
      padding: 60px 30px;
      background: rgba(196, 157, 131, 0.05);
      border-radius: 15px;
      margin: 30px 0;
    }

    .error-icon, .empty-icon {
      font-size: 3rem;
      margin-bottom: 20px;
    }

    .empty-state p {
      color: #9E8277;
      font-size: 1.1rem;
    }

    .empty-subtext {
      color: #9E8277;
      font-size: 0.95rem;
      margin-top: 5px;
    }

    /* Values Section */
    .values-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      padding: 60px 30px;
      background: rgba(196, 157, 131, 0.05);
      margin-top: 60px;
      border-radius: 20px;
    }

    .value-card {
      text-align: center;
      padding: 30px;
    }

    .value-icon {
      font-size: 2.5rem;
      margin-bottom: 20px;
    }

    .value-card h3 {
      font-family: 'Cormorant Garamond', serif;
      color: #80586D;
      font-size: 1.4rem;
      margin-bottom: 15px;
    }

    .value-card p {
      color: #9E8277;
      line-height: 1.6;
    }
/* Section inspiration */
    .inspiration-section {
      padding: 60px 30px;
      margin-top: 60px;
      background: linear-gradient(135deg, #FEFAF6 0%, #FAF3EB 100%);
      border-radius: 20px;
      margin: 60px 30px;
    }

    .inspiration-section h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem;
      color: #9F5540;
      text-align: center;
      margin-bottom: 10px;
    }

    .inspiration-section p {
      text-align: center;
      color: #9E8277;
      margin-bottom: 40px;
    }

    .inspiration-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 25px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .inspiration-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 8px 25px rgba(159, 85, 64, 0.08);
      transition: transform 0.3s ease;
    }

    .inspiration-card:hover {
      transform: translateY(-5px);
    }

    .inspiration-image {
      height: 180px;
      background-size: cover;
      background-position: center;
    }

    .inspiration-content {
      padding: 25px;
      text-align: center;
    }

    .inspiration-icon {
      margin-bottom: 15px;
      display: flex;
      justify-content: center;
    }

    .inspiration-content h4 {
      font-family: 'Cormorant Garamond', serif;
      color: #80586D;
      margin-bottom: 10px;
      font-size: 1.3rem;
    }

    .inspiration-content p {
      color: #7B6B63;
      text-align: center;
      margin: 0;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Explore Section */
    .explore-all {
      text-align: center;
      margin-top: 50px;
    }

    /* Animations */
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .site-title {
        font-size: 2.5rem;
      }
      
      .tagline {
        font-size: 1.1rem;
      }
      
      .craft-grid {
        grid-template-columns: 1fr;
        gap: 25px;
      }
      
      .hero-section {
        padding: 50px 20px;
      }
      
      .featured-section {
        padding: 0 20px 40px;
      }
      
      .values-section {
        grid-template-columns: 1fr;
        padding: 40px 20px;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.error = 'Impossible de charger nos créations';
        this.loading = false;
        this.products = this.getMockProducts();
      }
    });
  }

  getDescription(product: Product): string {
    if (!product.description) return '';
    return product.description.length > 120 
      ? product.description.substring(0, 120) + '...' 
      : product.description;
  }

  viewProduct(id: number): void {
    this.router.navigate(['/products', id]);
  }

  viewAllProducts(): void {
    this.router.navigate(['/products']);
  }

  private getMockProducts(): Product[] {
    return [
      {
        id: 1,
        name: 'Vase en Céramique Berbère',
        description: 'Vase traditionnel modelé à la main et décoré de motifs ancestraux',
        price: 450,
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=400&fit=crop',
        category: 'CERAMIQUE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Tapis en Laine Naturelle',
        description: 'Tapis tissé artisanalement avec de la laine de mouton locale',
        price: 1200,
        stock: 5,
        imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=400&fit=crop',
        category: 'TEXTILE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Plateau en Bois d\'Olivier',
        description: 'Plateau sculpté dans du bois d\'olivier centenaire, finition naturelle',
        price: 280,
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1560762486-dacadae6d479?w=400&h=400&fit=crop',
        category: 'BOIS',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 4,
        name: 'Lampe en Cuivre Martelé',
        description: 'Lampe créée à partir de cuivre martelé à la main, éclat chaleureux',
        price: 650,
        stock: 6,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
        category: 'METAL',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 5,
        name: 'Set de Bols en Terre Cuite',
        description: 'Ensemble de 4 bols en terre cuite, chacun avec ses variations uniques',
        price: 320,
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        category: 'CERAMIQUE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 6,
        name: 'Écharpe en Coton Teint Main',
        description: 'Écharpe légère teinte avec des pigments naturels, motif unique',
        price: 180,
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1576872381143-d2b7c42a5b71?w=400&h=400&fit=crop',
        category: 'TEXTILE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }
}