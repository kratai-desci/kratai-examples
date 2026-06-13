# Next.js Layered Architecture Example

A demonstration of clean layered architecture in a Next.js application, designed to showcase how Kratai visualizes code structure and dependencies.

## Architecture Overview

This project implements a **5-layer architecture** with strict unidirectional dependencies:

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
│   ├── User.ts                # User domain model with business logic
│   ├── Admin.ts               # Admin model (extends User)
│   └── AuthManager.ts         # Authentication business logic
│
├── l4_infrastructure/         # Infrastructure Layer (External Services)
│   └── repositories/
│       └── UserRepository.ts  # File-based data persistence
│
└── l5_models/                 # Data Models Layer (Pure Data Structures)
    ├── UserData.ts            # User data interface & role type
    └── AuthData.ts            # Login credentials & auth token types
```

## Layer Dependencies

**Strict unidirectional flow - no layer knows about layers above it:**

```
L2 (Controllers) 
  ↓
L3 (Domain Logic)
  ↓
L4 (Infrastructure)
  ↓
L5 (Data Models)
```

- **L2** calls **L3** and uses **L5** for DTOs
- **L3** calls **L4** and uses **L5** for data structures
- **L4** only knows about **L5** (data models)
- **L5** has zero dependencies (pure data structures)

**Key principle:** Lower layers never import from upper layers!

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
