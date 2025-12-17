# CAAVIEW.LK - Vehicle Marketplace

## Overview

CAAVIEW.LK is a full-stack vehicle marketplace for the Sri Lankan market, connecting buyers and sellers. It offers advanced search, secure user authentication (Phone SMS OTP via text.lk and Email/Password), and comprehensive inventory management for dealers. The platform supports multi-role user accounts (Buyer, Seller, Dealer, Admin), robust search and filtering, service history management, and secure administrative controls, aiming to be the leading online destination for vehicle transactions in Sri Lanka. It specifically excludes vehicle inspection, loan calculation, and valuation services for a streamlined user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: React Query
- **UI Components**: Radix UI with shadcn/ui
- **Styling**: Tailwind CSS (mobile-first, minimalist UI, consistent branding)
- **Form Handling**: React Hook Form with Zod validation

### Backend (Primary: Node.js)
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: bcryptjs, JWT (for admin), multi-role system, Replit Auth (OpenID Connect), Phone Number (SMS OTP via text.lk)
- **API Design**: RESTful endpoints
- **Session Management**: Express sessions with PostgreSQL storage
- **Search System**: Smart search with fuzzy matching and typo tolerance (PostgreSQL full-text search, Fuse.js)

### Backend (Alternative: Django)
- **Framework**: Django 3.0 with Django REST Framework
- **Database**: PostgreSQL with Django ORM
- **Authentication**: Built-in Django authentication with role-based permissions
- **API Design**: RESTful endpoints
- **Template Engine**: Django templates with Tailwind CSS
- **Admin Interface**: Django Admin

### Build System
- **Development**: Vite
- **Production**: esbuild (server), Vite (client)
- **Typing**: TypeScript

### Database Schema
PostgreSQL database with tables for `users` (roles: buyer, private_seller, dealer), `dealerships`, `vehicles`, `vehicle_images`, `features`, `saved_searches`, `favorite_vehicles`, `service_history`, `vehicle_comparisons`, `chatbot_conversations`, `adminLogs`, `userReports`, `systemSettings`, `vehicleInquiries`, and `password_reset_tokens`.

### Authentication System
- **Replit Auth**: OpenID Connect integration (supports Google, GitHub, X, Apple, email/password).
- **Phone Number Authentication**: SMS-based OTP via text.lk API.
- **Email/Password Authentication**: Traditional login with bcrypt password hashing.
- **Password Recovery**: Complete forgot password flow with OTP-based verification:
  - Supports both email and phone number recovery
  - 6-digit OTP codes with 10-minute expiration
  - Single-use tokens stored in `password_reset_tokens` table
  - SMS delivery via text.lk API for phone-based recovery
  - Three-step flow: Request OTP → Verify OTP → Set New Password
- **Password Management**: Authenticated users can change their password via Settings page with current password verification.
- **Session Management**: PostgreSQL-based session storage.
- **Role-based Access Control**: Supports buyer, private_seller, dealer, and admin roles.
- **Account Creation Rules**: Enforces one account per unique email/phone number, preventing duplicate accounts and redirecting existing users to login.

### User Interface
- Responsive design for mobile and desktop.
- Streamlined navigation, secondary category bar, integrated search.
- Guest favorites system.
- Single scrollable vehicle detail page.
- Consistent CAAVIEW.LK branding.
- Comprehensive user account dropdown menu in the navbar post-login, offering profile management, listings, messages, ads, account type viewing, and settings.
- **Dealer Registration & Display Logic**: 
  - **Registration Forms**: 
    - DealerRegistrationPage (email/password): Asks ONLY for "Dealer Shop Name" - NO firstName/lastName fields visible
    - ProfileCreationPage (phone number): After phone OTP verification, dealers provide "Dealer Shop Name" and "Business Address" instead of personal names
  - **Backend Processing**: Stores placeholder values (firstName = shop name, lastName = "Dealer") that are never displayed
  - **Dealer Portal Display**: All dealer-facing pages show dealership shop name instead of personal name:
    - Navbar shows only first name for buyers/sellers, and only first word of shop name for dealers (e.g., "AutoMax" from "AutoMax Trading")
    - User avatar initials use first letter of shop name (e.g., "A")
    - Dropdown header shows full shop name
    - Dealer dashboard welcome message uses full shop name
    - Vehicle contact information displays full shop name (InteractiveContactButtons component)
  - **Auth Endpoints**: All endpoints (`/api/auth/user`, `/api/auth/login`, `/api/auth/verify-token`, `/api/auth/select-role`, `/api/auth/register`, `/api/auth/phone/register`) include `dealershipName` field for dealers
  - **Storage Layer**: All vehicle queries (`getVehicle`, `getVehicles`, `getFeaturedVehicles`) join with dealerships table and include `dealershipName` in seller object
  - **Frontend Logic**: AuthContext uses spread operator for all server response fields; components check `userType === 'dealer'` and use `dealershipName` when available
- Admin Panel: Dedicated admin login, dashboard with real-time statistics, visual analytics (Recharts), activity monitoring, and a professional sidebar navigation.
- **Admin Full Control System**:
  - **Vehicle Management**: View all vehicles, edit any details (make, model, year, price, mileage, description), approve/reject listings, hide suspicious ads, block fake listings, permanently delete vehicles. All with confirmation dialogs.
  - **Dealership Management**: View all dealerships with owner info, edit shop name and contact details, view all vehicles per dealership, suspend/activate dealership accounts, permanently delete dealerships.
  - **User Management**: View all users (buyers, sellers, dealers, admins), edit user info, change account types, suspend/activate/ban accounts, reset passwords, permanently delete users.
  - **Security**: All destructive actions require confirmation dialogs, all admin actions logged to adminLogs table, admin-only route protection via isAdmin middleware.
  - **Sidebar Navigation**: Dashboard, User Management, Vehicle Management, Dealership Management, Analytics, Inquiries, Reports & Complaints, System Settings, Security Logs.

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL connection
- **drizzle-orm**: Type-safe ORM
- **@radix-ui/***: UI primitives
- **tailwindcss**: CSS framework
- **@tanstack/react-query**: Server state management
- **react-hook-form**: Form handling
- **zod**: Schema validation
- **vite**: Build tool
- **tsx**: TypeScript execution
- **pdfkit**: PDF generation
- **multer**: File upload
- **react-dropzone**: Drag-and-drop uploads
- **react-calendar**, **react-big-calendar**: Calendar components
- **recharts**: Charting library
- **react-table**: Data tables
- **date-fns**: Date utilities
- **@google/genai**: Google Gemini AI
- **openid-client**: OpenID Connect client
- **passport**, **passport-local**: Authentication middleware
- **connect-pg-simple**: PostgreSQL session store
- **memoizee**: Memoization utility
- **@radix-ui/react-slider**: Slider component
- **Fuse.js**: Fuzzy search

## Production Data Policy

### CRITICAL: No Auto-Generated Sample Data
- **Sample data seeding is permanently DISABLED** in production
- The `/api/seed` and `/api/seed/examples` endpoints have been **removed**
- Only real users can create vehicle listings and dealership profiles
- Sample data files (`seedData.ts`, `addSampleVehicle.ts`, `addVehicles.ts`) exist but are NOT imported or callable
- **Mock API files disabled**: `client/src/lib/mockApi.ts` and `client/src/lib/fetchVehicles.ts` now return empty arrays
- All vehicle displays use real database API endpoints (`/api/vehicles`, `/api/vehicles/featured`)

### Cleanup Actions Taken (December 2025)
- Removed 29 auto-generated sample seller accounts (`seller1@caaview.lk` to `seller30@caaview.lk`)
- Preserved 3 real user accounts
- Removed all seed endpoint imports from `routes.ts`
- Disabled mock vehicle data in frontend files
- Removed hardcoded sample inquiries from SellerDashboard
- Added "Clean Sample Data" button to Admin Dashboard for production database cleanup

### Production Database Cleanup
- Admin Dashboard has a **"Clean Sample Data"** button (red, top-right)
- This deletes: ALL vehicles, sample user accounts (seller#@caaview.lk), all dealerships
- Use on production admin panel to clean sample data from the published site
- Production database is SEPARATE from development database

### Data Integrity
- No mock or placeholder data should exist in production
- All vehicles and dealerships must be created by real users
- Admin panel shows only authentic user-created content
- Homepage shows "No featured vehicles available" message when database is empty
- Seller/Dealer dashboards show empty states with "Add Vehicle" prompts when no vehicles exist