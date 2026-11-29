# Artisan Shop

Artisan Shop is a full-stack e-commerce application for browsing and purchasing handcrafted products. It includes user authentication, Google OAuth2 login, product catalog and search, shopping cart, order management, and a role-based administration area.

## Features

- Public product catalog, category filters, search, and product details
- JWT-based registration and login
- Google OAuth2 authentication
- Shopping cart management
- Order creation and customer order history
- Protected admin pages for products and orders
- Responsive Angular interface

## Tech Stack

### Frontend

- Angular 17
- TypeScript 5.2
- RxJS 7.8
- Angular Router and Reactive/Template Forms

### Backend

- Java 17
- Spring Boot 3.2
- Spring Security, JWT, and OAuth2
- Spring Data JPA
- Maven
- MySQL (configured), with PostgreSQL and H2 dependencies available

## Project Structure

```text
.
├── frontend/                 # Angular application
│   ├── src/app/components/  # Pages and reusable UI components
│   ├── src/app/services/    # HTTP and business API services
│   └── src/app/guards/      # Route protection
└── backend/                  # Spring Boot REST API
    └── src/main/java/com/ecommerce/artisanshop/
        ├── controller/
        ├── dto/
        ├── model/
        ├── repository/
        ├── security/
        └── service/
```

## Prerequisites

- Java 17 or newer
- Maven 3.8 or newer
- Node.js 18 or newer
- npm 9 or newer
- Angular CLI 17
- MySQL 8

Install the Angular CLI globally if it is not already available:

```bash
npm install -g @angular/cli@17
```

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE artisanshop_db;
```

Copy the safe example configuration to create your local configuration:

```bash
cp backend/src/main/resources/application-example.properties backend/src/main/resources/application.properties
```

On Windows PowerShell, use:

```powershell
Copy-Item backend/src/main/resources/application-example.properties backend/src/main/resources/application.properties
```

Update the MySQL username and password in your local `application.properties`. Hibernate will create or update tables automatically because `spring.jpa.hibernate.ddl-auto=update` is enabled.

## Configuration

Before running the backend, replace the JWT and Google OAuth2 placeholders in your local `backend/src/main/resources/application.properties` with your own values. This local file is ignored by Git; do not commit credentials.

```properties
jwt.secret=<generate-a-long-random-secret>
jwt.expiration=86400000

spring.security.oauth2.client.registration.google.client-id=<your-google-client-id>
spring.security.oauth2.client.registration.google.client-secret=<your-google-client-secret>
spring.security.oauth2.client.registration.google.redirect-uri=http://localhost:8080/login/oauth2/code/google
```

Configure the same Google OAuth2 callback URL in the Google Cloud Console.

For a production deployment, move secrets to environment variables or a secret manager instead of committing them to source control.

## Running the Application

Open two terminals from the project root.

### 1. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

### 2. Start the Frontend

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:4200`.

## Build Commands

Build the Angular frontend:

```bash
cd frontend
npm run build
```

Build the Spring Boot backend:

```bash
cd backend
mvn clean package
```

The backend JAR will be generated in `backend/target/`.

## Tests

Run frontend tests:

```bash
cd frontend
npm test
```

Run backend tests:

```bash
cd backend
mvn test
```

## Main API Routes

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate and receive a JWT |
| GET | `/api/auth/me` | Get the current authenticated user |
| GET | `/api/auth/oauth2/success` | OAuth2 success callback |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/public` | List active products |
| GET | `/api/products/public/{id}` | Get product details |
| GET | `/api/products/public/category/{category}` | Filter products by category |
| GET | `/api/products/public/search?keyword={keyword}` | Search products |
| GET | `/api/products/public/categories` | List categories |

### Cart

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get the current user's cart |
| POST | `/api/cart/add` | Add a product |
| PUT | `/api/cart/items/{cartItemId}` | Update item quantity |
| DELETE | `/api/cart/items/{cartItemId}` | Remove an item |
| DELETE | `/api/cart/clear` | Clear the cart |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Create an order from the cart |
| GET | `/api/orders/my-orders` | List the user's orders |

### Administration

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/products` | List all products |
| POST | `/api/admin/products` | Create a product |
| PUT | `/api/admin/products/{id}` | Update a product |
| DELETE | `/api/admin/products/{id}` | Delete a product |
| GET | `/api/admin/orders` | List all orders |
| PUT | `/api/admin/orders/{id}/status?status={status}` | Update an order status |

## Frontend Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/products` | Product catalog |
| `/products/:id` | Product details |
| `/cart` | Shopping cart |
| `/login` | Login |
| `/register` | Registration |
| `/admin/products` | Product administration |
| `/admin/orders` | Order administration |

## Security

- Protected API endpoints require a valid JWT bearer token.
- Cart and order endpoints use the authenticated principal.
- Admin routes and endpoints require an administrator role.
- Development secrets in configuration files should be rotated before deployment.

## License

No license has been specified for this project.
