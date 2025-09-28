#!/bin/bash

# Demo script for Privacy-First AI Email Assistant Chrome Extension
# This script helps set up and test the extension

echo "🚀 Privacy-First AI Email Assistant - Demo Setup"
echo "================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version $NODE_VERSION is too old. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Build the extension
echo ""
echo "🔨 Building the extension..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Failed to build extension"
    exit 1
fi

echo "✅ Extension built successfully"

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "❌ dist folder not found. Build may have failed."
    exit 1
fi

echo "✅ dist folder created"

# Provide instructions
echo ""
echo "🎉 Setup Complete!"
echo "=================="
echo ""
echo "Next steps:"
echo "1. Open Google Chrome"
echo "2. Go to chrome://extensions/"
echo "3. Enable 'Developer mode' (toggle in top right)"
echo "4. Click 'Load unpacked'"
echo "5. Select the 'dist' folder from this project"
echo "6. Navigate to Gmail (mail.google.com)"
echo "7. Look for 'Generate AI Reply' button in email threads"
echo "8. Click the extension icon for settings"
echo ""
echo "🔒 Privacy Features:"
echo "- All AI processing happens locally"
echo "- No data is sent to external servers"
echo "- Uses Chrome AI APIs and Gemini Nano"
echo ""
echo "🛠️ Development Commands:"
echo "- npm run dev     # Start development server"
echo "- npm run build   # Build for production"
echo "- npm run lint    # Check code quality"
echo "- npm run format  # Format code"
echo ""
echo "📚 Documentation:"
echo "- README.md - Project overview and setup"
echo "- DEVELOPMENT.md - Development guide"
echo "- HACKATHON_SUBMISSION.md - Hackathon details"
echo ""
echo "Happy coding! 🚀"
