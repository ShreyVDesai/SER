# Build script for Chrome Extension (PowerShell)
Write-Host "🔨 Building Chrome Extension..." -ForegroundColor Cyan

# Run TypeScript compilation
Write-Host "📝 Compiling TypeScript..." -ForegroundColor Yellow
npx tsc

# Run Vite build
Write-Host "⚡ Building with Vite..." -ForegroundColor Yellow
npx vite build

# Copy manifest.json to dist folder
Write-Host "📋 Copying manifest..." -ForegroundColor Yellow
Copy-Item "src/manifest.json" "dist/"

# Copy icons directory if it exists
if (Test-Path "src/icons") {
    Write-Host "🎨 Copying icons..." -ForegroundColor Yellow
    Copy-Item "src/icons" "dist/" -Recurse
}

Write-Host "✅ Build complete! Extension ready in dist/ folder" -ForegroundColor Green
