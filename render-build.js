#!/usr/bin/env node

// Render build script
console.log('Starting build process...');

// This script ensures the build runs correctly on Render
const { execSync } = require('child_process');

try {
  console.log('Installing dependencies...');
  execSync('npm ci', { stdio: 'inherit' });
  
  console.log('Running build...');
  execSync('npm run build', { stdio: 'inherit' });
  
  console.log('Build completed successfully!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}