# Next.js Layered Architecture Example

A demonstration of clean 4-layer architecture in a Next.js application, showcasing pragmatic separation of concerns with numbered folders.

## Architecture Overview

This project implements a **4-layer architecture** with strict unidirectional dependencies and horizontal layer communication. See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed documentation.

```
app/                           # L1: Presentation Layer
├── page.tsx                   # Frontend UI
└── api/                       # API route handlers

lib/
├── l2_services/               # L2: Services Layer
│   ├── auth.service.ts        # Consolidated business logic
│   ├── auth.controller.ts     # Auth API controller
│   ├── user.controller.ts     # User API controller
│   └── admin.controller.ts    # Admin API controller
│
├── l3_data/                   # L3: Data Layer
│   └── repositories/
│       └── user.repository.ts # Data persistence
│
└── l4_shared/                 # L4: Shared Foundation
    └── types/
        ├── user.types.ts      # User schemas & DTOs
        └── auth.types.ts      # Auth DTOs
```

## Dependency Rules

```
L1 → can use L2, L3, L4
L2 → can use L3, L4
L3 → can use L4
L4 → uses nothing (foundation)

Same layer can call same layer (horizontal dependencies allowed)
```

**Key principle:** Lower layers never import from higher layers!

## Key Design Decisions

### No Controller Layer
API routes call services directly - Next.js routes already handle HTTP concerns.

### Single Service Pattern
All user/auth business logic consolidated in `AuthService`:
- User registration & authentication
- Password management
- User profile operations  
- Admin operations (ban, promote, delete)

No separate domain classes - simpler functional approach.

### Type Safety
- **UserData** - Internal (with password)
- **PublicUserDTO** - External API (no password)
- Clear separation prevents security leaks

### Data Layer Organization
Types and repositories colocated in L3 with horizontal dependencies.

## Features Demonstrated

**Business Logic in AuthService:**
- Email & password validation
- Password hashing (SHA-256)
- Account management (activation, deactivation)
- Role-based operations (user, admin)
- Token generation

**Data Access:**
- JSON file-based storage
- Repository pattern
- CRUD operations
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

Uses file-based JSON storage (`data/users.json`) for simplicity and portability. No external database required.

## Architecture Benefits

### No Circular Dependencies
- **L4** can safely import **L5** models without creating circular references
- **L3** domain logic doesn't pollute infrastructure layer
- Each layer has a single, clear responsibility

### Example Flow: User Registration
```
POST /api/auth/register
  ↓
AuthController (L2) - validates HTTP request
  ↓
AuthManager (L3) - applies business rules
  ↓
UserRepository (L4) - persists to file
  ↓
UserData (L5) - data structure contract
```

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
1. ✅ **Strict layer separation** - lower layers never depend on upper layers
2. ✅ **Single Responsibility Principle** - each class has one job
3. ✅ **Dependency inversion** - layers depend on abstractions (interfaces in L5)
4. ✅ **Inheritance and polymorphism** (User → Admin)
5. ✅ **Clean data flow** through all 5 layers
6. ✅ **How Kratai visualizes these architectural patterns**

## Why 5 Layers?

- **L2-L4**: Traditional 3-tier architecture (Presentation → Business → Data Access)
- **L5**: Pure data models separate from infrastructure, preventing circular dependencies
- This ensures **L4 (Infrastructure)** never imports from **L3 (Domain)**, maintaining clean boundaries
