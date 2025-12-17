# Critical Files - DO NOT MODIFY WITHOUT CAREFUL CONSIDERATION

## Core Database Schema
- `shared/schema.ts` - Main database schema definitions
- `server/db.ts` - Database connection and configuration
- `drizzle.config.ts` - Database migration configuration

## Authentication & Security
- `server/middleware/auth.ts` - JWT authentication middleware
- `server/routes/admin.ts` - Secure admin routes
- `server/storage.ts` - Database operations with password hashing
- Admin credentials: admin@caaview.lk / admin123 (hashed: $2b$10$6JKhdKg/AFtPtNWS5bA8Ue/IWANZbsTDrpB5JB9/7aMU9KEKKMrpW)

## Core Application Structure
- `server/index.ts` - Main server entry point
- `server/routes.ts` - API route definitions
- `client/src/App.tsx` - Main application routing
- `client/src/components/Navbar.tsx` - Navigation with admin access

## Admin Panel Components
- `client/src/pages/AdminLoginPage.tsx` - Admin authentication page
- `client/src/pages/AdminPanelPage.tsx` - Admin dashboard interface

## Build & Configuration
- `package.json` - Dependencies and scripts
- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration

## Working Features (DO NOT BREAK)
1. Admin Authentication System
   - Login: /admin/login
   - Panel: /admin/panel
   - JWT token-based security
   - Password hashing with bcryptjs
   - Automatic redirect flow

2. Database Operations
   - User management (view/delete)
   - Vehicle management (view/edit/delete)
   - Dashboard statistics
   - Secure API endpoints

3. Frontend Integration
   - Admin panel navigation
   - Token validation
   - Error handling
   - Responsive design

## Safe Modification Guidelines
1. Always view files before editing
2. Test authentication flow after changes
3. Verify database connections remain intact
4. Keep admin credentials functional
5. Maintain JWT token security

## Current Status: STABLE
- All admin features working correctly
- Database populated with test data
- Authentication system secure and functional
- Frontend properly integrated with backend APIs