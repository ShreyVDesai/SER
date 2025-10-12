#!/bin/bash

# Build script for Chrome Extension
echo "🔨 Building Chrome Extension..."

# Run TypeScript compilation
echo "📝 Compiling TypeScript..."
npx tsc

# Run Vite build
echo "⚡ Building with Vite..."
npx vite build

# Copy manifest.json to dist folder
echo "📋 Copying manifest..."
cp src/manifest.json dist/

# Copy icons directory if it exists
if [ -d "src/icons" ]; then
    echo "🎨 Copying icons..."
    cp -r src/icons dist/
fi

echo "✅ Build complete! Extension ready in dist/ folder"
