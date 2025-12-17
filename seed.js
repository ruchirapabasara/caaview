#!/usr/bin/env node

// Seed runner for populating the database with vehicle data
import { execFileSync } from 'child_process';

console.log('🌱 Starting database seeding...');

try {
  // Run the seedData.ts file directly using tsx
  execFileSync('npx', ['tsx', 'server/seedData.ts'], { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
  console.log('✅ Database seeding completed successfully');
} catch (error) {
  console.error('❌ Database seeding failed:', error.message);
  process.exit(1);
}