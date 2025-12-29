# Artisan Shop - Spring Boot Backend

Backend API pour la plateforme e-commerce de produits artisanaux.

## Technologies utilisées

- Spring Boot 3.2.0
- Spring Security avec JWT
- OAuth2 (Google)
- Spring Data JPA
- H2 Database (dev) / PostgreSQL (prod)
- Maven

## Configuration

1. Installer Maven et Java 17+
2. Configurer les credentials Google OAuth2 dans `application.properties`:
   ```
   spring.security.oauth2.client.registration.google.client-id=YOUR_GOOGLE_CLIENT_ID
   spring.security.oauth2.client.registration.google.client-secret=YOUR_GOOGLE_CLIENT_SECRET
   ```

3. Lancer l'application:
   ```bash
   mvn spring-boot:run
   ```

## API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Utilisateur actuel
- `GET /api/auth/oauth2/success` - Callback OAuth2

### Produits (Public)
- `GET /api/products/public` - Liste des produits actifs
- `GET /api/products/public/{id}` - Détails d'un produit
- `GET /api/products/public/category/{category}` - Produits par catégorie
- `GET /api/products/public/search?keyword=xxx` - Recherche
- `GET /api/products/public/categories` - Liste des catégories

### Panier (Authentifié)
- `GET /api/cart` - Récupérer le panier
- `POST /api/cart/add` - Ajouter un produit
- `PUT /api/cart/items/{id}` - Modifier la quantité
- `DELETE /api/cart/items/{id}` - Retirer un produit
- `DELETE /api/cart/clear` - Vider le panier

### Commandes (Authentifié)
- `POST /api/orders` - Créer une commande depuis le panier
- `GET /api/orders/my-orders` - Mes commandes

### Admin
- `GET /api/admin/products` - Liste tous les produits
- `POST /api/admin/products` - Créer un produit
- `PUT /api/admin/products/{id}` - Modifier un produit
- `DELETE /api/admin/products/{id}` - Supprimer un produit
- `GET /api/admin/orders` - Toutes les commandes
- `PUT /api/admin/orders/{id}/status` - Modifier le statut

## Base de données

H2 Console disponible à: http://localhost:8080/h2-console

