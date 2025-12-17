// Deployment-ready server for Replit
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

// Basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Health check endpoint (required for deployment)
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Basic API endpoint
app.get('/api/status', (req, res) => {
  res.json({
    message: 'gobaabaa.lk Vehicle Marketplace API',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

// Serve static files if they exist
const staticPath = path.join(__dirname, 'dist', 'public');
if (fs.existsSync(staticPath)) {
  console.log('Serving static files from:', staticPath);
  app.use(express.static(staticPath));
}

// Root route - serve React app or API status
app.get('/', (req, res) => {
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    // If no built frontend, serve a basic HTML page
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>gobaabaa.lk - Vehicle Marketplace</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; text-align: center; }
        .status { background: #e8f5e8; padding: 15px; border-radius: 4px; margin: 20px 0; }
        .info { background: #f0f8ff; padding: 15px; border-radius: 4px; margin: 20px 0; }
        .api-link { color: #0066cc; text-decoration: none; }
        .api-link:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚗 gobaabaa.lk Vehicle Marketplace</h1>
        <div class="status">
            <strong>✅ Server Status:</strong> Running and healthy
        </div>
        <div class="info">
            <strong>📅 Timestamp:</strong> ${new Date().toISOString()}
        </div>
        <div class="info">
            <strong>🔧 Environment:</strong> ${process.env.NODE_ENV || 'development'}
        </div>
        <div class="info">
            <strong>🏥 Health Check:</strong> <a href="/health" class="api-link">/health</a>
        </div>
        <div class="info">
            <strong>📊 API Status:</strong> <a href="/api/status" class="api-link">/api/status</a>
        </div>
        <p>The Vehicle Marketplace server is running successfully. The frontend application will be available after the build process completes.</p>
    </div>
</body>
</html>
    `);
  }
});

// Catch-all route
app.get('*', (req, res) => {
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({
      error: 'Not Found',
      message: 'The requested resource was not found',
      timestamp: new Date().toISOString()
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${port}`);
  console.log(`Health check: http://0.0.0.0:${port}/health`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Received SIGTERM, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('Received SIGINT, shutting down gracefully');
  process.exit(0);
});