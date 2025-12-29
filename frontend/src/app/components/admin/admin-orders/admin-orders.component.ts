import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from '../../../services/order.service';

@Component({
  selector: 'app-admin-orders',
  template: `
    <div class="admin-orders-container">
      <!-- En-tête avec effet tissé -->
      <div class="woven-header">
        <div class="header-content">
          <h1 class="main-title">
            <span class="title-decor">━━</span>
            Atelier des Commandes
            <span class="title-decor">━━</span>
          </h1>
          <p class="subtitle">La trame précieuse de vos créations</p>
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
              <path fill="currentColor" d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z"/>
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

      <!-- Zone de filtres élégante -->
      <div class="filter-panel">
        <div class="filter-ribbon">
          <div class="ribbon-decor">
            <svg viewBox="0 0 24 24">
              <path fill="currentColor" d="M19.83,7.5L17.56,5.23C17.63,4.81 17.74,4.42 17.88,4.08C18.12,3.5 18.95,2.66 19.45,2.18C19.95,1.69 21.08,1.67 21.35,2.34C21.61,3 20.86,3.69 20.32,4.14C20,4.45 19.89,4.92 19.83,5.45C19.83,6.18 19.83,6.74 19.83,7.5M20.5,16C21.33,16 22,16.67 22,17.5C22,18.33 21.33,19 20.5,19C19.67,19 19,18.33 19,17.5C19,16.67 19.67,16 20.5,16M9.27,22C8.82,22 8.41,21.83 8.13,21.56L2.44,15.87C2.17,15.59 2,15.18 2,14.73V11H8.69L11.06,8.62L10.67,8.21C10.29,7.82 10,7.29 10,6.71C10,5.23 11.22,4 12.71,4C13.29,4 13.82,4.29 14.21,4.67L16,6.5L21,3L17.5,8L19.33,9.79C19.71,10.18 20,10.71 20,11.29C20,12.77 18.78,14 17.29,14C16.71,14 16.18,13.71 15.79,13.33L15.4,12.92L13,15.31V22H9.27Z"/>
            </svg>
          </div>
          <h3>Filtrer les Commandes</h3>
          <div class="ribbon-decor">
            <svg viewBox="0 0 24 24">
              <path fill="currentColor" d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z"/>
            </svg>
          </div>
        </div>
        
        <div class="filter-grid">
          <div class="filter-card" *ngFor="let filter of statusFilters" 
               [class.active]="activeFilter === filter.value"
               (click)="setFilter(filter.value)">
            <div class="filter-icon" [innerHTML]="filter.icon"></div>
            <div class="filter-info">
              <div class="filter-name">{{ filter.name }}</div>
              <div class="filter-count">{{ getFilterCount(filter.value) }}</div>
            </div>
            <div class="filter-dot"></div>
          </div>
        </div>

        <div class="search-artisan">
          <div class="search-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"/>
            </svg>
            <input type="text" 
                   [(ngModel)]="searchTerm" 
                   (input)="filterOrders()"
                   placeholder="Chercher une commande par ID, client..."
                   class="search-input">
          </div>
        </div>
      </div>

      <!-- Liste des commandes avec design de carte élaboré -->
      <div class="orders-gallery">
        <div class="gallery-header">
          <h3>
            <svg class="gallery-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
            </svg>
            Parchemin des Commandes
            <span class="gallery-count">{{ filteredOrders.length }}</span>
          </h3>
          <div class="gallery-controls">
            <button class="btn-sort" (click)="toggleSort()">
              <svg class="sort-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M3,13H15V11H3M3,6V8H21V6M3,18H9V16H3V18Z"/>
              </svg>
              {{ sortDesc ? 'Plus récent' : 'Plus ancien' }}
            </button>
          </div>
        </div>

        @if (filteredOrders.length > 0) {
          <div class="scroll-container">
            <div class="orders-timeline">
              @for (order of filteredOrders; track order.id) {
                <div class="timeline-order" 
                     [class.expanded]="expandedOrder === order.id"
                     (click)="toggleDetails(order.id)">
                  
                  <!-- Timeline marker -->
                  <div class="timeline-marker" [class]="'marker-' + order.status.toLowerCase()">
                    <div class="marker-outer">
                      <div class="marker-inner">
                        <svg [innerHTML]="getStatusIcon(order.status)"></svg>
                      </div>
                    </div>
                    <div class="timeline-line"></div>
                  </div>

                  <!-- Order card -->
                  <div class="order-scroll-card">
                    <div class="card-texture"></div>
                    
                    <div class="card-header">
                      <div class="order-id-art">
                        <span class="id-prefix">#</span>
                        <span class="id-number">{{ order.id }}</span>
                        <div class="id-ornament">❖</div>
                      </div>
                      
                      <div class="order-date-art">
                        <svg class="date-icon" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                        </svg>
                        <div class="date-text">
                          {{ order.createdAt | date:'dd' }}
                          <span class="date-month">{{ order.createdAt | date:'MMM' }}</span>
                        </div>
                      </div>
                    </div>

                    <div class="order-body">
                      <div class="price-tag">
                        <div class="price-currency">€</div>
                        <div class="price-amount">{{ order.total | number:'1.0-0' }}</div>
                        <div class="price-decimal">,{{ getDecimal(order.total) }}</div>
                      </div>

                      <div class="items-preview">
                        <div class="items-count">
                          <span class="count-number">{{ order.items.length }}</span>
                          <span class="count-label">article{{ order.items.length > 1 ? 's' : '' }}</span>
                        </div>
                        <div class="items-icons">
                          @for (item of order.items.slice(0, 3); track item.product?.id) {
                            <div class="item-icon">
                              <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M10,0V4H8L12,8L16,4H14V0M1,2V4H3L6.6,11.59L5.25,14.04C5.09,14.32 5,14.65 5,15A2,2 0 0,0 7,17H19V15H7.42C7.29,15 7.17,14.89 7.17,14.75L7.2,14.63L8.1,13H15.55C16.3,13 16.96,12.59 17.3,11.97L21.16,4.96L19.42,4H19.41L18.31,6L15.55,11H8.53L8.4,10.73L6.16,6L5.21,4L4.27,2M7,18A2,2 0 0,0 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20A2,2 0 0,0 7,18M17,18A2,2 0 0,0 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20A2,2 0 0,0 17,18Z"/>
                              </svg>
                            </div>
                          }
                          @if (order.items.length > 3) {
                            <div class="item-more">+{{ order.items.length - 3 }}</div>
                          }
                        </div>
                      </div>

                      <div class="status-art">
                        <div class="status-label">{{ getStatusText(order.status) }}</div>
                        <div class="status-dot" [class]="'dot-' + order.status.toLowerCase()"></div>
                      </div>
                    </div>

                    <!-- Expanded details -->
                    @if (expandedOrder === order.id) {
                      <div class="order-expand">
                        <div class="expand-arrow">
                          <svg viewBox="0 0 24 24">
                            <path fill="currentColor" d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/>
                          </svg>
                        </div>
                        
                        <div class="expand-grid">
                          <div class="expand-section">
                            <h4>
                              <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M5,6H23V18H5V6M14,9A3,3 0 0,1 17,12A3,3 0 0,1 14,15A3,3 0 0,1 11,12A3,3 0 0,1 14,9M9,8A2,2 0 0,1 7,10V14A2,2 0 0,1 9,16H19A2,2 0 0,1 21,14V10A2,2 0 0,1 19,8H9M1,10H3V20H19V22H1V10Z"/>
                              </svg>
                              Articles détaillés
                            </h4>
                            <div class="items-detail">
                              @for (item of order.items; track item.product?.id; let i = $index) {
                                <div class="detail-item">
                                  <div class="item-number">{{ i + 1 }}</div>
                                  <div class="item-name">{{ getItemName(item) }}</div>
                                  <div class="item-quantity">×{{ item.quantity }}</div>
                                  <div class="item-price">{{ item.price | number:'1.2-2' }}€</div>
                                </div>
                              }
                            </div>
                          </div>

                          <div class="expand-section">
                            <h4>
                              <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
                              </svg>
                              Actions
                            </h4>
                            <div class="action-buttons">
                              <button class="btn-action btn-status" 
                                      [class]="'status-' + order.status.toLowerCase()"
                                      (click)="$event.stopPropagation(); changeStatus(order)">
                                Changer le statut
                              </button>
                              <button class="btn-action btn-print" 
                                      (click)="$event.stopPropagation(); printOrder(order)">
                                <svg viewBox="0 0 24 24">
                                  <path fill="currentColor" d="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,12A1,1 0 0,1 18,13A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z"/>
                                </svg>
                                Imprimer
                              </button>
                              <button class="btn-action btn-note" 
                                      (click)="$event.stopPropagation(); addNote(order)">
                                <svg viewBox="0 0 24 24">
                                  <path fill="currentColor" d="M14,10V4.5L19.5,10M5,3C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V9L15,3H5Z"/>
                                </svg>
                                Note
                              </button>
                            </div>

                            <div class="status-selector">
                              <select [(ngModel)]="order.status" 
                                      (change)="updateStatus(order.id, order.status)"
                                      class="status-select-art"
                                      (click)="$event.stopPropagation()">
                                <option value="PENDING">En attente</option>
                                <option value="CONFIRMED">Confirmée</option>
                                <option value="SHIPPED">Expédiée</option>
                                <option value="DELIVERED">Livrée</option>
                                <option value="CANCELLED">Annulée</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div class="expand-footer">
                          <div class="total-art">
                            <span class="total-label">Total artistique</span>
                            <span class="total-amount">{{ order.total | number:'1.2-2' }} €</span>
                          </div>
                          <div class="footer-ornament">❧</div>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }
            </div>
          </div>
        } @else {
          <div class="empty-art">
            <div class="empty-canvas">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,18C12,19.11 12.9,20 14,20C15.1,20 16,19.11 16,18C16,16.9 15.1,16 14,16C12.9,16 12,16.9 12,18M6,18C6,19.11 6.9,20 8,20C9.1,20 10,19.11 10,18C10,16.9 9.1,16 8,16C6.9,16 6,16.9 6,18M22,15V17H18V15H22M16,14.88C16.04,13.84 15.94,12.76 15.71,11.65C15.38,10.82 14.35,10.5 13.61,11.06L13.43,11.19C12.45,11.82 11.28,12 10.15,11.63C9.13,11.3 8.17,10.64 7.46,9.71L7.47,9.71C6.56,8.57 5.34,7.9 4,7.9V9.9C4.82,9.9 5.6,10.33 6.13,11.03C6.61,11.65 7.28,12.11 8,12.36C9.15,12.76 10.42,12.73 11.57,12.29C12.16,12.07 12.77,11.72 13.28,11.27C13.72,11.67 13.95,12.25 13.95,12.85V15.88C14.56,15.62 15.3,15.86 15.69,16.43L16,16.81V14.88M5.68,19H3V17H5.68C6,17.35 6.21,17.79 6.3,18.27C6.4,18.75 6.35,19.25 6.14,19.7L5.64,20.71L7.04,21.21L7.54,20.2C7.85,19.57 8,18.88 7.96,18.19C7.92,17.5 7.68,16.84 7.27,16.27C6.94,15.81 6.5,15.44 6,15.2V13.11C7.09,13.38 8.11,13.88 9,14.59C9.85,15.3 10.58,16.19 11.14,17.19C11.61,18.13 11.89,19.17 11.95,20.24C12,21.29 11.82,22.35 11.43,23.33L10.27,22.87C10.58,22.09 10.72,21.25 10.68,20.41C10.64,19.6 10.43,18.81 10.07,18.09C10.11,18.08 10.16,18.07 10.2,18.05L10.2,18.05C8.41,17.09 6.82,15.65 5.66,13.9C5.25,13.28 4.8,12.69 4.32,12.13L3.11,13.47C3.37,13.79 3.62,14.11 3.87,14.45C5.14,16.33 6.88,17.88 8.91,18.95C9.28,19.16 9.63,19.39 9.96,19.64C9.31,20.35 8.5,20.89 7.61,21.19L6.77,21.47L7.31,23.1L8.15,22.82C9.3,22.43 10.32,21.75 11.13,20.86C12.64,21.66 14.34,22.05 16.06,22C17.14,21.96 18.21,21.74 19.23,21.36L18.36,19.8C17.56,20.09 16.72,20.21 15.88,20.17C14.5,20.11 13.14,19.67 11.96,18.95C13,18.8 14,18.42 14.89,17.83C15.83,17.21 16.62,16.37 17.19,15.39C17.4,15.03 17.57,14.65 17.69,14.24L19.44,14.94C19.28,15.55 19.03,16.12 18.71,16.65C17.99,17.85 17,18.86 15.81,19.61L15.81,19.61C15.91,19.86 15.97,20.13 15.97,20.41C15.97,21.23 15.5,21.97 14.74,22.33L13.84,22.73L14.5,24.28L15.4,23.88C16.78,23.27 17.77,22 17.92,20.53C19.1,20.68 20.28,20.62 21.42,20.35L21.2,18.68C20.35,18.89 19.47,18.97 18.59,18.91C20.39,18.27 21.94,17.09 22.97,15.58L21.51,14.56C20.75,15.64 19.66,16.5 18.41,17C18.46,16.68 18.5,16.35 18.5,16C18.5,15.41 18.4,14.84 18.21,14.3L19.76,13.61C20.17,14.77 20.33,16 20.21,17.21C21.75,15.9 22.82,14.13 23.24,12.15L21.58,11.76C21.26,13.21 20.42,14.49 19.23,15.37C18.86,14.94 18.45,14.55 18,14.21C16.86,13.32 15.46,12.89 14.05,13C13.08,13.07 12.14,13.36 11.31,13.85C10.5,13.13 9.55,12.62 8.53,12.35C8.35,12.3 8.18,12.24 8,12.2V10C9.67,10 11.28,10.48 12.67,11.38C13.18,10.95 13.82,10.69 14.47,10.71C15.24,10.75 15.95,11.11 16.44,11.71C16.78,11.35 17.13,11 17.5,10.68C17.87,10.35 18.26,10.04 18.65,9.74L17.23,8.32C15.53,9.58 13.46,10.26 11.34,10.26C10.01,10.26 8.69,10.03 7.44,9.57C6.68,9.29 5.93,8.94 5.24,8.5L4,9.77C4.82,10.33 5.68,10.83 6.58,11.26C6.5,11.41 6.42,11.56 6.35,11.72C4.86,12.16 3.52,12.97 2.5,14.07L1.4,12.97L0,14.37L1.18,15.55C1.08,15.65 1,15.75 0.9,15.85C0.34,16.42 0,17.17 0,18C0,19.66 1.34,21 3,21H4V19.27L5.68,19Z"/>
                </svg>
              </div>
              <div class="empty-title">Toile vierge</div>
              <div class="empty-text">Aucune commande ne correspond aux filtres</div>
              <button class="btn-reset" (click)="resetFilters()">
                Réinitialiser les filtres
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
          Atelier des Commandes • Gestion artistique • {{ currentYear }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500&display=swap');

    .admin-orders-container {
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

    /* Panel de filtres */
    .filter-panel {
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

    .filter-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .filter-card {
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
    }

    .filter-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(159, 85, 64, 0.1);
    }

    .filter-card.active {
      border-color: #9F5540;
      background: rgba(159, 85, 64, 0.05);
    }

    .filter-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #F8F4F0;
      flex-shrink: 0;
    }

    .filter-icon svg {
      width: 24px;
      height: 24px;
      color: #9F5540;
    }

    .filter-info {
      flex: 1;
    }

    .filter-name {
      color: #80586D;
      font-weight: 500;
      margin-bottom: 5px;
    }

    .filter-count {
      color: #9E8277;
      font-size: 0.9rem;
    }

    .filter-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #C49D83;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .filter-card.active .filter-dot {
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

    /* Galerie des commandes */
    .orders-gallery {
      max-width: 1200px;
      margin: 0 auto 60px;
    }

    .gallery-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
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

    .gallery-controls {
      display: flex;
      gap: 15px;
    }

    .btn-sort {
      display: flex;
      align-items: center;
      gap: 8px;
      background: white;
      border: 2px solid #C49D83;
      color: #80586D;
      padding: 10px 20px;
      border-radius: 25px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-sort:hover {
      background: #C49D83;
      color: white;
    }

    .sort-icon {
      width: 18px;
      height: 18px;
      color: currentColor;
    }

    /* Timeline des commandes */
    .scroll-container {
      max-height: 600px;
      overflow-y: auto;
      padding: 10px;
      margin: -10px;
    }

    .scroll-container::-webkit-scrollbar {
      width: 8px;
    }

    .scroll-container::-webkit-scrollbar-track {
      background: #F8F4F0;
      border-radius: 4px;
    }

    .scroll-container::-webkit-scrollbar-thumb {
      background: #C49D83;
      border-radius: 4px;
    }

    .orders-timeline {
      position: relative;
      padding-left: 60px;
    }

    .timeline-order {
      position: relative;
      margin-bottom: 25px;
      cursor: pointer;
    }

    .timeline-marker {
      position: absolute;
      left: -60px;
      top: 0;
      width: 60px;
      display: flex;
      flex-direction: column;
      align-items: center;
      z-index: 10;
    }

    .marker-outer {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(159, 85, 64, 0.2);
      position: relative;
      z-index: 2;
    }

    .marker-outer::before {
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

    .marker-inner {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
    }

    .marker-inner svg {
      width: 18px;
      height: 18px;
    }

    .marker-pending .marker-inner { background: #FFF3CD; }
    .marker-confirmed .marker-inner { background: #D1ECF1; }
    .marker-shipped .marker-inner { background: #D4EDDA; }
    .marker-delivered .marker-inner { background: #D1E7DD; }
    .marker-cancelled .marker-inner { background: #F8D7DA; }

    .timeline-line {
      width: 2px;
      flex: 1;
      background: linear-gradient(to bottom, #C49D83, transparent);
      margin-top: 5px;
    }

    .timeline-order:last-child .timeline-line {
      background: transparent;
    }

    /* Cartes de commande */
    .order-scroll-card {
      background: white;
      border-radius: 16px;
      padding: 25px;
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(196, 157, 131, 0.2);
      transition: all 0.4s ease;
      box-shadow: 0 5px 20px rgba(159, 85, 64, 0.1);
    }

    .timeline-order.expanded .order-scroll-card {
      box-shadow: 0 15px 40px rgba(159, 85, 64, 0.2);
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

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 1px dashed #C49D83;
    }

    .order-id-art {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .id-prefix {
      font-size: 1.5rem;
      color: #9F5540;
      font-weight: 700;
    }

    .id-number {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.2rem;
      color: #80586D;
      font-weight: 600;
    }

    .id-ornament {
      color: #C49D83;
      font-size: 1.2rem;
      margin-left: 5px;
    }

    .order-date-art {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #F8F4F0;
      padding: 8px 15px;
      border-radius: 20px;
    }

    .date-icon {
      width: 20px;
      height: 20px;
      color: #9F5540;
    }

    .date-text {
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1;
    }

    .date-month {
      font-size: 0.8rem;
      color: #9E8277;
      text-transform: uppercase;
      margin-top: 2px;
    }

    .order-body {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
      align-items: center;
    }

    .price-tag {
      display: flex;
      align-items: baseline;
      justify-content: center;
      background: linear-gradient(135deg, #F8F4F0, #FAF3EB);
      padding: 15px;
      border-radius: 12px;
      border: 2px solid #C49D83;
    }

    .price-currency {
      font-size: 1.2rem;
      color: #9F5540;
      font-weight: 600;
    }

    .price-amount {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.5rem;
      color: #80586D;
      font-weight: 700;
      margin: 0 5px;
    }

    .price-decimal {
      font-size: 1.2rem;
      color: #9E8277;
    }

    .items-preview {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .items-count {
      text-align: center;
    }

    .count-number {
      font-size: 1.8rem;
      font-weight: 700;
      color: #80586D;
      display: block;
    }

    .count-label {
      font-size: 0.9rem;
      color: #9E8277;
    }

    .items-icons {
      display: flex;
      gap: 8px;
    }

    .item-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #F0E6DC;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .item-icon svg {
      width: 16px;
      height: 16px;
      color: #9F5540;
    }

    .item-more {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #C49D83;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .status-art {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .status-label {
      color: #5a5a5a;
      font-weight: 500;
      font-size: 0.95rem;
    }

    .status-dot {
      width: 16px;
      height: 16px;
      border-radius: 50%;
    }

    .dot-pending { background: #FFC107; }
    .dot-confirmed { background: #17A2B8; }
    .dot-shipped { background: #28A745; }
    .dot-delivered { background: #20C997; }
    .dot-cancelled { background: #DC3545; }

    /* Détails étendus */
    .order-expand {
      margin-top: 25px;
      padding-top: 25px;
      border-top: 1px dashed #C49D83;
      animation: slideDown 0.4s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        max-height: 0;
      }
      to {
        opacity: 1;
        max-height: 500px;
      }
    }

    .expand-arrow {
      text-align: center;
      color: #C49D83;
      margin-bottom: 20px;
      animation: bounce 2s infinite;
    }

    .expand-arrow svg {
      width: 24px;
      height: 24px;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    .expand-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
    }

    .expand-section h4 {
      font-family: 'Cormorant Garamond', serif;
      color: #80586D;
      margin-bottom: 20px;
      font-size: 1.3rem;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .expand-section h4 svg {
      width: 20px;
      height: 20px;
      color: #9F5540;
    }

    .items-detail {
      max-height: 200px;
      overflow-y: auto;
      padding-right: 10px;
    }

    .detail-item {
      display: grid;
      grid-template-columns: 30px 1fr auto auto;
      gap: 15px;
      align-items: center;
      padding: 12px 15px;
      border-bottom: 1px solid #F0E6DC;
    }

    .detail-item:last-child {
      border-bottom: none;
    }

    .item-number {
      width: 25px;
      height: 25px;
      border-radius: 50%;
      background: #9F5540;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .item-name {
      color: #5a5a5a;
    }

    .item-quantity {
      color: #9E8277;
      font-weight: 500;
    }

    .item-price {
      color: #80586D;
      font-weight: 600;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 20px;
    }

    .btn-action {
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .btn-action svg {
      width: 18px;
      height: 18px;
    }

    .btn-status {
      background: #F8F4F0;
      color: #80586D;
    }

    .btn-status:hover {
      background: #C49D83;
      color: white;
    }

    .btn-print {
      background: #80586D;
      color: white;
    }

    .btn-print:hover {
      background: #6f4c5e;
    }

    .btn-note {
      background: #9F5540;
      color: white;
    }

    .btn-note:hover {
      background: #8c4a38;
    }

    .status-select-art {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #C49D83;
      border-radius: 10px;
      background: white;
      color: #5a5a5a;
      font-size: 0.95rem;
      cursor: pointer;
    }

    .status-select-art:focus {
      outline: none;
      border-color: #9F5540;
    }

    .expand-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #F0E6DC;
    }

    .total-art {
      display: flex;
      align-items: baseline;
      gap: 15px;
    }

    .total-label {
      color: #9E8277;
      font-size: 1.1rem;
    }

    .total-amount {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2rem;
      color: #9F5540;
      font-weight: 700;
    }

    .footer-ornament {
      color: #C49D83;
      font-size: 1.5rem;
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

      .filter-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .order-body {
        grid-template-columns: 1fr;
        gap: 15px;
      }

      .expand-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .orders-timeline {
        padding-left: 50px;
      }

      .timeline-marker {
        left: -50px;
        width: 50px;
      }

      .gallery-header {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }
    }

    @media (max-width: 480px) {
      .organic-stats {
        grid-template-columns: 1fr;
      }

      .filter-grid {
        grid-template-columns: 1fr;
      }

      .card-header {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }

      .order-id-art {
        order: 2;
      }

      .order-date-art {
        order: 1;
        align-self: flex-start;
      }

      .timeline-order {
        margin-bottom: 35px;
      }
    }
  `]
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  searchTerm: string = '';
  expandedOrder: number | null = null;
  activeFilter: string = 'ALL';
  sortDesc: boolean = true;
  currentDate: Date = new Date();
  currentYear: number = new Date().getFullYear();

  stats = [
    { 
      icon: this.getClockIcon(), 
      label: 'En attente', 
      count: 0, 
      color: '#FFF3CD', 
      gradient: 'linear-gradient(135deg, #FFF3CD, #FFE8A1)', 
      pattern: '⋯' 
    },
    { 
      icon: this.getCheckIcon(), 
      label: 'Confirmées', 
      count: 0, 
      color: '#D1ECF1', 
      gradient: 'linear-gradient(135deg, #D1ECF1, #B9E4EA)', 
      pattern: '◯' 
    },
    { 
      icon: this.getTruckIcon(), 
      label: 'Expédiées', 
      count: 0, 
      color: '#D4EDDA', 
      gradient: 'linear-gradient(135deg, #D4EDDA, #C1E7C8)', 
      pattern: '◇' 
    },
    { 
      icon: this.getPackageIcon(), 
      label: 'Livrées', 
      count: 0, 
      color: '#D1E7DD', 
      gradient: 'linear-gradient(135deg, #D1E7DD, #BAD7CC)', 
      pattern: '△' 
    },
    { 
      icon: this.getEuroIcon(), 
      label: 'Chiffre d\'affaires', 
      count: '0€', 
      color: '#F8D7DA', 
      gradient: 'linear-gradient(135deg, #F8D7DA, #EEC7CC)', 
      pattern: '◈' 
    }
  ];

  statusFilters = [
    { value: 'ALL', name: 'Toutes', icon: this.getClipboardIcon(), count: 0 },
    { value: 'PENDING', name: 'En attente', icon: this.getClockIcon(), count: 0 },
    { value: 'CONFIRMED', name: 'Confirmées', icon: this.getCheckIcon(), count: 0 },
    { value: 'SHIPPED', name: 'Expédiées', icon: this.getTruckIcon(), count: 0 },
    { value: 'DELIVERED', name: 'Livrées', icon: this.getPackageIcon(), count: 0 },
    { value: 'CANCELLED', name: 'Annulées', icon: this.getCancelIcon(), count: 0 }
  ];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAllOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.updateStats();
        this.filterOrders();
      },
      error: (error) => {
        console.error('Error loading orders:', error);
      }
    });
  }

  updateStats(): void {
    this.stats[0].count = this.getOrdersByStatus('PENDING').length;
    this.stats[1].count = this.getOrdersByStatus('CONFIRMED').length;
    this.stats[2].count = this.getOrdersByStatus('SHIPPED').length;
    this.stats[3].count = this.getOrdersByStatus('DELIVERED').length;
    
    const totalRevenue = this.orders
      .filter(order => order.status === 'DELIVERED')
      .reduce((sum, order) => sum + order.total, 0);
    this.stats[4].count = `${totalRevenue.toFixed(0)}€`;

    this.statusFilters.forEach(filter => {
      filter.count = this.getFilterCount(filter.value);
    });
  }

  getOrdersByStatus(status: string): Order[] {
    return this.orders.filter(order => order.status === status);
  }

  getFilterCount(status: string): number {
    if (status === 'ALL') return this.orders.length;
    return this.getOrdersByStatus(status).length;
  }

  filterOrders(): void {
    let filtered = this.orders;

    // Filtrer par statut
    if (this.activeFilter !== 'ALL') {
      filtered = filtered.filter(order => order.status === this.activeFilter);
    }

    // Filtrer par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(order =>
        order.id.toString().includes(term) ||
        order.total.toString().includes(term)
      );
    }

    // Trier
    filtered = filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return this.sortDesc ? dateB - dateA : dateA - dateB;
    });

    this.filteredOrders = filtered;
  }

  setFilter(status: string): void {
    this.activeFilter = status;
    this.filterOrders();
  }

  toggleSort(): void {
    this.sortDesc = !this.sortDesc;
    this.filterOrders();
  }

  toggleDetails(orderId: number): void {
    this.expandedOrder = this.expandedOrder === orderId ? null : orderId;
  }

  updateStatus(orderId: number, status: string): void {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error updating order status:', error);
      }
    });
  }

  getStatusText(status: string): string {
    const statusMap: {[key: string]: string} = {
      'PENDING': 'En attente',
      'CONFIRMED': 'Confirmée',
      'SHIPPED': 'Expédiée',
      'DELIVERED': 'Livrée',
      'CANCELLED': 'Annulée'
    };
    return statusMap[status] || status;
  }

  getStatusIcon(status: string): string {
    const iconMap: {[key: string]: string} = {
      'PENDING': this.getClockIcon(),
      'CONFIRMED': this.getCheckIcon(),
      'SHIPPED': this.getTruckIcon(),
      'DELIVERED': this.getPackageIcon(),
      'CANCELLED': this.getCancelIcon()
    };
    return iconMap[status] || this.getClipboardIcon();
  }

  getItemName(item: any): string {
    return item.product?.name || item.name || 'Produit';
  }

  getDecimal(total: number): string {
    const decimal = total % 1;
    return decimal.toFixed(2).substring(2).padEnd(2, '0');
  }

  changeStatus(order: Order): void {
    // Logique pour changer le statut
    console.log('Changer statut pour la commande', order.id);
  }

  printOrder(order: Order): void {
    window.print();
  }

  addNote(order: Order): void {
    const note = prompt('Ajouter une note pour la commande #' + order.id);
    if (note) {
      console.log('Note ajoutée:', note);
    }
  }

  resetFilters(): void {
    this.activeFilter = 'ALL';
    this.searchTerm = '';
    this.filterOrders();
  }

  // Icônes SVG
  private getClockIcon(): string {
    return `<path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z"/>`;
  }

  private getCheckIcon(): string {
    return `<path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>`;
  }

  private getTruckIcon(): string {
    return `<path fill="currentColor" d="M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.5,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z"/>`;
  }

  private getPackageIcon(): string {
    return `<path fill="currentColor" d="M5.12,5L5.93,4H17.93L18.87,5M12,17.5L6.5,12H10V10H14V12H17.5L12,17.5M20.54,5.23L19.15,3.55C18.88,3.21 18.47,3 18,3H6C5.53,3 5.12,3.21 4.84,3.55L3.46,5.23C3.17,5.57 3,6 3,6.5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V6.5C21,6 20.83,5.57 20.54,5.23Z"/>`;
  }

  private getEuroIcon(): string {
    return `<path fill="currentColor" d="M15.07,8.93V4.93A4.06,4.06 0 0,0 11,1A4.06,4.06 0 0,0 7,4.93V8.93A2.06,2.06 0 0,0 5,11V18A2.06,2.06 0 0,0 7,20.07H17A2.06,2.06 0 0,0 19,18V11A2.06,2.06 0 0,0 17,8.93H15.07M9,4.93C9,3.86 9.86,3 11,3C12.14,3 13,3.86 13,4.93V8.93H9V4.93M17,18H7V11H17V18Z"/>`;
  }

  private getClipboardIcon(): string {
    return `<path fill="currentColor" d="M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7Z"/>`;
  }

  private getCancelIcon(): string {
    return `<path fill="currentColor" d="M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z"/>`;
  }
}