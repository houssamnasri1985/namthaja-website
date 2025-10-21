# Google Cloud Platform Setup Script for Namthaja Website (PowerShell)
# This script helps set up the initial GCP configuration

param(
    [switch]$SkipBillingCheck
)

$PROJECT_ID = "namthaja-website"
$REGION = "me-west1"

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
Write-Host "  Google Cloud Platform Setup Script   " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if gcloud is installed
try {
    $null = gcloud version
    Write-Success "Google Cloud CLI is installed"
}
catch {
    Write-Error "Google Cloud CLI is not installed."
    Write-Host ""
    Write-Host "Please install it from: https://cloud.google.com/sdk/docs/install" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "For Windows, you can also run this PowerShell command as Administrator:" -ForegroundColor Yellow
    Write-Host '(New-Object Net.WebClient).DownloadFile("https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe", "$env:Temp\GoogleCloudSDKInstaller.exe")' -ForegroundColor Cyan
    Write-Host '& $env:Temp\GoogleCloudSDKInstaller.exe' -ForegroundColor Cyan
    exit 1
}

# Authenticate user
Write-Status "Authenticating with Google Cloud..."
gcloud auth login

# Create project if it doesn't exist
Write-Status "Creating project: $PROJECT_ID"
try {
    $null = gcloud projects describe $PROJECT_ID 2>$null
    Write-Warning "Project $PROJECT_ID already exists"
}
catch {
    gcloud projects create $PROJECT_ID --name="Namthaja Website"
    Write-Success "Project created: $PROJECT_ID"
}

# Set the project
Write-Status "Setting active project to $PROJECT_ID"
gcloud config set project $PROJECT_ID

# Enable billing check
if (-not $SkipBillingCheck) {
    Write-Warning "IMPORTANT: You need to enable billing for this project:"
    Write-Host "1. Go to: https://console.cloud.google.com/billing" -ForegroundColor Cyan
    Write-Host "2. Select project: $PROJECT_ID" -ForegroundColor Cyan
    Write-Host "3. Link a billing account" -ForegroundColor Cyan
    Write-Host ""
    
    Read-Host "Press Enter after you have enabled billing"
}

# Enable required APIs
Write-Status "Enabling required Google Cloud APIs..."
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable storage.googleapis.com
gcloud services enable appengine.googleapis.com
Write-Success "Required APIs enabled"

# Set default region
Write-Status "Setting default region to $REGION"
gcloud config set compute/region $REGION

# Display project information
Write-Host ""
Write-Success "Setup completed successfully!"
Write-Host ""
Write-Status "Project Information:"
Write-Host "  Project ID: $PROJECT_ID" -ForegroundColor White
Write-Host "  Region: $REGION" -ForegroundColor White
Write-Host "  APIs Enabled: Cloud Build, Cloud Run, Cloud Storage, App Engine" -ForegroundColor White
Write-Host ""
Write-Status "Next steps:"
Write-Host "1. Run the deployment script: .\deploy-to-gcp.ps1" -ForegroundColor Cyan
Write-Host "2. Or for Linux/Mac: ./deploy-to-gcp.sh" -ForegroundColor Cyan
Write-Host ""
Write-Status "Your Angular application is ready to be deployed!"
