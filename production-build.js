#!/usr/bin/env node

// Custom production build script that builds from production.ts
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🏗️  Building production version...');

try {
  // Build client first
  console.log('📦 Building client...');
  execSync('vite build', { stdio: 'inherit' });
  
  // Build server from production.ts instead of index.ts
  console.log('🔧 Building server...');
  execSync('esbuild server/production.ts --platform=node --packages=external --bundle --format=esm --outdir=dist --outfile=dist/index.js', { stdio: 'inherit' });
  
  // Verify build artifacts
  const clientPath = path.resolve('dist', 'public', 'index.html');
  const serverPath = path.resolve('dist', 'index.js');
  
  if (fs.existsSync(clientPath)) {
    console.log('✅ Client build successful');
  } else {
    throw new Error('Client build failed - missing dist/public/index.html');
  }
  
  if (fs.existsSync(serverPath)) {
    console.log('✅ Server build successful');
  } else {
    throw new Error('Server build failed - missing dist/index.js');
  }
  
  console.log('🎉 Production build complete!');
  console.log('💡 Start with: npm start');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}