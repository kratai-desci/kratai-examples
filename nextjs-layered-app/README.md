# Next.js Layered Architecture Example

A demonstration of clean layered architecture in a Next.js application, designed to showcase how Kratai visualizes code structure and dependencies.

## Architecture Overview

This project implements a 3-layer architecture:

```
app/                           # Next.js App Router (Presentation/Routes)
└── api/                       # API route handlers

lib/
├── l2_controllers/            # Controller Layer (Presentation Logic)
│   ├── AuthController.ts      # Handles authentication requests
│   ├── UserController.ts      # Handles user operations
│   └── AdminController.ts     # Handles admin operations
│
├── l3_domain/                 # Domain/Business Logic Layer
│   ├── User.ts                # User domain model + UserData type
│   ├── Admin.ts               # Admin model (extends User)
│   └── AuthManager.ts         # Auth business logic + auth types
│
└── l4_repositories/           # Infrastructure Layer (Data Access)
    └── UserRepository.ts      # File-based data persistence
```

**Note:** Each domain file defines its own types - no shared types file. This enforces clear ownership and layer boundaries.

## Layer Dependencies

- **L2 (Controllers)** → calls → **L3 (Business Logic)** → calls → **L4 (Repositories)**
- Dependencies flow in one direction: L2 → L3 → L4
- Each layer only knows about the layer directly below it

## Features Demonstrated

### Inheritance
- `Admin` class extends `User` class
- Shows polymorphic behavior in Kratai diagrams

### Composition
- Controllers contain/use Business Logic classes
- Business Logic classes use Repositories
- Clear dependency injection patterns

### Business Logic Examples

**User Class:**
- Email validation
- Password requirements validation
- Account activation/deactivation

**Admin Class (extends User):**
- Ban users
- Promote users to admin
- View all users
- Delete users permanently

**AuthManager:**
- Password hashing
- Login authentication
- Token generation
- User registration

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### User Operations
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `PUT /api/users/:id/password` - Change password

### Admin Operations
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:id` - Delete user
- `POST /api/admin/users/:id/ban` - Ban user
- `POST /api/admin/users/:id/promote` - Promote to admin

## Data Storage

Uses file-based JSON storage (`data/users.json`) for simplicity and portability.

## Visualizing with Kratai

1. Install Kratai extension in VS Code
2. Open this project
3. Open Kratai visualization panel
4. Explore:
   - Class diagrams showing User/Admin inheritance
   - Dependencies between layers
   - Click any method to see sequence diagrams showing execution flow

## Running the Project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Testing the API

```bash
# Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","name":"John Doe"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

## Learning Objectives

This example demonstrates:
1. ✅ Clear separation of concerns across layers
2. ✅ Single Responsibility Principle - each class has one job
3. ✅ Dependency inversion - layers depend on abstractions
4. ✅ Inheritance and polymorphism (User → Admin)
5. ✅ How Kratai visualizes these architectural patterns
