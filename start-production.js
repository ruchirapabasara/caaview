#!/usr/bin/env node
// Production start script for deployment

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting production deployment...');

// Check if we're in production environment
if (process.env.NODE_ENV !== 'production') {
  console.log('Setting NODE_ENV to production');
  process.env.NODE_ENV = 'production';
}

// Check if build exists, if not, try to build
const buildPath = path.join(__dirname, 'dist', 'public');
if (!fs.existsSync(buildPath)) {
  console.log('📦 Build not found, attempting to build...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully');
  } catch (error) {
    console.log('⚠️  Build failed, starting server without static files');
  }
}

// Start the deployment server
console.log('🌐 Starting deployment server...');
require('./deploy-server.js');