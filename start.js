#!/usr/bin/env node

import { spawn } from 'child_process';
import fs from 'fs';

// Production startup script with proper checks
console.log('🚀 Starting production server...');

// Verify build artifacts exist
if (!fs.existsSync('dist/index.js')) {
  console.error('❌ Production build not found. Run: npm run build');
  process.exit(1);
}

// Set production environment
process.env.NODE_ENV = 'production';

// Start the server
console.log('📡 Starting server process...');
const server = spawn('node', ['dist/index.js'], {
  stdio: 'inherit',
  env: process.env
});

server.on('error', (error) => {
  console.error('❌ Server failed to start:', error);
  process.exit(1);
});

server.on('exit', (code) => {
  if (code !== 0) {
    console.error(`❌ Server exited with code: ${code}`);
    process.exit(code);
  }
  console.log('✅ Server shutdown complete');
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 Received SIGTERM, shutting down gracefully...');
  server.kill('SIGTERM');
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT, shutting down gracefully...');
  server.kill('SIGINT');
});