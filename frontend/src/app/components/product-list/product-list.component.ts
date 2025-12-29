import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';

// Créer une interface étendue pour les produits artisanaux
interface ArtisanProduct extends Product {
  origin: string;
  isNew: boolean;
  rating: string;
}

@Component({
  selector: 'app-product-list',
  template: `
    <div class="products-container">
      <!-- Hero Section Artisanale -->
      <div class="artisan-hero">
        <div class="hero-content">
          <h1 class="hero-title">L'Atelier des Créations</h1>
          <p class="hero-subtitle">
            Découvrez l'authenticité de l'artisanat marocain, des produits faits main avec passion
          </p>
          <div class="hero-divider">
            <div class="divider-dot"></div>
            <div class="divider-dot"></div>
            <div class="divider-dot"></div>
          </div>
        </div>
      </div>

      <!-- Navigation des catégories -->
      <div class="category-navigation">
        <div class="category-scroll">
          @for (cat of allCategories; track cat.id) {
            <button class="category-chip" 
                    [class.active]="selectedCategory === cat.id"
                    (click)="selectCategory(cat.id)">
              <div class="category-icon" [innerHTML]="getCategoryIcon(cat.id)"></div>
              <span>{{ cat.name }}</span>
            </button>
          }
        </div>
      </div>

      <!-- Barre de recherche artisanale -->
      <div class="artisan-search-bar">
        <div class="search-container">
          <div class="search-input-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"/>
            </svg>
            <input type="text" 
                   [(ngModel)]="searchKeyword" 
                   placeholder="Rechercher un produit artisanal..." 
                   class="artisan-search-input"
                   (keyup.enter)="search()">
            @if (searchKeyword) {
              <button class="clear-search" (click)="clearSearch()">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                </svg>
              </button>
            }
          </div>
          
          <div class="search-actions">
            <button class="btn-artisan-filter" (click)="toggleSortMenu()">
              <svg class="filter-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M14,12V19.88C14.04,20.18 13.94,20.5 13.71,20.71C13.32,21.1 12.69,21.1 12.3,20.71L10.29,18.7C10.06,18.47 9.96,18.16 10,17.87V12H9.97L4.21,4.62C3.87,4.19 3.95,3.56 4.38,3.22C4.57,3.08 4.78,3 5,3V3H19V3C19.22,3 19.43,3.08 19.62,3.22C20.05,3.56 20.13,4.19 19.79,4.62L14.03,12H14Z"/>
              </svg>
              Trier
            </button>
            
            @if (showSortMenu) {
              <div class="sort-menu">
                <button (click)="sortBy('price-asc')" [class.active]="sortByField === 'price-asc'">
                  Prix croissant
                </button>
                <button (click)="sortBy('price-desc')" [class.active]="sortByField === 'price-desc'">
                  Prix décroissant
                </button>
                <button (click)="sortBy('newest')" [class.active]="sortByField === 'newest'">
                  Nouveautés
                </button>
                <button (click)="sortBy('stock')" [class.active]="sortByField === 'stock'">
                  En stock
                </button>
              </div>
            }
          </div>
        </div>
        
        <div class="results-info">
          <p>{{ products.length }} produit(s) trouvé(s)</p>
          <button class="btn-clear-all" (click)="clearAllFilters()">
            <svg viewBox="0 0 24 24" width="14" height="14">
              <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
            </svg>
            Effacer les filtres
          </button>
        </div>
      </div>

      <!-- États -->
      @if (loading) {
        <div class="artisan-loading">
          <div class="craft-loader">
            <div class="weaving-loom">
              <div class="thread"></div>
              <div class="thread"></div>
              <div class="thread"></div>
            </div>
          </div>
          <p>Nos artisans préparent votre sélection...</p>
        </div>
      }
      
      @if (error && !loading) {
        <div class="artisan-error">
          <div class="error-icon">
            <svg viewBox="0 0 24 24" width="40" height="40">
              <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M13,17H11V15H13V17M13,13H11V7H13V13Z"/>
            </svg>
          </div>
          <h3>Oups ! Notre atelier rencontre un problème</h3>
          <p>{{ error }}</p>
          <button class="btn-artisan-retry" (click)="loadProducts()">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path fill="currentColor" d="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"/>
            </svg>
            Réessayer
          </button>
        </div>
      }
      
      <!-- Grille de produits artisanaux -->
      @if (!loading && !error) {
        @if (products.length > 0) {
          <div class="artisan-products-grid">
            @for (product of products; track product.id) {
              <div class="artisan-product-card" (click)="viewProduct(product.id)">
                <div class="card-header">
                  <div class="product-meta">
                    <span class="product-origin">{{ product.origin }}</span>
                    <span class="product-category">
                      <span class="category-icon" [innerHTML]="getCategoryIcon(product.category)"></span>
                      {{ formatCategory(product.category) }}
                    </span>
                  </div>
                  @if (product.isNew) {
                    <div class="new-badge">Nouveau</div>
                  }
                </div>
                
                <div class="product-image-container">
                  <img [src]="product.imageUrl" 
                       [alt]="product.name" 
                       class="artisan-product-image"
                       loading="lazy">
                  <div class="image-overlay">
                    <button class="btn-quick-view" (click)="$event.stopPropagation(); viewProduct(product.id)">
                      Voir le détail
                    </button>
                  </div>
                </div>
                
                <div class="artisan-product-info">
                  <h3 class="product-name">{{ product.name }}</h3>
                  <p class="product-description">{{ product.description }}</p>
                  
                  <div class="artisan-details">
                    <div class="detail-item">
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path fill="currentColor" d="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z"/>
                      </svg>
                      <span>{{ product.origin }}</span>
                    </div>
                    
                    <div class="detail-item">
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path fill="currentColor" d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"/>
                      </svg>
                      <span>{{ product.rating }}/5</span>
                    </div>
                  </div>
                  
                  <div class="artisan-product-footer">
                    <div class="price-stock">
                      <div class="artisan-price">
                        <span class="price-currency">DH</span>
                        <span class="price-amount">{{ product.price }}</span>
                        <span class="price-decimal">,00</span>
                      </div>
                      
                      <div class="stock-indicator">
                        <div class="stock-bar">
                          <div class="stock-fill" [style.width.%]="(product.stock / 50) * 100"></div>
                        </div>
                        <span class="stock-text" [class.low]="product.stock <= 5">
                          {{ product.stock <= 5 ? 'Bientôt épuisé' : 'Disponible' }}
                        </span>
                      </div>
                    </div>
                    
                    <button class="btn-artisan-action" 
                            (click)="$event.stopPropagation(); viewProduct(product.id)">
                      <svg class="cart-icon" viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M17,18C15.89,18 15,18.89 15,20C15,21.1 15.89,22 17,22C18.1,22 19,21.1 19,20C19,18.89 18.1,18 17,18M1,2H4.27L5.21,4H20A1,1 0 0,1 21,5C21,5.17 20.95,5.34 20.88,5.5L17.3,11.97C16.96,12.58 16.3,13 15.55,13H8.1L7.2,14.63L7.17,14.75A0.25,0.25 0 0,0 7.42,15H19V17H7C5.89,17 5,16.1 5,15C5,14.65 5.09,14.32 5.24,14.04L6.6,11.59L3,4H1V2M7,18C5.89,18 5,18.89 5,20C5,21.1 5.89,22 7,22C8.1,22 9,21.1 9,20C9,18.89 8.1,18 7,18M16,11L18.78,6H6.14L8.5,11H16Z"/>
                      </svg>
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="artisan-empty">
            <div class="empty-illustration">
              <svg viewBox="0 0 200 200" width="120" height="120">
                <path fill="#F0E6DC" d="M100,30 C70,30 40,50 40,80 C40,110 70,130 100,130 C130,130 160,110 160,80 C160,50 130,30 100,30 Z"/>
                <path fill="#C49D83" d="M80,70 L120,70 L120,90 L80,90 Z"/>
                <circle fill="#9F5540" cx="70" cy="80" r="8"/>
                <circle fill="#9F5540" cx="130" cy="80" r="8"/>
              </svg>
            </div>
            <h3>Notre atelier est vide...</h3>
            <p>Aucun produit ne correspond à vos critères de recherche</p>
            <p class="empty-suggestion">Nos artisans créent de nouvelles pièces chaque jour</p>
            <button class="btn-artisan-explore" (click)="clearAllFilters()">
              Voir toutes nos créations
            </button>
          </div>
        }
      }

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
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500&family=Playfair+Display:wght@400;500;600&display=swap');

    .products-container {
      padding: 0;
      max-width: 1400px;
      margin: 0 auto;
      font-family: 'Inter', sans-serif;
      background: #FAF7F2;
    }

    /* Hero Section */
    .artisan-hero {
      background: linear-gradient(rgba(159, 85, 64, 0.9), rgba(128, 88, 109, 0.8)),
                  url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&h=500&fit=crop');
      background-size: cover;
      background-position: center;
      padding: 80px 30px;
      text-align: center;
      color: white;
      margin-bottom: 40px;
    }

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 3.2rem;
      font-weight: 600;
      margin-bottom: 20px;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }

    .hero-subtitle {
      font-size: 1.3rem;
      margin-bottom: 30px;
      opacity: 0.95;
      font-weight: 300;
    }

    .hero-divider {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 30px;
    }

    .divider-dot {
      width: 8px;
      height: 8px;
      background: white;
      border-radius: 50%;
      opacity: 0.7;
    }

    /* Navigation des catégories */
    .category-navigation {
      padding: 0 30px 30px;
    }

    .category-scroll {
      display: flex;
      gap: 15px;
      overflow-x: auto;
      padding: 10px 5px;
      scrollbar-width: none;
    }

    .category-scroll::-webkit-scrollbar {
      display: none;
    }

    .category-chip {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 25px;
      background: white;
      border: 2px solid #E8D9C8;
      border-radius: 30px;
      cursor: pointer;
      transition: all 0.3s ease;
      white-space: nowrap;
      font-weight: 500;
      color: #80586D;
    }

    .category-chip:hover {
      border-color: #C49D83;
      transform: translateY(-2px);
    }

    .category-chip.active {
      background: #9F5540;
      color: white;
      border-color: #9F5540;
    }

    .category-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
    }

    .category-icon svg {
      width: 100%;
      height: 100%;
    }

    /* Barre de recherche */
    .artisan-search-bar {
      background: white;
      border-radius: 15px;
      padding: 25px;
      margin: 0 30px 40px;
      box-shadow: 0 10px 30px rgba(159, 85, 64, 0.08);
      border: 1px solid #E8D9C8;
    }

    .search-container {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .search-input-wrapper {
      flex: 1;
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      color: #9F5540;
    }

    .artisan-search-input {
      width: 100%;
      padding: 15px 50px 15px 55px;
      border: 2px solid #E8D9C8;
      border-radius: 10px;
      font-size: 1rem;
      background: #FAF7F2;
      color: #80586D;
      transition: all 0.3s ease;
    }

    .artisan-search-input:focus {
      outline: none;
      border-color: #9F5540;
      background: white;
      box-shadow: 0 0 0 3px rgba(159, 85, 64, 0.1);
    }

    .clear-search {
      position: absolute;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      color: #9E8277;
      padding: 5px;
      border-radius: 50%;
    }

    .clear-search:hover {
      background: #F0E6DC;
    }

    .search-actions {
      position: relative;
    }

    .btn-artisan-filter {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 15px 25px;
      background: white;
      border: 2px solid #E8D9C8;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 500;
      color: #80586D;
      transition: all 0.3s ease;
    }

    .btn-artisan-filter:hover {
      border-color: #9F5540;
    }

    .filter-icon {
      width: 18px;
      height: 18px;
    }

    .sort-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      padding: 10px;
      z-index: 100;
      min-width: 180px;
      margin-top: 10px;
      border: 1px solid #E8D9C8;
    }

    .sort-menu button {
      display: block;
      width: 100%;
      padding: 10px 15px;
      text-align: left;
      border: none;
      background: none;
      cursor: pointer;
      border-radius: 5px;
      color: #80586D;
      transition: background 0.3s ease;
    }

    .sort-menu button:hover {
      background: #FAF7F2;
    }

    .sort-menu button.active {
      background: #9F5540;
      color: white;
    }

    .results-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 1px dashed #E8D9C8;
    }

    .results-info p {
      color: #9E8277;
      font-weight: 500;
    }

    .btn-clear-all {
      display: flex;
      align-items: center;
      gap: 8px;
      background: none;
      border: 1px solid #9E8277;
      color: #9E8277;
      padding: 8px 16px;
      border-radius: 20px;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }

    .btn-clear-all:hover {
      background: #9E8277;
      color: white;
    }

    /* Grille de produits */
    .artisan-products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 30px;
      padding: 0 30px;
    }

    .artisan-product-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(159, 85, 64, 0.08);
      transition: all 0.4s ease;
      border: 1px solid #E8D9C8;
      cursor: pointer;
    }

    .artisan-product-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(159, 85, 64, 0.15);
      border-color: #C49D83;
    }

    .card-header {
      padding: 15px 20px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .product-meta {
      display: flex;
      gap: 10px;
      font-size: 0.85rem;
    }

    .product-origin {
      background: #E8F4FD;
      color: #3498db;
      padding: 4px 10px;
      border-radius: 12px;
      font-weight: 500;
    }

    .product-category {
      color: #9E8277;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .new-badge {
      background: #FF9800;
      color: white;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .product-image-container {
      position: relative;
      height: 220px;
      overflow: hidden;
    }

    .artisan-product-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    .artisan-product-card:hover .artisan-product-image {
      transform: scale(1.05);
    }

    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(159, 85, 64, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .artisan-product-card:hover .image-overlay {
      opacity: 1;
    }

    .btn-quick-view {
      background: white;
      color: #9F5540;
      border: none;
      padding: 12px 25px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-quick-view:hover {
      background: #F0E6DC;
      transform: scale(1.05);
    }

    .artisan-product-info {
      padding: 25px;
    }

    .product-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.5rem;
      color: #80586D;
      margin-bottom: 12px;
      font-weight: 600;
      line-height: 1.3;
    }

    .product-description {
      color: #7B6B63;
      font-size: 0.95rem;
      line-height: 1.5;
      margin-bottom: 20px;
      height: 70px;
      overflow: hidden;
    }

    .artisan-details {
      display: flex;
      gap: 20px;
      margin-bottom: 25px;
      padding-bottom: 20px;
      border-bottom: 1px dashed #E8D9C8;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #9E8277;
      font-size: 0.9rem;
    }

    .detail-item svg {
      width: 16px;
      height: 16px;
      color: #C49D83;
    }

    .artisan-product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .price-stock {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .artisan-price {
      display: flex;
      align-items: baseline;
      gap: 5px;
    }

    .price-currency {
      font-size: 0.9rem;
      color: #9F5540;
      font-weight: 600;
    }

    .price-amount {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      color: #80586D;
      font-weight: 700;
    }

    .price-decimal {
      font-size: 0.9rem;
      color: #9E8277;
    }

    .stock-indicator {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .stock-bar {
      width: 60px;
      height: 6px;
      background: #F0E6DC;
      border-radius: 3px;
      overflow: hidden;
    }

    .stock-fill {
      height: 100%;
      background: linear-gradient(90deg, #4CAF50, #45a049);
      border-radius: 3px;
    }

    .stock-text {
      font-size: 0.8rem;
      color: #7B6B63;
    }

    .stock-text.low {
      color: #FF9800;
      font-weight: 500;
    }

    .btn-artisan-action {
      display: flex;
      align-items: center;
      gap: 10px;
      background: linear-gradient(135deg, #9F5540, #80586D);
      color: white;
      border: none;
      padding: 12px 25px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-artisan-action:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(159, 85, 64, 0.3);
    }

    /* États */
    .artisan-loading {
      text-align: center;
      padding: 80px 30px;
    }

    .craft-loader {
      position: relative;
      width: 80px;
      height: 80px;
      margin: 0 auto 30px;
    }

    .weaving-loom {
      width: 100%;
      height: 100%;
      position: relative;
      animation: weave 2s linear infinite;
    }

    .thread {
      position: absolute;
      background: #C49D83;
      border-radius: 2px;
    }

    .thread:nth-child(1) {
      width: 100%;
      height: 4px;
      top: 50%;
      transform: translateY(-50%);
    }

    .thread:nth-child(2) {
      width: 4px;
      height: 100%;
      left: 33.33%;
    }

    .thread:nth-child(3) {
      width: 4px;
      height: 100%;
      right: 33.33%;
    }

    .artisan-loading p {
      color: #9E8277;
      font-size: 1.1rem;
      font-style: italic;
    }

    .artisan-error, .artisan-empty {
      text-align: center;
      padding: 80px 30px;
      background: white;
      border-radius: 15px;
      margin: 30px;
      border: 1px solid #E8D9C8;
    }

    .error-icon svg {
      color: #9F5540;
    }

    .artisan-error h3 {
      color: #9F5540;
      margin-bottom: 15px;
      font-family: 'Cormorant Garamond', serif;
    }

    .btn-artisan-retry {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #C49D83;
      color: white;
      border: none;
      padding: 12px 30px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 500;
      margin-top: 25px;
      transition: background 0.3s ease;
    }

    .btn-artisan-retry:hover {
      background: #B58A6F;
    }

    .artisan-empty h3 {
      color: #80586D;
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      margin: 20px 0 10px;
    }

    .empty-illustration {
      margin-bottom: 30px;
    }

    .empty-suggestion {
      color: #9E8277;
      font-style: italic;
      margin-top: 5px;
    }

    .btn-artisan-explore {
      background: linear-gradient(135deg, #9F5540, #80586D);
      color: white;
      border: none;
      padding: 15px 35px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      margin-top: 25px;
      transition: all 0.3s ease;
    }

    .btn-artisan-explore:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(159, 85, 64, 0.3);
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

    /* Animations */
    @keyframes weave {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(180deg); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .artisan-hero {
        padding: 50px 20px;
      }
      
      .hero-title {
        font-size: 2.2rem;
      }
      
      .hero-subtitle {
        font-size: 1.1rem;
      }
      
      .artisan-products-grid {
        grid-template-columns: 1fr;
        padding: 0 20px;
        gap: 25px;
      }
      
      .search-container {
        flex-direction: column;
      }
      
      .artisan-search-bar {
        margin: 0 20px 30px;
        padding: 20px;
      }
      
      .category-navigation {
        padding: 0 20px 20px;
      }
      
      .inspiration-section {
        margin: 40px 20px;
        padding: 40px 20px;
      }
      
      .inspiration-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: ArtisanProduct[] = [];
  allCategories = [
    { id: '', name: 'Tout voir', icon: '' },
    { id: 'CERAMIQUE', name: 'Céramique', icon: '' },
    { id: 'TEXTILE', name: 'Textile', icon: '' },
    { id: 'BOIS', name: 'Bois sculpté', icon: '' },
    { id: 'METAL', name: 'Métal forgé', icon: '' },
    { id: 'CUIR', name: 'Maroquinerie', icon: '' },
    { id: 'VANNERIE', name: 'Vannerie', icon: '' },
    { id: 'BIJOUX', name: 'Bijoux', icon: '' },
    { id: 'DECORATION', name: 'Décoration', icon: '' }
  ];
  
  categories: string[] = [];
  selectedCategory: string = '';
  searchKeyword: string = '';
  loading = true;
  error = '';
  showSortMenu = false;
  sortByField = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  // Méthode pour sélectionner une catégorie
  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    if (categoryId) {
      this.filterByCategory();
    } else {
      this.loadProducts();
    }
  }

  // Méthode de recherche
  search(): void {
    if (this.searchKeyword.trim()) {
      this.loading = true;
      this.productService.searchProducts(this.searchKeyword).subscribe({
        next: (products) => {
          this.products = this.enhanceProducts(products) as ArtisanProduct[];
          this.loading = false;
        },
        error: (error) => {
          console.error('Error searching products:', error);
          this.error = 'Erreur lors de la recherche';
          this.loading = false;
        }
      });
    } else {
      this.loadProducts();
    }
  }

  // Méthode pour effacer la recherche
  clearSearch(): void {
    this.searchKeyword = '';
    this.loadProducts();
  }

  // Méthode pour afficher/masquer le menu de tri
  toggleSortMenu(): void {
    this.showSortMenu = !this.showSortMenu;
  }

  // Méthode de tri
  sortBy(field: string): void {
    this.sortByField = field;
    this.showSortMenu = false;
    
    const sorted = [...this.products];
    switch (field) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'stock':
        sorted.sort((a, b) => b.stock - a.stock);
        break;
    }
    this.products = sorted;
  }

  // Méthode pour effacer tous les filtres
  clearAllFilters(): void {
    this.selectedCategory = '';
    this.searchKeyword = '';
    this.sortByField = '';
    this.showSortMenu = false;
    this.loadProducts();
  }

  // Méthode pour voir les détails d'un produit
  viewProduct(id: number): void {
    this.router.navigate(['/products', id]);
  }

  // Chargement des produits
  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = this.enhanceProducts(products) as ArtisanProduct[];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.error = 'Désolé, notre atelier rencontre un problème technique';
        this.loading = false;
        this.products = this.getArtisanProducts() as ArtisanProduct[];
      }
    });
  }

  // Chargement des catégories
  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.categories = ['CERAMIQUE', 'TEXTILE', 'BOIS', 'METAL', 'CUIR', 'VANNERIE', 'BIJOUX', 'DECORATION'];
      }
    });
  }

  // Filtrage par catégorie
  filterByCategory(): void {
    if (this.selectedCategory) {
      this.loading = true;
      this.productService.getProductsByCategory(this.selectedCategory).subscribe({
        next: (products) => {
          this.products = this.enhanceProducts(products) as ArtisanProduct[];
          this.loading = false;
        },
        error: (error) => {
          console.error('Error filtering products:', error);
          this.error = 'Erreur lors du filtrage par catégorie';
          this.loading = false;
        }
      });
    }
  }

  // Obtention de l'icône SVG pour une catégorie
  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      '': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/></svg>',
      'CERAMIQUE': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,2C17.5,2 22,5.58 22,10C22,12.12 21.08,14.07 19.67,15.54L12,22.54L4.33,15.54C2.92,14.07 2,12.12 2,10C2,5.58 6.5,2 12,2M12,4C7.92,4 4.55,6.84 4.04,10.56L12,18.56L19.96,10.56C19.45,6.84 16.08,4 12,4Z"/></svg>',
      'TEXTILE': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,12L12,9L14.26,6.74L17.03,4.97L19.5,7.5L18,9L16.5,7.5L17,8L18.5,9.5L18,10L16.5,8.5L14.74,10.26L12,13M12,12L9,12L6.74,14.26L4.97,17.03L7.5,19.5L9,18L7.5,16.5L8,17L9.5,18.5L10,18L8.5,16.5L10.26,14.74L13,12M19.5,7.5L18,9L16.5,7.5L17,8L18.5,9.5L18,10L16.5,8.5L14.74,10.26L12,13L12,12L9,12L6.74,14.26L4.97,17.03L7.5,19.5L9,18L7.5,16.5L8,17L9.5,18.5L10,18L8.5,16.5L10.26,14.74L13,12L12,12L12,9L14.26,6.74L17.03,4.97L19.5,7.5Z"/></svg>',
      'BOIS': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,2C11.11,4.18 10.57,5.61 9.58,7.73C10.19,8.37 10.93,9 12,9.25C13.07,9 13.81,8.37 14.42,7.73C13.43,5.61 12.89,4.18 12,2M20,20C20,21.1 19.1,22 18,22H6C4.9,22 4,21.1 4,20V12C4,11.39 4.36,10.87 4.91,10.59C4.36,10.87 4,11.39 4,12V20C4,21.1 4.9,22 6,22H18C19.1,22 20,21.1 20,20V12C20,11.39 19.64,10.87 19.09,10.59C19.64,10.87 20,11.39 20,12V20Z"/></svg>',
      'METAL': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.92,5H5L10,10H6.92L6.92,5M18,18V16.92L14,12.92L14,18H18M12,10L8,6H11.08L11.08,10H12M17.66,11.66L16.25,10.25L13.75,12.75L15.16,14.16L17.66,11.66M16.25,22.5L14.84,21.09L13.75,22.18L15.16,23.59L16.25,22.5M4.22,11.22L5.63,12.63L7.03,11.22L5.63,9.81L4.22,11.22M12,18V14.92L13,15.92V18H12M11.66,7.66L10.25,6.25L8.75,7.75L10.16,9.16L11.66,7.66M6.92,14H5L10,19H6.92L6.92,14Z"/></svg>',
      'CUIR': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,2C9.66,2 7.5,2.5 5.65,3.35L4.24,1.93C6.59,0.78 9.24,0.17 12,0.17C14.76,0.17 17.41,0.78 19.76,1.93L18.35,3.35C16.5,2.5 14.34,2 12,2M12,4C14.21,4 16.26,4.78 17.95,6.05L16.53,7.46C15.28,6.5 13.69,6 12,6C10.31,6 8.72,6.5 7.47,7.46L6.05,6.05C7.74,4.78 9.79,4 12,4M12,6C13.26,6 14.45,6.32 15.54,6.88L14.12,8.29C13.34,7.88 12.44,7.62 11.5,7.5C10.56,7.62 9.66,7.88 8.88,8.29L7.46,6.88C8.55,6.32 9.74,6 11,6H12M12,8C12.34,8 12.67,8.04 13,8.1L11.5,9.6C10.72,9.23 9.8,9 8.84,9C7.88,9 6.96,9.23 6.18,9.6L4.77,8.19C5.69,7.61 6.78,7.25 8,7.1C9.22,7.25 10.31,7.61 11.23,8.19L12,8.97C12,8.65 12,8.32 12,8Z"/></svg>',
      'VANNERIE': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20,8H16L15,21H9L8,8H4L5,15H7L6.5,21H17.5L17,15H19L20,8Z"/></svg>',
      'BIJOUX': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16,9C18.33,9 23,10.17 23,12.5V15H17V12.5C17,11 16.19,9.89 15.04,9.05L16,9M8,9C10.33,9 15,10.17 15,12.5V15H1V12.5C1,10.17 5.67,9 8,9M8,7C6.34,7 5,5.66 5,4C5,2.34 6.34,1 8,1C9.66,1 11,2.34 11,4C11,5.66 9.66,7 8,7M16,7C14.34,7 13,5.66 13,4C13,2.34 14.34,1 16,1C17.66,1 19,2.34 19,4C19,5.66 17.66,7 16,7Z"/></svg>',
      'DECORATION': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,13.5 12,13.5C10.74,13.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3,3 0 0,0 9,9A3,3 0 0,0 12,11A3,3 0 0,0 15,9A3,3 0 0,0 12,6Z"/></svg>'
    };
    return icons[category] || icons[''];
  }

  // Formatage du nom de catégorie
  formatCategory(category: string): string {
    const categoryMap: { [key: string]: string } = {
      'CERAMIQUE': 'Céramique',
      'TEXTILE': 'Textile',
      'BOIS': 'Bois sculpté',
      'METAL': 'Métal forgé',
      'CUIR': 'Maroquinerie',
      'VANNERIE': 'Vannerie',
      'BIJOUX': 'Bijoux',
      'DECORATION': 'Décoration'
    };
    return categoryMap[category] || category;
  }

  // Enrichissement des produits avec des données supplémentaires
  private enhanceProducts(products: Product[]): ArtisanProduct[] {
    return products.map(product => ({
      ...product,
      origin: this.getRandomOrigin(),
      isNew: Math.random() > 0.5,
      rating: (Math.random() * 1 + 4).toFixed(1)
    })) as ArtisanProduct[];
  }

  // Obtention d'une origine aléatoire
  private getRandomOrigin(): string {
    const origins = ['Marrakech', 'Fès', 'Chefchaouen', 'Essaouira', 'Taroudant', 'Tétouan', 'Agadir', 'Rabat'];
    return origins[Math.floor(Math.random() * origins.length)];
  }

  // Produits artisanaux de démonstration
  private getArtisanProducts(): ArtisanProduct[] {
    const mockProducts = [
      {
        id: 1,
        name: 'Vase Zellige Traditionnel',
        description: 'Vase en céramique émaillée aux motifs zellige traditionnels, fabriqué à Fès',
        price: 450,
        stock: 8,
        imageUrl: 'https://via.placeholder.com/400x400/2f855a/ffffff?text=Vase+Zellige',
        category: 'CERAMIQUE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Tapis Beni Ouarain',
        description: 'Tapis berbère en laine naturelle, tissé à la main dans les montagnes du Moyen Atlas',
        price: 1200,
        stock: 3,
        imageUrl: 'https://via.placeholder.com/400x400/805ad5/ffffff?text=Tapis+Beni+Ouarain',
        category: 'TEXTILE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Plateau en Bois de Thuya',
        description: 'Plateau sculpté dans du bois de thuya centenaire, finition cire naturelle',
        price: 280,
        stock: 12,
        imageUrl: 'https://via.placeholder.com/400x400/9c4221/ffffff?text=Bois+de+Thuya',
        category: 'BOIS',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 4,
        name: 'Lanterne en Laiton',
        description: 'Lanterne en laiton martelé, décorée de motifs géométriques traditionnels',
        price: 320,
        stock: 15,
        imageUrl: 'https://via.placeholder.com/400x400/d69e2e/ffffff?text=Lanterne+Laiton',
        category: 'METAL',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 5,
        name: 'Sac à Main en Cuir',
        description: 'Sac en cuir de chèvre tanné végétalement, teinture naturelle',
        price: 680,
        stock: 6,
        imageUrl: 'https://via.placeholder.com/400x400/744210/ffffff?text=Sac+en+Cuir',
        category: 'CUIR',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 6,
        name: 'Panier en Rotin Tressé',
        description: 'Panier traditionnel tressé en rotin, idéal pour le pain ou les courses',
        price: 95,
        stock: 25,
        imageUrl: 'https://via.placeholder.com/400x400/276749/ffffff?text=Panier+Rotin',
        category: 'VANNERIE',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 7,
        name: 'Boucles d\'Oreilles Argent',
        description: 'Boucles d\'oreilles en argent massif, inspirées des bijoux berbères',
        price: 180,
        stock: 20,
        imageUrl: 'https://via.placeholder.com/400x400/718096/ffffff?text=Bijoux+Argent',
        category: 'BIJOUX',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 8,
        name: 'Miroir Mosaic',
        description: 'Miroir entouré de mosaïque traditionnelle marocaine (zellige)',
        price: 420,
        stock: 7,
        imageUrl: 'https://via.placeholder.com/400x400/319795/ffffff?text=Miroir+Zellige',
        category: 'DECORATION',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

    ];

    return mockProducts.map(product => ({
      ...product,
      origin: this.getRandomOrigin(),
      isNew: Math.random() > 0.5,
      rating: (Math.random() * 1 + 4).toFixed(1)
    })) as ArtisanProduct[];
  }
}