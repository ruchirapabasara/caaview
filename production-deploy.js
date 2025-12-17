#!/usr/bin/env node

// Simple production deployment script
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting production deployment...');

// Set production environment
process.env.NODE_ENV = 'production';

// Use the fixed production server
const serverPath = path.resolve(__dirname, 'server', 'production-fixed.js');

if (!fs.existsSync(serverPath)) {
  console.error('❌ Production server not found:', serverPath);
  process.exit(1);
}

console.log('📡 Starting production server...');
const server = spawn('node', [serverPath], {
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