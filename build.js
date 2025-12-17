#!/usr/bin/env node

import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';

const execAsync = promisify(exec);

async function build() {
  try {
    console.log('🏗️  Starting production build...');
    
    // Step 1: Clean dist directory
    console.log('🧹 Cleaning dist directory...');
    try {
      await fs.rm('dist', { recursive: true, force: true });
    } catch (error) {
      // Directory may not exist, that's okay
    }
    
    // Step 2: Build frontend with Vite
    console.log('🔧 Building frontend...');
    const { stdout: viteOutput } = await execAsync('npx vite build');
    console.log(viteOutput);
    
    // Step 3: Build backend with esbuild (production server)
    console.log('🔧 Building backend...');
    const { stdout: esbuildOutput } = await execAsync('npx esbuild server/production.ts --platform=node --packages=external --bundle --format=esm --outdir=dist --outfile=dist/index.js');
    console.log(esbuildOutput);
    
    // Step 4: Ensure dist directory structure is correct
    console.log('📁 Verifying build structure...');
    const distContents = await fs.readdir('dist');
    console.log('dist contents:', distContents);
    
    // Check if index.js exists
    const indexJsExists = await fs.access('dist/index.js').then(() => true).catch(() => false);
    if (!indexJsExists) {
      throw new Error('dist/index.js was not created');
    }
    
    // Check if public directory exists
    const publicExists = await fs.access('dist/public').then(() => true).catch(() => false);
    if (!publicExists) {
      throw new Error('dist/public was not created');
    }
    
    console.log('✅ Build completed successfully!');
    console.log('📦 Build artifacts:');
    console.log('  - dist/index.js (server)');
    console.log('  - dist/public/ (client)');
    
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
}

build();