import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../../services/product.service';

@Component({
  selector: 'app-admin-products',
  template: `
    <div class="admin-products-container">
      <!-- En-tête avec effet tissé -->
      <div class="woven-header">
        <div class="header-content">
          <h1 class="main-title">
            <span class="title-decor">━━</span>
            Galerie des Créations
            <span class="title-decor">━━</span>
          </h1>
          <p class="subtitle">Le patrimoine précieux de votre atelier</p>
          <div class="header-icons">
            <svg class="header-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z"/>
            </svg>
            <svg class="header-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
            </svg>
            <svg class="header-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4Z"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Carte de vision globale -->
      <div class="master-card">
        <div class="master-header">
          <div class="master-title">
            <svg class="master-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M21.41,11.58L12.41,2.58C12.05,2.22 11.55,2 11,2H4C2.89,2 2,2.89 2,4V11C2,11.55 2.22,12.05 2.59,12.41L11.59,21.41C11.95,21.78 12.45,22 13,22C13.55,22 14.05,21.78 14.41,21.41L21.41,14.41C21.78,14.05 22,13.55 22,13C22,12.45 21.77,11.94 21.41,11.58M5.5,7C4.67,7 4,6.33 4,5.5C4,4.67 4.67,4 5.5,4C6.33,4 7,4.67 7,5.5C7,6.33 6.33,7 5.5,7M17.27,15.27L13,19.54L8.73,15.27C8.28,14.81 8,14.19 8,13.5C8,12.12 9.12,11 10.5,11C11.19,11 11.82,11.28 12.27,11.74L13,12.46L13.73,11.73C14.18,11.28 14.81,11 15.5,11C16.88,11 18,12.12 18,13.5C18,14.19 17.72,14.82 17.27,15.27Z"/>
            </svg>
            <span>Tableau de Bord Artisanal</span>
          </div>
          <div class="master-date">
            <svg class="calendar-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z"/>
            </svg>
            {{ currentDate | date:'dd MMMM yyyy' }}
          </div>
        </div>

        <!-- Statistiques avec design organique -->
        <div class="organic-stats">
          <div class="stat-item" *ngFor="let stat of stats" [style.background]="stat.gradient">
            <div class="stat-orb" [style.background]="stat.color">
              <svg class="stat-icon" [innerHTML]="stat.icon"></svg>
            </div>
            <div class="stat-content">
              <div class="stat-number">{{ stat.count }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
            <div class="stat-pattern">{{ stat.pattern }}</div>
          </div>
        </div>
      </div>

      <!-- Zone d'actions -->
      <div class="action-panel">
        <div class="filter-ribbon">
          <div class="ribbon-decor">
            <svg viewBox="0 0 24 24">
              <path fill="currentColor" d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
            </svg>
          </div>
          <h3>Gestion des Créations</h3>
          <div class="ribbon-decor">
            <svg viewBox="0 0 24 24">
              <path fill="currentColor" d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
            </svg>
          </div>
        </div>

        <div class="action-grid">
          <button class="action-card" (click)="showAddForm()" [class.active]="showForm">
            <div class="action-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
              </svg>
            </div>
            <div class="action-info">
              <div class="action-name">{{ showForm ? 'Annuler' : 'Nouvelle Création' }}</div>
              <div class="action-desc">Ajouter une pièce unique</div>
            </div>
            <div class="action-dot"></div>
          </button>

          <button class="action-card" (click)="filterByStatus('active')">
            <div class="action-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
            </div>
            <div class="action-info">
              <div class="action-name">Actifs</div>
              <div class="action-desc">{{ activeProductsCount }} produits</div>
            </div>
            <div class="action-dot"></div>
          </button>

          <button class="action-card" (click)="filterByStatus('inactive')">
            <div class="action-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
              </svg>
            </div>
            <div class="action-info">
              <div class="action-name">Inactifs</div>
              <div class="action-desc">{{ inactiveProductsCount }} produits</div>
            </div>
            <div class="action-dot"></div>
          </button>
        </div>

        <div class="search-artisan">
          <div class="search-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"/>
            </svg>
            <input type="text" 
                   [(ngModel)]="searchTerm" 
                   (input)="filterProducts()"
                   placeholder="Rechercher une création par nom, catégorie..."
                   class="search-input">
          </div>
        </div>
      </div>

      <!-- Formulaire de création/édition -->
      <div *ngIf="showForm" class="product-form-container">
        <div class="form-card">
          <div class="form-header">
            <h2>
              <svg class="form-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
              </svg>
              {{ editingProduct ? 'Éditer la Création' : 'Nouvelle Création' }}
            </h2>
          </div>
          
          <form (ngSubmit)="saveProduct()" class="product-form">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">
                  <svg class="label-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7.07,18.28C7.5,17.38 10.12,16.5 12,16.5C13.88,16.5 16.5,17.38 16.93,18.28C15.57,19.36 13.86,20 12,20C10.14,20 8.43,19.36 7.07,18.28M18.36,16.83C16.93,15.09 13.46,14.5 12,14.5C10.54,14.5 7.07,15.09 5.64,16.83C4.62,15.5 4,13.82 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,13.82 19.38,15.5 18.36,16.83M12,6C10.06,6 8.5,7.56 8.5,9.5C8.5,11.44 10.06,13 12,13C13.94,13 15.5,11.44 15.5,9.5C15.5,7.56 13.94,6 12,6M12,11C11.17,11 10.5,10.33 10.5,9.5C10.5,8.67 11.17,8 12,8C12.83,8 13.5,8.67 13.5,9.5C13.5,10.33 12.83,11 12,11Z"/>
                  </svg>
                  Nom de la création
                </label>
                <input type="text" 
                       [(ngModel)]="productForm.name" 
                       name="name" 
                       class="form-input"
                       placeholder="Donnez un nom à votre création"
                       required>
              </div>

              <div class="form-group">
                <label class="form-label">
                  <svg class="label-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M18.5,12A3.5,3.5 0 0,1 22,15.5A3.5,3.5 0 0,1 18.5,19H7.5A3.5,3.5 0 0,1 4,15.5A3.5,3.5 0 0,1 7.5,12H18.5M7.5,10A5.5,5.5 0 0,0 2,15.5A5.5,5.5 0 0,0 7.5,21H18.5A5.5,5.5 0 0,0 24,15.5A5.5,5.5 0 0,0 18.5,10H7.5Z"/>
                  </svg>
                  Prix (€)
                </label>
                <input type="number" 
                       [(ngModel)]="productForm.price" 
                       name="price" 
                       class="form-input"
                       step="0.01" 
                       min="0"
                       placeholder="0.00"
                       required>
              </div>

              <div class="form-group">
                <label class="form-label">
                  <svg class="label-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"/>
                  </svg>
                  Stock disponible
                </label>
                <input type="number" 
                       [(ngModel)]="productForm.stock" 
                       name="stock" 
                       class="form-input"
                       min="0"
                       placeholder="0"
                       required>
              </div>

              <div class="form-group">
                <label class="form-label">
                  <svg class="label-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M21.41,11.58L12.41,2.58C12.05,2.22 11.55,2 11,2H4C2.89,2 2,2.89 2,4V11C2,11.55 2.22,12.05 2.59,12.41L11.58,21.41C11.95,21.78 12.45,22 13,22C13.55,22 14.05,21.78 14.41,21.41L21.41,14.41C21.78,14.05 22,13.55 22,13C22,12.45 21.77,11.94 21.41,11.58Z"/>
                  </svg>
                  Catégorie
                </label>
                <input type="text" 
                       [(ngModel)]="productForm.category" 
                       name="category" 
                       class="form-input"
                       placeholder="Bijoux, Décoration, Vêtements..."
                       required>
              </div>
            </div>

            <div class="form-group full-width">
              <label class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M4,5H20V7H4V5M4,9H20V11H4V9M4,13H20V15H4V13M4,17H14V19H4V17Z"/>
                </svg>
                Description
              </label>
              <textarea [(ngModel)]="productForm.description" 
                        name="description" 
                        class="form-textarea"
                        rows="4"
                        placeholder="Décrivez votre création, ses matériaux, ses dimensions..."
                        required></textarea>
            </div>

            <div class="form-group full-width">
              <label class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M21,3H3C1.9,3 1,3.9 1,5V19C1,20.1 1.9,21 3,21H21C22.1,21 23,20.1 23,19V5C23,3.9 22.1,3 21,3M5,17L8.5,12.5L11,15.5L14.5,11L19,17H5Z"/>
                </svg>
                Image URL
              </label>
              <input type="text" 
                     [(ngModel)]="productForm.imageUrl" 
                     name="imageUrl" 
                     class="form-input"
                     placeholder="https://exemple.com/image.jpg">
              <div class="image-preview" *ngIf="productForm.imageUrl">
                <img [src]="productForm.imageUrl" 
                     [alt]="productForm.name || 'Preview'"
                     (error)="productForm.imageUrl = ''">
              </div>
            </div>

            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" 
                       [(ngModel)]="productForm.active" 
                       name="active"
                       class="checkbox-input">
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">Création visible dans la galerie</span>
              </label>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-submit">
                <svg class="btn-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z"/>
                </svg>
                {{ editingProduct ? 'Mettre à jour' : 'Créer la pièce' }}
              </button>
              <button type="button" class="btn-cancel" (click)="cancelForm()">
                <svg class="btn-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
                </svg>
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Galerie des créations -->
      <div class="creations-gallery">
        <div class="gallery-header">
          <h3>
            <svg class="gallery-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H20V6H4M8.5,15A1.5,1.5 0 0,1 7,13.5A1.5,1.5 0 0,1 8.5,12A1.5,1.5 0 0,1 10,13.5A1.5,1.5 0 0,1 8.5,15M13.5,12A1.5,1.5 0 0,1 15,10.5A1.5,1.5 0 0,1 16.5,12A1.5,1.5 0 0,1 18,13.5A1.5,1.5 0 0,1 16.5,15M11.5,10A1.5,1.5 0 0,1 10,8.5A1.5,1.5 0 0,1 11.5,7A1.5,1.5 0 0,1 13,8.5A1.5,1.5 0 0,1 11.5,10Z"/>
            </svg>
            Collection Artistique
            <span class="gallery-count">{{ filteredProducts.length }}</span>
          </h3>
        </div>

        @if (filteredProducts.length > 0) {
          <div class="creations-grid">
            @for (product of filteredProducts; track product.id) {
              <div class="creation-card">
                <div class="card-texture"></div>
                
                <div class="creation-image">
                  <img [src]="product.imageUrl || 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'" 
                       [alt]="product.name"
                       class="creation-img">
                  <div class="creation-badges">
                    <span class="badge category">{{ product.category }}</span>
                    <span class="badge status" [class.active]="product.active" [class.inactive]="!product.active">
                      {{ product.active ? 'Actif' : 'Inactif' }}
                    </span>
                  </div>
                </div>
                
                <div class="creation-content">
                  <div class="creation-header">
                    <h3 class="creation-title">{{ product.name }}</h3>
                    <div class="creation-price">
                      <span class="price-currency">€</span>
                      <span class="price-amount">{{ product.price | number:'1.2-2' }}</span>
                    </div>
                  </div>
                  
                  <p class="creation-description">{{ product.description.substring(0, 100) }}...</p>
                  
                  <div class="creation-details">
                    <div class="detail-item">
                      <svg class="detail-icon" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"/>
                      </svg>
                      <span class="detail-label">Stock</span>
                      <span class="detail-value" [class.low-stock]="product.stock <= 5">{{ product.stock }}</span>
                    </div>
                    
                    <div class="detail-item">
                      <svg class="detail-icon" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                      </svg>
                      <span class="detail-label">Créé le</span>
                      <span class="detail-value">{{ product.createdAt | date:'dd/MM/yy' }}</span>
                    </div>
                  </div>
                  
                  <div class="creation-actions">
                    <button class="btn-action edit" (click)="editProduct(product)">
                      <svg viewBox="0 0 24 24">
                        <path fill="currentColor" d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"/>
                      </svg>
                      Modifier
                    </button>
                    <button class="btn-action delete" (click)="deleteProduct(product.id)">
                      <svg viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                      </svg>
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="empty-art">
            <div class="empty-canvas">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24">
                  <path fill="currentColor" d="M21.41,11.58L12.41,2.58C12.05,2.22 11.55,2 11,2H4C2.89,2 2,2.89 2,4V11C2,11.55 2.22,12.05 2.59,12.41L11.58,21.41C11.95,21.78 12.45,22 13,22C13.55,22 14.05,21.78 14.41,21.41L21.41,14.41C21.78,14.05 22,13.55 22,13C22,12.45 21.77,11.94 21.41,11.58M5.5,7C4.67,7 4,6.33 4,5.5C4,4.67 4.67,4 5.5,4C6.33,4 7,4.67 7,5.5C7,6.33 6.33,7 5.5,7M17.27,15.27L13,19.54L8.73,15.27C8.28,14.81 8,14.19 8,13.5C8,12.12 9.12,11 10.5,11C11.19,11 11.82,11.28 12.27,11.74L13,12.46L13.73,11.73C14.18,11.28 14.81,11 15.5,11C16.88,11 18,12.12 18,13.5C18,14.19 17.72,14.82 17.27,15.27Z"/>
                </svg>
              </div>
              <div class="empty-title">Atelier vide</div>
              <div class="empty-text">Aucune création ne correspond à votre recherche</div>
              <button class="btn-reset" (click)="resetFilters()">
                Voir toutes les créations
              </button>
            </div>
          </div>
        }
      </div>

      <!-- Pied de page décoratif -->
      <div class="artisan-footer">
        <div class="footer-pattern">
          <span>✦</span>
          <span>✧</span>
          <span>✶</span>
          <span>✷</span>
          <span>✸</span>
        </div>
        <div class="footer-text">
          Galerie des Créations • Patrimoine artistique • {{ currentYear }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500&display=swap');

    .admin-products-container {
      padding: 0;
      background: linear-gradient(135deg, #FEFAF6 0%, #FAF3EB 100%);
      min-height: 100vh;
      font-family: 'Inter', sans-serif;
    }

    /* Header tissé */
    .woven-header {
      background: linear-gradient(135deg, #9F5540 0%, #80586D 100%);
      padding: 40px 30px 50px;
      position: relative;
      overflow: hidden;
    }

    .woven-header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 60px;
      background: repeating-linear-gradient(
        45deg,
        transparent,
        transparent 20px,
        rgba(255,255,255,0.1) 20px,
        rgba(255,255,255,0.1) 40px
      );
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      position: relative;
      z-index: 2;
    }

    .main-title {
      font-family: 'Playfair Display', serif;
      font-size: 3rem;
      color: white;
      margin: 0 0 15px;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .title-decor {
      color: #C49D83;
      margin: 0 20px;
      opacity: 0.7;
    }

    .subtitle {
      color: rgba(255, 255, 255, 0.85);
      font-size: 1.1rem;
      font-style: italic;
      margin-bottom: 25px;
    }

    .header-icons {
      display: flex;
      justify-content: center;
      gap: 25px;
    }

    .header-icon {
      width: 32px;
      height: 32px;
      color: rgba(255, 255, 255, 0.9);
      opacity: 0.8;
    }

    /* Master Card */
    .master-card {
      max-width: 1200px;
      margin: -30px auto 40px;
      background: white;
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 20px 60px rgba(159, 85, 64, 0.15);
      border: 1px solid rgba(196, 157, 131, 0.3);
      position: relative;
      z-index: 10;
    }

    .master-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 2px solid #F0E6DC;
    }

    .master-title {
      display: flex;
      align-items: center;
      gap: 15px;
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      color: #80586D;
      font-weight: 600;
    }

    .master-icon {
      width: 28px;
      height: 28px;
      color: #9F5540;
    }

    .master-date {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #9E8277;
      font-weight: 500;
    }

    .calendar-icon {
      width: 20px;
      height: 20px;
      color: #C49D83;
    }

    /* Statistiques organiques */
    .organic-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 25px;
    }

    .stat-item {
      background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,244,240,0.9) 100%);
      border-radius: 16px;
      padding: 25px;
      display: flex;
      align-items: center;
      gap: 20px;
      position: relative;
      overflow: hidden;
      transition: transform 0.4s ease, box-shadow 0.4s ease;
      border: 1px solid rgba(196, 157, 131, 0.2);
    }

    .stat-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(159, 85, 64, 0.1);
    }

    .stat-orb {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      position: relative;
      z-index: 2;
    }

    .stat-orb::after {
      content: '';
      position: absolute;
      top: -5px;
      left: -5px;
      right: -5px;
      bottom: -5px;
      border-radius: 50%;
      background: inherit;
      opacity: 0.3;
      z-index: 1;
    }

    .stat-icon {
      width: 32px;
      height: 32px;
      color: #80586D;
      z-index: 3;
    }

    .stat-content {
      flex: 1;
      z-index: 2;
    }

    .stat-number {
      font-size: 2.2rem;
      font-weight: 700;
      color: #80586D;
      line-height: 1;
      margin-bottom: 5px;
      font-family: 'Cormorant Garamond', serif;
    }

    .stat-label {
      color: #9E8277;
      font-size: 0.95rem;
      font-weight: 500;
    }

    .stat-pattern {
      position: absolute;
      right: -20px;
      bottom: -20px;
      font-size: 4rem;
      opacity: 0.05;
      z-index: 1;
    }

    /* Panel d'actions */
    .action-panel {
      max-width: 1200px;
      margin: 0 auto 40px;
    }

    .filter-ribbon {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      margin-bottom: 30px;
      position: relative;
    }

    .filter-ribbon::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, #C49D83, transparent);
      z-index: 1;
    }

    .ribbon-decor {
      background: white;
      padding: 0 15px;
      position: relative;
      z-index: 2;
    }

    .ribbon-decor svg {
      width: 24px;
      height: 24px;
      color: #C49D83;
    }

    .filter-ribbon h3 {
      font-family: 'Cormorant Garamond', serif;
      color: #9F5540;
      font-size: 1.6rem;
      font-weight: 600;
      margin: 0;
      position: relative;
      z-index: 2;
      background: white;
      padding: 0 20px;
    }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .action-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 2px solid transparent;
      position: relative;
      overflow: hidden;
      text-align: left;
      width: 100%;
    }

    .action-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(159, 85, 64, 0.1);
    }

    .action-card.active {
      border-color: #9F5540;
      background: rgba(159, 85, 64, 0.05);
    }

    .action-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #F8F4F0;
      flex-shrink: 0;
    }

    .action-icon svg {
      width: 24px;
      height: 24px;
      color: #9F5540;
    }

    .action-info {
      flex: 1;
    }

    .action-name {
      color: #80586D;
      font-weight: 500;
      margin-bottom: 5px;
      font-size: 1.1rem;
    }

    .action-desc {
      color: #9E8277;
      font-size: 0.9rem;
    }

    .action-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #C49D83;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .action-card.active .action-dot {
      opacity: 1;
    }

    /* Search artistique */
    .search-artisan {
      max-width: 600px;
      margin: 0 auto;
    }

    .search-wrapper {
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      color: #9E8277;
      width: 22px;
      height: 22px;
    }

    .search-input {
      width: 100%;
      padding: 18px 20px 18px 55px;
      border: 2px solid rgba(196, 157, 131, 0.3);
      border-radius: 30px;
      background: white;
      color: #5a5a5a;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .search-input:focus {
      outline: none;
      border-color: #9F5540;
      box-shadow: 0 0 0 3px rgba(159, 85, 64, 0.1);
    }

    /* Formulaire */
    .product-form-container {
      max-width: 1200px;
      margin: 0 auto 40px;
      animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .form-card {
      background: white;
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 20px 60px rgba(159, 85, 64, 0.15);
      border: 1px solid rgba(196, 157, 131, 0.3);
    }

    .form-header {
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #F0E6DC;
    }

    .form-header h2 {
      margin: 0;
      color: #80586D;
      font-size: 1.8rem;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: 'Cormorant Garamond', serif;
    }

    .form-icon {
      width: 28px;
      height: 28px;
      color: #9F5540;
    }

    .product-form {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-group.full-width {
      grid-column: 1 / -1;
    }

    .form-label {
      color: #80586D;
      font-weight: 600;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .label-icon {
      width: 18px;
      height: 18px;
      color: #9E8277;
    }

    .form-input, .form-textarea {
      padding: 14px 16px;
      border: 2px solid #F0E6DC;
      border-radius: 10px;
      font-size: 1rem;
      font-family: 'Inter', sans-serif;
      transition: all 0.3s ease;
      background: #FAF3EB;
    }

    .form-input:focus, .form-textarea:focus {
      outline: none;
      border-color: #9F5540;
      background: white;
      box-shadow: 0 0 0 3px rgba(159, 85, 64, 0.1);
    }

    .form-textarea {
      resize: vertical;
      min-height: 100px;
    }

    .image-preview {
      margin-top: 10px;
      border-radius: 10px;
      overflow: hidden;
      border: 2px dashed #C49D83;
      max-width: 300px;
    }

    .image-preview img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      display: block;
    }

    .checkbox-group {
      margin-top: 10px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      user-select: none;
    }

    .checkbox-input {
      display: none;
    }

    .checkbox-custom {
      width: 22px;
      height: 22px;
      border: 2px solid #9F5540;
      border-radius: 6px;
      position: relative;
      transition: all 0.3s ease;
    }

    .checkbox-input:checked + .checkbox-custom {
      background: #9F5540;
    }

    .checkbox-input:checked + .checkbox-custom::after {
      content: '';
      position: absolute;
      left: 6px;
      top: 2px;
      width: 6px;
      height: 12px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }

    .checkbox-text {
      color: #80586D;
      font-weight: 500;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      margin-top: 20px;
      padding-top: 25px;
      border-top: 2px solid #F0E6DC;
    }

    .btn-submit {
      background: linear-gradient(135deg, #9F5540, #80586D);
      color: white;
      border: none;
      padding: 14px 30px;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
    }

    .btn-submit:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(159, 85, 64, 0.3);
    }

    .btn-cancel {
      background: #F8F4F0;
      color: #9E8277;
      border: 2px solid #C49D83;
      padding: 14px 30px;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease;
    }

    .btn-cancel:hover {
      background: #C49D83;
      color: white;
    }

    .btn-icon {
      width: 20px;
      height: 20px;
    }

    /* Galerie des créations */
    .creations-gallery {
      max-width: 1200px;
      margin: 0 auto 60px;
    }

    .gallery-header {
      margin-bottom: 30px;
      padding-bottom: 15px;
      border-bottom: 1px solid #F0E6DC;
    }

    .gallery-header h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      color: #80586D;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .gallery-icon {
      width: 24px;
      height: 24px;
      color: #9F5540;
    }

    .gallery-count {
      background: #9F5540;
      color: white;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
    }

    /* Grille des créations */
    .creations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 25px;
    }

    .creation-card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(159, 85, 64, 0.1);
      transition: transform 0.4s ease, box-shadow 0.4s ease;
      border: 1px solid rgba(196, 157, 131, 0.2);
      position: relative;
    }

    .creation-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 60px rgba(159, 85, 64, 0.2);
    }

    .card-texture {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: repeating-linear-gradient(
        90deg,
        #9F5540,
        #C49D83 10px,
        #9F5540 20px
      );
      opacity: 0.5;
    }

    .creation-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .creation-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .creation-card:hover .creation-img {
      transform: scale(1.05);
    }

    .creation-badges {
      position: absolute;
      top: 15px;
      left: 15px;
      right: 15px;
      display: flex;
      justify-content: space-between;
      z-index: 2;
    }

    .badge {
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .badge.category {
      background: rgba(159, 85, 64, 0.9);
      color: white;
    }

    .badge.status {
      background: rgba(255, 255, 255, 0.9);
      color: #2c3e50;
    }

    .badge.status.active {
      background: rgba(46, 204, 113, 0.9);
      color: white;
    }

    .badge.status.inactive {
      background: rgba(231, 76, 60, 0.9);
      color: white;
    }

    .creation-content {
      padding: 25px;
    }

    .creation-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .creation-title {
      margin: 0;
      color: #80586D;
      font-size: 1.4rem;
      font-weight: 600;
      line-height: 1.3;
      flex: 1;
    }

    .creation-price {
      display: flex;
      align-items: baseline;
      margin-left: 15px;
    }

    .price-currency {
      font-size: 1.2rem;
      color: #9F5540;
      font-weight: 600;
    }

    .price-amount {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      color: #80586D;
      font-weight: 700;
      margin-left: 2px;
    }

    .creation-description {
      color: #9E8277;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0 0 20px;
    }

    .creation-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 20px;
      padding: 15px;
      background: #F8F4F0;
      border-radius: 12px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .detail-icon {
      width: 18px;
      height: 18px;
      color: #9E8277;
      margin-bottom: 5px;
    }

    .detail-label {
      color: #9E8277;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .detail-value {
      color: #80586D;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .detail-value.low-stock {
      color: #e74c3c;
    }

    .creation-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
      padding-top: 20px;
      border-top: 2px solid #F0E6DC;
    }

    .btn-action {
      flex: 1;
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .btn-action svg {
      width: 18px;
      height: 18px;
    }

    .btn-action.edit {
      background: #F8F4F0;
      color: #80586D;
    }

    .btn-action.edit:hover {
      background: #C49D83;
      color: white;
    }

    .btn-action.delete {
      background: #F8F4F0;
      color: #e74c3c;
    }

    .btn-action.delete:hover {
      background: #e74c3c;
      color: white;
    }

    /* État vide artistique */
    .empty-art {
      text-align: center;
      padding: 80px 30px;
    }

    .empty-canvas {
      max-width: 400px;
      margin: 0 auto;
      background: white;
      border-radius: 20px;
      padding: 50px 40px;
      box-shadow: 0 15px 40px rgba(159, 85, 64, 0.1);
      border: 2px dashed #C49D83;
    }

    .empty-icon {
      width: 64px;
      height: 64px;
      color: #C49D83;
      margin: 0 auto 20px;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .empty-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem;
      color: #80586D;
      margin-bottom: 10px;
    }

    .empty-text {
      color: #9E8277;
      margin-bottom: 30px;
      font-size: 1.1rem;
    }

    .btn-reset {
      background: linear-gradient(135deg, #A76844 0%, #9F5540 100%);
      color: white;
      border: none;
      padding: 15px 40px;
      border-radius: 25px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-reset:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(159, 85, 64, 0.3);
    }

    /* Pied de page */
    .artisan-footer {
      text-align: center;
      padding: 40px 30px;
      background: linear-gradient(135deg, #F8F4F0 0%, #FAF3EB 100%);
      margin-top: 60px;
      border-top: 1px solid rgba(196, 157, 131, 0.3);
    }

    .footer-pattern {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-bottom: 20px;
      font-size: 1.5rem;
      color: #C49D83;
    }

    .footer-text {
      color: #9E8277;
      font-size: 0.95rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .main-title {
        font-size: 2.2rem;
      }

      .organic-stats {
        grid-template-columns: repeat(2, 1fr);
      }

      .action-grid {
        grid-template-columns: 1fr;
      }

      .form-grid {
        grid-template-columns: 1fr;
      }

      .creations-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      }

      .form-actions {
        flex-direction: column;
      }

      .btn-submit, .btn-cancel {
        width: 100%;
        justify-content: center;
      }

      .creation-header {
        flex-direction: column;
        gap: 10px;
      }

      .creation-price {
        margin-left: 0;
        align-self: flex-start;
      }
    }

    @media (max-width: 480px) {
      .organic-stats {
        grid-template-columns: 1fr;
      }

      .main-title {
        font-size: 1.8rem;
      }

      .creation-details {
        grid-template-columns: 1fr;
      }

      .creation-actions {
        flex-direction: column;
      }

      .creation-title {
        font-size: 1.2rem;
      }
    }
  `]
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  editingProduct: Product | null = null;
  productForm: any = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    imageUrl: '',
    active: true
  };

  currentDate: Date = new Date();
  currentYear: number = new Date().getFullYear();

  stats = [
    { 
      icon: this.getCubeIcon(), 
      label: 'Total Créations', 
      count: 0, 
      color: '#FFF3CD', 
      gradient: 'linear-gradient(135deg, #FFF3CD, #FFE8A1)', 
      pattern: '⋯' 
    },
    { 
      icon: this.getCheckIcon(), 
      label: 'Actives', 
      count: 0, 
      color: '#D1ECF1', 
      gradient: 'linear-gradient(135deg, #D1ECF1, #B9E4EA)', 
      pattern: '◯' 
    },
    { 
      icon: this.getStockIcon(), 
      label: 'Stock Total', 
      count: 0, 
      color: '#D4EDDA', 
      gradient: 'linear-gradient(135deg, #D4EDDA, #C1E7C8)', 
      pattern: '◇' 
    },
    { 
      icon: this.getEuroIcon(), 
      label: 'Valeur Totale', 
      count: '0€', 
      color: '#F8D7DA', 
      gradient: 'linear-gradient(135deg, #F8D7DA, #EEC7CC)', 
      pattern: '△' 
    }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  get activeProductsCount(): number {
    return this.products.filter(p => p.active).length;
  }

  get inactiveProductsCount(): number {
    return this.products.filter(p => !p.active).length;
  }

  loadProducts(): void {
    this.productService.getAllProductsAdmin().subscribe({
      next: (products) => {
        this.products = products;
        this.updateStats();
        this.filterProducts();
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });
  }

  updateStats(): void {
    this.stats[0].count = this.products.length;
    this.stats[1].count = this.activeProductsCount;
    
    const totalStock = this.products.reduce((sum, p) => sum + p.stock, 0);
    this.stats[2].count = totalStock;
    
    const totalValue = this.products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    this.stats[3].count = `${totalValue.toFixed(0)}€`;
  }

  filterProducts(): void {
    let filtered = this.products;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
      );
    }

    this.filteredProducts = filtered.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  filterByStatus(status: string): void {
    if (status === 'active') {
      this.filteredProducts = this.products.filter(p => p.active);
    } else if (status === 'inactive') {
      this.filteredProducts = this.products.filter(p => !p.active);
    } else {
      this.filteredProducts = this.products;
    }
  }

  showAddForm(): void {
    this.editingProduct = null;
    this.productForm = {
      name: '',
      description: '',
      price: 0,
      stock: 0,
      category: '',
      imageUrl: '',
      active: true
    };
    this.showForm = !this.showForm;
  }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.productForm = {
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      imageUrl: product.imageUrl,
      active: product.active
    };
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingProduct = null;
  }

  saveProduct(): void {
    const product: Product = {
      id: this.editingProduct?.id || 0,
      name: this.productForm.name,
      description: this.productForm.description,
      price: this.productForm.price,
      stock: this.productForm.stock,
      category: this.productForm.category,
      imageUrl: this.productForm.imageUrl,
      active: this.productForm.active,
      createdAt: this.editingProduct?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, product).subscribe({
        next: () => {
          this.loadProducts();
          this.cancelForm();
        },
        error: (error) => {
          console.error('Error updating product:', error);
          alert('Erreur lors de la modification');
        }
      });
    } else {
      this.productService.createProduct(product).subscribe({
        next: () => {
          this.loadProducts();
          this.cancelForm();
        },
        error: (error) => {
          console.error('Error creating product:', error);
          alert('Erreur lors de l\'ajout');
        }
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette création ? Cette action est irréversible.')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.filterProducts();
  }

  // Icônes SVG
  private getCubeIcon(): string {
    return `<path fill="currentColor" d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L5,8.09V15.91L12,19.85L19,15.91V8.09L12,4.15Z"/>`;
  }

  private getCheckIcon(): string {
    return `<path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>`;
  }

  private getStockIcon(): string {
    return `<path fill="currentColor" d="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"/>`;
  }

  private getEuroIcon(): string {
    return `<path fill="currentColor" d="M7.07,11.07C8.17,11.07 9.12,11.91 9.23,13H5V11H9.23C9.12,12.09 8.17,12.93 7.07,12.93C5.97,12.93 5.07,12.03 5.07,10.93C5.07,9.83 5.97,8.93 7.07,8.93C8.17,8.93 9.12,9.77 9.23,10.93H13.07C13.18,9.77 14.13,8.93 15.23,8.93C16.33,8.93 17.23,9.83 17.23,10.93C17.23,12.03 16.33,12.93 15.23,12.93C14.13,12.93 13.18,12.09 13.07,10.93H9.23C9.12,12.09 8.17,12.93 7.07,12.93C5.97,12.93 5.07,12.03 5.07,10.93C5.07,9.83 5.97,8.93 7.07,8.93M7.07,11.07C7.62,11.07 8.07,11.52 8.07,12.07C8.07,12.62 7.62,13.07 7.07,13.07C6.52,13.07 6.07,12.62 6.07,12.07C6.07,11.52 6.52,11.07 7.07,11.07M15.23,11.07C15.78,11.07 16.23,11.52 16.23,12.07C16.23,12.62 15.78,13.07 15.23,13.07C14.68,13.07 14.23,12.62 14.23,12.07C14.23,11.52 14.68,11.07 15.23,11.07Z"/>`;
  }
}