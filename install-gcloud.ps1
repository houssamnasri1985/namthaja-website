# Google Cloud CLI Installation Script for Windows
# This script downloads and installs Google Cloud CLI

param(
    [switch]$Silent,
    [switch]$SkipVerification
)

# Function to print colored output
function Write-Status {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Google Cloud CLI Installation Script " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if gcloud is already installed
try {
    $version = gcloud version 2>$null
    if ($version) {
        Write-Warning "Google Cloud CLI is already installed!"
        Write-Host "Current version:" -ForegroundColor White
        gcloud version --format="table(version,installation.sdk.version)"
        Write-Host ""
        $update = Read-Host "Would you like to update to the latest version? (y/n)"
        if ($update -eq "y" -or $update -eq "Y") {
            Write-Status "Updating Google Cloud CLI..."
            gcloud components update --quiet
            Write-Success "Google Cloud CLI updated successfully!"
        }
        exit 0
    }
}
catch {
    # gcloud not found, continue with installation
}

Write-Status "Starting Google Cloud CLI installation..."

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")

if (-not $isAdmin) {
    Write-Warning "This script should be run as Administrator for best results."
    Write-Host "Right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y" -and $continue -ne "Y") {
        exit 1
    }
}

# Download URL for Google Cloud CLI installer
$installerUrl = "https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe"
$tempPath = "$env:TEMP\GoogleCloudSDKInstaller.exe"

Write-Status "Downloading Google Cloud CLI installer..."
Write-Host "URL: $installerUrl" -ForegroundColor Gray

try {
    # Download the installer
    $webClient = New-Object System.Net.WebClient
    $webClient.DownloadFile($installerUrl, $tempPath)
    Write-Success "Download completed!"
}
catch {
    Write-Error "Failed to download Google Cloud CLI installer."
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Alternative installation methods:" -ForegroundColor Yellow
    Write-Host "1. Manual download: https://cloud.google.com/sdk/docs/install" -ForegroundColor Cyan
    Write-Host "2. Using Chocolatey: choco install gcloudsdk" -ForegroundColor Cyan
    Write-Host "3. Using Scoop: scoop install gcloud" -ForegroundColor Cyan
    exit 1
}

# Verify download
if (-not (Test-Path $tempPath)) {
    Write-Error "Installer file not found after download."
    exit 1
}

$fileSize = (Get-Item $tempPath).Length
Write-Status "Downloaded file size: $([math]::Round($fileSize / 1MB, 2)) MB"

# Run the installer
Write-Status "Starting Google Cloud CLI installation..."
Write-Host "This may take a few minutes..." -ForegroundColor Yellow

try {
    if ($Silent) {
        # Silent installation
        Start-Process -FilePath $tempPath -ArgumentList "/S" -Wait
    }
    else {
        # Interactive installation
        Start-Process -FilePath $tempPath -Wait
    }
    
    Write-Success "Google Cloud CLI installation completed!"
}
catch {
    Write-Error "Failed to run the installer."
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "You can manually run the installer from:" -ForegroundColor Yellow
    Write-Host $tempPath -ForegroundColor Cyan
    exit 1
}

# Clean up installer
try {
    Remove-Item $tempPath -Force
    Write-Status "Cleaned up installer file"
}
catch {
    Write-Warning "Could not clean up installer file: $tempPath"
}

# Verify installation
Write-Status "Verifying installation..."

# Refresh PATH environment variable
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

# Wait a moment for PATH to be updated
Start-Sleep -Seconds 2

try {
    $version = gcloud version 2>$null
    if ($version) {
        Write-Success "Google Cloud CLI installed successfully!"
        Write-Host ""
        Write-Host "Installed version:" -ForegroundColor White
        gcloud version --format="table(version,installation.sdk.version)"
        Write-Host ""
        
        # Initialize gcloud
        Write-Status "Initializing Google Cloud CLI..."
        Write-Host "You will be prompted to authenticate and select a project." -ForegroundColor Yellow
        Write-Host ""
        
        $init = Read-Host "Would you like to initialize gcloud now? (y/n)"
        if ($init -eq "y" -or $init -eq "Y") {
            gcloud init
            Write-Success "Google Cloud CLI initialized!"
        }
        else {
            Write-Host ""
            Write-Host "To initialize gcloud later, run:" -ForegroundColor Yellow
            Write-Host "gcloud init" -ForegroundColor Cyan
        }
        
        Write-Host ""
        Write-Success "Installation completed successfully!"
        Write-Host ""
        Write-Status "Next steps:"
        Write-Host "1. Run: gcloud init (if not done already)" -ForegroundColor Cyan
        Write-Host "2. Run: .\setup-gcp.ps1 (to set up your project)" -ForegroundColor Cyan
        Write-Host "3. Run: .\deploy-to-gcp.ps1 (to deploy your app)" -ForegroundColor Cyan
    }
    else {
        Write-Warning "Google Cloud CLI may not be properly installed."
        Write-Host "Please restart your PowerShell session and try running 'gcloud version'" -ForegroundColor Yellow
    }
}
catch {
    Write-Warning "Could not verify installation. Please restart PowerShell and run 'gcloud version'"
}

Write-Host ""
Write-Host "Installation script completed!" -ForegroundColor Green
