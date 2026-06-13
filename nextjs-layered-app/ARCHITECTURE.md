# 3-Layer Architecture

This Next.js application implements a clean 3-layer architecture with strict dependency management and numbered folders for clarity.

## Layer Structure

```
app/                              # L1: Presentation Layer
├── page.tsx                      # Frontend UI
└── api/                          # API route handlers

lib/
├── l2_services/                  # L2: Services Layer
│   ├── auth.service.ts          # Consolidated auth & user business logic
│   ├── auth.controller.ts       # Auth API controller
│   ├── user.controller.ts       # User API controller
│   └── admin.controller.ts      # Admin API controller
│
└── l3_data/                      # L3: Data Layer
    ├── types/
    │   ├── user.types.ts        # User data structures & DTOs
    │   └── auth.types.ts        # Auth DTOs
    └── repositories/
        └── user.repository.ts   # Data access implementation
```

## Dependency Rules

```
L1 (Presentation) → can import from L2, L3
L2 (Services) → can import from L3
L3 (Data) → same layer only (types ↔ repositories)

Same layer can import from same layer (horizontal dependencies allowed)
```

**Key Principle:** Lower layers NEVER import from higher layers.

## Layer Responsibilities

### L1: Presentation Layer
- **Location:** `app/`
- **Purpose:** User interface and HTTP request handling
- **Contains:**
  - React components (page.tsx)
  - API route handlers (app/api/)
- **Imports:** Controllers from L2, DTOs from L3
- **No Business Logic:** Routes delegate to L2 controllers

### L2: Services Layer  
- **Location:** `lib/l2_services/`
- **Purpose:** Business logic and application orchestration
- **Contains:**
  - `auth.service.ts` - All user/auth business logic (registration, login, password management, admin operations)
  - `*.controller.ts` - HTTP controllers that use AuthService
- **Key Design:** Single service pattern - AuthService handles all user-related operations
- **Imports:** Repositories from L3, Types from L3

### L3: Data Layer  
- **Location:** `lib/l3_data/`
- **Purpose:** Data persistence and access
- **Contains:**
  - `repositories/` - Database/storage access implementations
- **Imports:** Types from L4
- **No Business Logistructures and persistence
- **Contains:**
  - `types/` - Data structures and DTOs (foundation of the layer)
  - `repositories/` - Database/storage access implementations
- **Horizontal Dependencies:** Repositories import types from same layer
- **No Business Logic:** Pure data access - no validation or business rules

**UserData** - Internal representation (with sensitive fields)
```typescript
interface UserData {
  id: string;
  email: string;
  password: string;  // Internal only
  name: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}
```
- Used by: L2 Services, L3 Repositories
- Contains: Full data including password hash

**PublicUserDTO** - External API response (no sensitive data)
```typescript
interface PublicUserDTO {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  isActive: boolean;
}
```
- Used by: L1 Frontend, L2 Controllers
- Security: Password excluded

**Request DTOs**
```typescript
interface CreateUserDTO { email, password, name }
interface UpdateUserDTO { name?, email? }
```

### auth.types.ts

```typescript
interface LoginCredentialsDTO { email, password }
interface AuthTokenDTO { token, userId, role }
```

## Architectural Decisions

### Why 3 Layers?

**Most pragmatic for Next.js apps:**
- L1 (Presentation) - Built-in Next.js layer
- L2 (Services) - Business logic
- L3 (Data) - Types + Repositories (horizontally organized)

**Simpler than 4-5 layers:**
- No separate foundation layer needed
- Types live with data access (makes sense - they define data contracts)
- Horizontal dependencies in L3 are clean and intuitive

### Why No Domain Classes?

**Before:** User class with business logic
```typescript
class User {
  validateEmail() { }
  changePassword() { }
}
```

**After:** Consolidated into AuthService
```typescript
class AuthService {
  register() { }
  login() { }
  changePassword() { }
  banUser() { }
  promoteToAdmin() { }
}
```

**Benefits:**
- ✅ Single place for all user logic
- ✅ No "User" type confusion (UserData, User class, UserDTO)
- ✅ Simpler - functional approach vs OOP
- ✅ Easier to find code

### Why Horizontal Dependencies?

**L3 repositories can import L4 types:**
```typescript3 types (same layer):**
```typescript
// L3: user.repository.ts
import { UserData } from '../types/user.types';
```

This is clean because:
- Types and repositories are both data-layer concerns
- No circular dependencies (types are pure interfaces)
- Intuitive organization
- Standard pattern in many architecture
## Data Flow Example

**User Registration:**

```
1. L1: page.tsx
   ↓ User submits {email, password, name}
   
2. L1: /api/auth/register/route.ts
   ↓ Calls AuthController.register()
   
3. L2: auth.controller.ts
   ↓ Delegates to AuthService.register()
   
4. L2: auth.service.ts
   ↓ Validates, hashes password
   ↓ Creates UserData
   ↓ Calls UserRepository.save()
   
5. L3: user.repository.ts
   ↓ Saves UserData to JSON file
   ↓ Returns UserData
   
6. L2 → L1
   ↓ Transforms UserData → PublicUserDTO
   ↓ Returns to frontend (no password!)
```

## Benefits

1. **Simplicity** - 3 clean layers
2. **Clear Separation** - Each layer has distinct purpose
3. **Type Safety** - DTOs enforce API contracts
4. **Security** - Password never reaches frontend
5. **Maintainability** - Easy to find and modify code
6. **Scalability** - Can grow by adding services/repositories
7. **Standard Pattern** - Follows Next.js conventions
8. **Pragmatic** - Not over-engineered

## Comparison to Standard Next.js

Most Next.js apps use:
```
app/ → services/ → repositories/
```

This project adds:
- **Numbered folders** - Clear layer hierarchy
- **Explicit types layer** - Shared foundation
- **Controllers** - Separation of HTTP concerns from business logic

Still pragmatic and not over-engineered.

## Adding New Features

### New Entity (e.g., Post)
3:** Create `l3_data
1. **L4:** Create `l4_shared/types/post.types.ts`
   - PostData, PublicPostDTO, CreatePostDTO

2. **L3:** Create `l3_data/repositories/post.repository.ts`
   - Data access methods

3. **L2:** Create `l2_services/post.service.ts`
   - Business logic
   
4. **L2:** Create `l2_services/post.controller.ts`
   - HTTP handlers

5. **L1:** Create `app/api/posts/` routes
   - Wire up controller

### New Business Logic

Add to existing service:
```typescript
// l2_services/auth.service.ts
async resetPassword(email: string) {
  // Business logic here
}
```

## Architecture Validation

To verify layers are maintained:

```bash
# Build should succeed with no errors
npm run build

# C3 types should have zero imports from lib/ (pure data)
# L3 repositories should only import from l3_data/types
# L2 should only import from l3_data
```

## Summary

**This is a pragmatic 3-layer architecture optimized for Next.js:**
- ✅ Simple and easy to understand
- ✅ Structured enough for maintainability
- ✅ Types colocated with data access
- ✅ Horizontal dependencies in data layer are clean
- ✅ Structured enough for maintainability
- ✅ Room to grow without major refactoring
- ✅ Clear dependency rules prevent technical debt
