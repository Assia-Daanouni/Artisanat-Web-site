import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, Cart, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-cart',
  template: `
    <div>
      <h1>Mon Panier</h1>
      
      <div *ngIf="cart && cart.items.length > 0; else emptyCart">
        <div class="card" *ngFor="let item of cart.items" style="margin-bottom: 15px;">
          <div style="display: grid; grid-template-columns: 150px 1fr auto; gap: 20px; align-items: center;">
            <img [src]="item.product.imageUrl || 'https://via.placeholder.com/150'" 
                 [alt]="item.product.name" 
                 style="width: 100%; border-radius: 5px;">
            
            <div>
              <h3>{{ item.product.name }}</h3>
              <p style="font-size: 1.2rem; color: #007bff; font-weight: bold;">
                {{ item.product.price | number:'1.2-2' }} €
              </p>
            </div>
            
            <div style="text-align: right;">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <button class="btn btn-secondary" (click)="updateQuantity(item.id, item.quantity - 1)">-</button>
                <span style="min-width: 30px; text-align: center;">{{ item.quantity }}</span>
                <button class="btn btn-secondary" (click)="updateQuantity(item.id, item.quantity + 1)">+</button>
              </div>
              <p style="font-weight: bold; margin-bottom: 10px;">
                Sous-total: {{ (item.product.price * item.quantity) | number:'1.2-2' }} €
              </p>
              <button class="btn btn-danger" (click)="removeItem(item.id)">Supprimer</button>
            </div>
          </div>
        </div>
        
        <div class="card" style="background-color: #f8f9fa;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <h2>Total: {{ cart.total | number:'1.2-2' }} €</h2>
            <div style="display: flex; gap: 10px;">
              <button class="btn btn-secondary" (click)="clearCart()">Vider le panier</button>
              <button class="btn btn-success" (click)="checkout()" [disabled]="checkingOut">
                {{ checkingOut ? 'Traitement...' : 'Passer la commande' }}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <ng-template #emptyCart>
        <div class="alert alert-error">
          <p>Votre panier est vide.</p>
          <button class="btn btn-primary" (click)="router.navigate(['/products'])">Voir les produits</button>
        </div>
      </ng-template>
    </div>
  `,
  styles: []
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  checkingOut: boolean = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cart = cart;
      },
      error: (error) => {
        console.error('Error loading cart:', error);
      }
    });
  }

  updateQuantity(cartItemId: number, newQuantity: number): void {
    if (newQuantity < 1) {
      return;
    }
    
    this.cartService.updateItem(cartItemId, newQuantity).subscribe({
      next: (cart) => {
        this.cart = cart;
      },
      error: (error) => {
        console.error('Error updating cart:', error);
        alert('Erreur lors de la mise à jour');
      }
    });
  }

  removeItem(cartItemId: number): void {
    this.cartService.removeItem(cartItemId).subscribe({
      next: () => {
        this.loadCart();
      },
      error: (error) => {
        console.error('Error removing item:', error);
        alert('Erreur lors de la suppression');
      }
    });
  }

  clearCart(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.cartService.clearCart().subscribe({
        next: () => {
          this.loadCart();
        },
        error: (error) => {
          console.error('Error clearing cart:', error);
        }
      });
    }
  }

  checkout(): void {
    this.checkingOut = true;
    this.orderService.createOrder().subscribe({
      next: (order) => {
        alert('Commande passée avec succès! Numéro de commande: ' + order.id);
        this.loadCart();
        this.checkingOut = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error creating order:', error);
        alert('Erreur lors de la commande');
        this.checkingOut = false;
      }
    });
  }
}

