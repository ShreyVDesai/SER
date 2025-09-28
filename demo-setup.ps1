# Demo script for Privacy-First AI Email Assistant Chrome Extension
# PowerShell version for Windows

Write-Host "🚀 Privacy-First AI Email Assistant - Demo Setup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# Check if Node.js is installed
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js $nodeVersion detected" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check Node.js version
$nodeVersionNumber = [int]($nodeVersion -replace 'v', '' -split '\.')[0]
if ($nodeVersionNumber -lt 18) {
    Write-Host "❌ Node.js version $nodeVersionNumber is too old. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm -v
    Write-Host "✅ npm $npmVersion detected" -ForegroundColor Green
} catch {
    Write-Host "❌ npm is not installed. Please install npm first." -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green

# Build the extension
Write-Host ""
Write-Host "🔨 Building the extension..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to build extension" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Extension built successfully" -ForegroundColor Green

# Check if dist folder exists
if (-not (Test-Path "dist")) {
    Write-Host "❌ dist folder not found. Build may have failed." -ForegroundColor Red
    exit 1
}

Write-Host "✅ dist folder created" -ForegroundColor Green

# Provide instructions
Write-Host ""
Write-Host "🎉 Setup Complete!" -ForegroundColor Green
Write-Host "==================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Open Google Chrome"
Write-Host "2. Go to chrome://extensions/"
Write-Host "3. Enable 'Developer mode' (toggle in top right)"
Write-Host "4. Click 'Load unpacked'"
Write-Host "5. Select the 'dist' folder from this project"
Write-Host "6. Navigate to Gmail (mail.google.com)"
Write-Host "7. Look for 'Generate AI Reply' button in email threads"
Write-Host "8. Click the extension icon for settings"
Write-Host ""
Write-Host "🔒 Privacy Features:" -ForegroundColor Green
Write-Host "- All AI processing happens locally"
Write-Host "- No data is sent to external servers"
Write-Host "- Uses Chrome AI APIs and Gemini Nano"
Write-Host ""
Write-Host "🛠️ Development Commands:" -ForegroundColor Cyan
Write-Host "- npm run dev     # Start development server"
Write-Host "- npm run build   # Build for production"
Write-Host "- npm run lint    # Check code quality"
Write-Host "- npm run format  # Format code"
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "- README.md - Project overview and setup"
Write-Host "- DEVELOPMENT.md - Development guide"
Write-Host "- HACKATHON_SUBMISSION.md - Hackathon details"
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
