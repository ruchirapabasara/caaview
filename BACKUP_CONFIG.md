# Backup Configuration - January 2025

## Working Admin System Configuration

### Database Schema (shared/schema.ts)
- Users table includes password field (VARCHAR 255)
- All original tables intact and functional
- Admin user exists with proper userType = 'admin'

### Admin Authentication
- Email: admin@gobaabaa.lk
- Password: admin123
- Password Hash: $2b$10$6JKhdKg/AFtPtNWS5bA8Ue/IWANZbsTDrpB5JB9/7aMU9KEKKMrpW
- JWT Secret: 'your-secret-key' (default)

### Working API Endpoints
- POST /api/auth/login - Authentication
- GET /api/admin/users - List all users
- GET /api/admin/vehicles - List all vehicles
- GET /api/admin/dashboard - Dashboard stats
- DELETE /api/admin/users/:id - Delete user
- PATCH /api/admin/vehicles/:id - Update vehicle
- DELETE /api/admin/vehicles/:id - Delete vehicle

### Frontend Routes
- /admin/login - Admin login page
- /admin/panel - Admin dashboard
- Automatic redirect flow working

### Key Dependencies
- bcryptjs for password hashing
- jsonwebtoken for JWT tokens
- All existing packages intact

## How to Restore if Broken
1. Check admin user exists: `SELECT * FROM users WHERE email = 'admin@gobaabaa.lk'`
2. Verify password hash matches above
3. Ensure userType = 'admin'
4. Check JWT middleware in server/middleware/auth.ts
5. Verify admin routes in server/routes/admin.ts
6. Test login endpoint with curl

## Prevention Tips
1. Always backup before major changes
2. Test admin login after any auth-related changes
3. Use the working configuration above as reference
4. Keep CRITICAL_FILES.md updated with any changes