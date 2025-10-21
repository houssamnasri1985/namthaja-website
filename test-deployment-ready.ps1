# Test if your project is ready for deployment

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Namthaja Deployment Readiness Check  " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Blue
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Blue
try {
    $npmVersion = npm --version
    Write-Host "✓ npm installed: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found." -ForegroundColor Red
    exit 1
}

# Check package.json
Write-Host "Checking package.json..." -ForegroundColor Blue
if (Test-Path "package.json") {
    Write-Host "✓ package.json found" -ForegroundColor Green
} else {
    Write-Host "✗ package.json not found" -ForegroundColor Red
    exit 1
}

# Check if project is built
Write-Host "Checking build directory..." -ForegroundColor Blue
if (Test-Path "dist/namthaja/browser") {
    Write-Host "✓ Build directory exists: dist/namthaja/browser" -ForegroundColor Green
    
    # Check for index.html
    if (Test-Path "dist/namthaja/browser/index.html") {
        Write-Host "✓ index.html found" -ForegroundColor Green
    } else {
        Write-Host "✗ index.html not found in build directory" -ForegroundColor Red
    }
} else {
    Write-Host "⚠ Build directory not found. Building project..." -ForegroundColor Yellow
    
    # Try to build the project
    Write-Host "Installing dependencies..." -ForegroundColor Blue
    npm install
    
    Write-Host "Building Angular application..." -ForegroundColor Blue
    npm run build
    
    if (Test-Path "dist/namthaja/browser") {
        Write-Host "✓ Build completed successfully!" -ForegroundColor Green
    } else {
        Write-Host "✗ Build failed" -ForegroundColor Red
        exit 1
    }
}

# Check Google Cloud CLI
Write-Host "Checking Google Cloud CLI..." -ForegroundColor Blue
try {
    gcloud version | Out-Null
    Write-Host "✓ Google Cloud CLI is installed" -ForegroundColor Green
    
    # Check authentication
    $authStatus = gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>$null
    if ($authStatus) {
        Write-Host "✓ Authenticated with Google Cloud: $authStatus" -ForegroundColor Green
    } else {
        Write-Host "⚠ Not authenticated. Run: gcloud auth login" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠ Google Cloud CLI not installed" -ForegroundColor Yellow
    Write-Host "  Run: .\install-gcloud-windows.ps1" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Deployment Readiness Summary" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

if (Test-Path "dist/namthaja/browser/index.html") {
    Write-Host "✓ Your Angular app is ready for deployment!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Blue
    Write-Host "1. Install Google Cloud CLI (if not installed): .\install-gcloud-windows.ps1" -ForegroundColor White
    Write-Host "2. Authenticate: gcloud auth login" -ForegroundColor White
    Write-Host "3. Deploy: .\deploy-to-gcp.ps1" -ForegroundColor White
} else {
    Write-Host "✗ Your project needs to be built first" -ForegroundColor Red
    Write-Host "Run: npm run build" -ForegroundColor Yellow
}

