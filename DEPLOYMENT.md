# Deployment Guide

## Production Build & Deployment

### Health Check
The application includes a health check endpoint at `/health` that returns:
```json
{
  "status": "healthy",
  "timestamp": "2025-01-10T10:00:00.000Z"
}
```

### Build Process
1. **Build for Production:**
   ```bash
   npm run build
   ```
   This creates:
   - `dist/index.js` - Server bundle
   - `dist/public/` - Client assets

2. **Start Production Server:**
   ```bash
   npm start
   ```
   Starts the server on port 5000 (configurable via PORT environment variable)

### Alternative Scripts
- `node build.js` - Custom build script with detailed output
- `node start.js` - Custom production startup script
- `node production-start.js` - Direct production startup (recommended for deployment)
- `node seed.js` - Database seeding (run separately)
- `node verify-fixes.js` - Verify deployment readiness

### Environment Variables
- `NODE_ENV` - Set to "production" for production builds
- `PORT` - Server port (defaults to 5000)
- `DATABASE_URL` - PostgreSQL connection string

### Server Configuration
- Server listens on `0.0.0.0:5000` for accessibility
- Health check endpoint responds quickly for deployment checks
- Graceful shutdown handling for SIGTERM/SIGINT
- Error handling prevents server crashes
- Dedicated production server file (`server/production.ts`) prevents startup issues
- Database seeding completely separated from server startup

### Database Setup
The database seeding is separated from server startup to avoid blocking:
- Run `node seed.js` separately to populate initial data
- Or use `/api/seed` endpoint for development seeding

### Build Verification
The build process verifies:
- `dist/index.js` exists and is executable
- `dist/public/` contains client assets
- All dependencies are properly bundled