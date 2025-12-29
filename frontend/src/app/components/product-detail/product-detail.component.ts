import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  quantity: number = 1;
  addingToCart: boolean = false;
  isAuthenticated: boolean = false;
  imageLoaded: boolean = false;
  maxStock: number = 100;
  constructor(
    public route: ActivatedRoute,
    public router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(+id);
    }
    
    this.authService.currentUser$.subscribe((user: any) => {
      this.isAuthenticated = !!user;
    });
  }

  loadProduct(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (product: Product) => {
        this.product = product;
        if (this.quantity > product.stock) {
          this.quantity = product.stock;
        }
      },
      error: (error: any) => {
        console.error('Error loading product:', error);
        this.router.navigate(['/products']);
      }
    });
  }

  increaseQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  validateQuantity(): void {
    if (this.product) {
      if (this.quantity < 1) {
        this.quantity = 1;
      } else if (this.quantity > this.product.stock) {
        this.quantity = this.product.stock;
      }
    }
  }

  addToCart(): void {
    if (!this.product) {
      return;
    }

    // Panier invité
    if (!this.isAuthenticated) {
      this.addToGuestCart();
      return;
    }

    // Panier authentifié
    if (this.quantity < 1 || this.quantity > this.product.stock) {
      alert('Quantité invalide');
      return;
    }

    this.addingToCart = true;
    
    this.cartService.addItem(this.product.id, this.quantity).subscribe({
      next: (cart: any) => {
        alert(`${this.quantity}x "${this.product?.name}" ajouté au panier !`);
        this.addingToCart = false;
      },
      error: (error: any) => {
        console.error('Error adding to cart:', error);
        
        let errorMessage = 'Erreur lors de l\'ajout au panier';
        if (error.status === 401) {
          errorMessage = 'Veuillez vous reconnecter';
          this.authService.logout();
          this.router.navigate(['/login']);
        } else if (error.status === 400) {
          errorMessage = error.error?.message || 'Quantité invalide';
        }
        
        alert(errorMessage);
        this.addingToCart = false;
      }
    });
  }

  private addToGuestCart(): void {
    if (!this.product) return;
    
    const guestCartStr = localStorage.getItem('guestCart');
    const guestCart = guestCartStr ? JSON.parse(guestCartStr) : [];
    
    const existingIndex = guestCart.findIndex((item: any) => item.productId === this.product!.id);
    
    if (existingIndex > -1) {
      guestCart[existingIndex].quantity += this.quantity;
    } else {
      guestCart.push({
        productId: this.product.id,
        productName: this.product.name,
        productPrice: this.product.price,
        productImage: this.product.imageUrl,
        quantity: this.quantity,
        addedAt: new Date().toISOString()
      });
    }
    
    localStorage.setItem('guestCart', JSON.stringify(guestCart));
    alert(`${this.quantity}x "${this.product.name}" ajouté au panier invité !`);
  }

  notifyWhenAvailable(): void {
    if (this.product) {
      alert(`Nous vous préviendrons quand "${this.product.name}" sera à nouveau disponible !`);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}