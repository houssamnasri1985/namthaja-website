# Google Cloud CLI Installation Script for Windows
# This script will download and install Google Cloud CLI

Write-Host "Installing Google Cloud CLI for Windows..." -ForegroundColor Green

# Check if gcloud is already installed
try {
    gcloud version | Out-Null
    Write-Host "Google Cloud CLI is already installed!" -ForegroundColor Green
    Write-Host "You can now run: .\deploy-to-gcp.ps1" -ForegroundColor Blue
    exit 0
} catch {
    Write-Host "Google Cloud CLI not found. Installing..." -ForegroundColor Yellow
}

# Create temp directory
$tempDir = "$env:TEMP\gcloud-install"
if (-not (Test-Path $tempDir)) {
    New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
}

# Download Google Cloud CLI installer
$installerUrl = "https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe"
$installerPath = "$tempDir\GoogleCloudSDKInstaller.exe"

Write-Host "Downloading Google Cloud CLI installer..." -ForegroundColor Blue
try {
    Invoke-WebRequest -Uri $installerUrl -OutFile $installerPath -UseBasicParsing
    Write-Host "Download completed!" -ForegroundColor Green
} catch {
    Write-Host "Download failed. Please install manually from:" -ForegroundColor Red
    Write-Host "https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
    exit 1
}

# Run the installer
Write-Host "Starting installation..." -ForegroundColor Blue
Write-Host "Please follow the installation wizard and complete the setup." -ForegroundColor Yellow

try {
    Start-Process -FilePath $installerPath -Wait
    Write-Host "Installation completed!" -ForegroundColor Green
} catch {
    Write-Host "Installation failed. Please run the installer manually." -ForegroundColor Red
    Write-Host "Installer location: $installerPath" -ForegroundColor Yellow
    exit 1
}

# Clean up
Remove-Item $installerPath -Force -ErrorAction SilentlyContinue

# Test installation
Write-Host "Testing installation..." -ForegroundColor Blue
try {
    gcloud version | Out-Null
    Write-Host "Google Cloud CLI installed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Blue
    Write-Host "1. Run: gcloud auth login" -ForegroundColor White
    Write-Host "2. Run: .\deploy-to-gcp.ps1" -ForegroundColor White
} catch {
    Write-Host "Installation may not be complete. Please restart your terminal and try again." -ForegroundColor Yellow
    Write-Host "If issues persist, install manually from: https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
}

