#!/usr/bin/env node

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting production server with health check optimizations...');

// Verify build artifacts exist
if (!fs.existsSync('dist/index.js')) {
  console.error('❌ Production build not found. Run: npm run build');
  process.exit(1);
}

// Set production environment
process.env.NODE_ENV = 'production';

console.log('🌱 Running database seeding in background...');
// Run database seeding in background (non-blocking)
const seedProcess = spawn('node', ['seed.js'], {
  stdio: 'pipe',
  env: process.env,
  detached: true
});

seedProcess.stdout.on('data', (data) => {
  console.log(`[SEED] ${data.toString().trim()}`);
});

seedProcess.stderr.on('data', (data) => {
  console.error(`[SEED ERROR] ${data.toString().trim()}`);
});

seedProcess.on('close', (code) => {
  if (code === 0) {
    console.log('✅ Database seeding completed successfully');
  } else {
    console.warn(`⚠️  Database seeding finished with code: ${code}`);
  }
});

// Don't wait for seeding to complete - start server immediately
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
  seedProcess.kill('SIGTERM');
});

process.on('SIGINT', () => {
  console.log('🛑 Received SIGINT, shutting down gracefully...');
  server.kill('SIGINT');
  seedProcess.kill('SIGINT');
});