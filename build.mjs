import { copyFileSync, existsSync, mkdirSync, renameSync, rmSync } from 'fs';
import { execSync } from 'child_process';

console.log('🔨 Building Chrome Extension...');

// Run TypeScript compilation
console.log('📝 Compiling TypeScript...');
execSync('npx tsc', { stdio: 'inherit' });

// Run Vite build
console.log('⚡ Building with Vite...');
execSync('npx vite build', { stdio: 'inherit' });

// Ensure dist directory exists
if (!existsSync('dist')) {
  mkdirSync('dist');
}

// Copy manifest.json to dist folder
console.log('📋 Copying manifest...');
copyFileSync('src/manifest.json', 'dist/manifest.json');

// Move popup HTML from nested path to root
console.log('📂 Moving popup HTML...');
if (existsSync('dist/src/popup/index.html')) {
  copyFileSync('dist/src/popup/index.html', 'dist/popup.html');
}

// Copy content.css to dist folder
console.log('🎨 Copying content CSS...');
copyFileSync('src/content/content.css', 'dist/content.css');

// Rename index.css to popup.css for clarity (optional)
if (existsSync('dist/index.css')) {
  renameSync('dist/index.css', 'dist/popup.css');
}

// Clean up nested src folder
console.log('🧹 Cleaning up...');
if (existsSync('dist/src')) {
  rmSync('dist/src', { recursive: true, force: true });
}

console.log('✅ Build complete! Extension ready in dist/ folder');
