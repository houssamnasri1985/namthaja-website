# Namthaja Website Deployment Script for Google Cloud Platform (No Billing Version)
# Project ID: namthaja-website
# Region: Saudi Arabia (me-west1)

# Configuration
$PROJECT_ID = "namthaja-website"
$REGION = "me-west1"  # Saudi Arabia region
$SERVICE_NAME = "namthaja-website"
$BUCKET_NAME = "$PROJECT_ID-static-assets"
$DOMAIN_NAME = ""  # Add your custom domain here if you have one

# Colors for output
$RED = "Red"
$GREEN = "Green"
$YELLOW = "Yellow"
$BLUE = "Blue"

# Function to print colored output
function Write-Status {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor $BLUE
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor $GREEN
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor $YELLOW
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor $RED
}

# Function to check if gcloud is installed
function Test-Gcloud {
    try {
        gcloud version | Out-Null
        Write-Success "Google Cloud CLI is installed"
        return $true
    }
    catch {
        Write-Error "Google Cloud CLI is not installed. Please install it first:"
        Write-Host "https://cloud.google.com/sdk/docs/install"
        return $false
    }
}

# Function to check if user is authenticated
function Test-Auth {
    try {
        $activeAccount = gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>$null
        if (-not $activeAccount) {
            Write-Warning "You are not authenticated with Google Cloud. Please run:"
            Write-Host "gcloud auth login"
            return $false
        }
        Write-Success "User is authenticated with Google Cloud"
        return $true
    }
    catch {
        Write-Warning "You are not authenticated with Google Cloud. Please run:"
        Write-Host "gcloud auth login"
        return $false
    }
}

# Function to set the project
function Set-Project {
    Write-Status "Setting project to $PROJECT_ID"
    gcloud config set project $PROJECT_ID
    Write-Success "Project set to $PROJECT_ID"
}

# Function to build the Angular application
function Build-App {
    Write-Status "Building Angular application for production..."
    
    # Install dependencies if node_modules doesn't exist
    if (-not (Test-Path "node_modules")) {
        Write-Status "Installing dependencies..."
        npm install
    }
    
    # Build the application
    npm run build
    
    if ($LASTEXITCODE -eq 0) {
        Write-Success "Angular application built successfully"
    } else {
        Write-Error "Build failed"
        exit 1
    }
}

# Function to deploy to Cloud Storage (Static Website Hosting) - No Billing Version
function Deploy-ToStorage {
    Write-Status "Deploying to Google Cloud Storage (attempting without billing)..."
    
    # Try to create bucket directly
    Write-Status "Attempting to create storage bucket: $BUCKET_NAME"
    try {
        gcloud storage buckets create "gs://$BUCKET_NAME" --location=$REGION
        Write-Success "Bucket created: $BUCKET_NAME"
    }
    catch {
        Write-Warning "Could not create bucket. This might require billing. Trying alternative approach..."
        
        # Try with gsutil
        try {
            gsutil mb -l $REGION "gs://$BUCKET_NAME"
            Write-Success "Bucket created with gsutil: $BUCKET_NAME"
        }
        catch {
            Write-Error "Cannot create bucket without billing enabled."
            Write-Host "Please enable billing at: https://console.cloud.google.com/billing" -ForegroundColor Yellow
            Write-Host "Or use free hosting alternatives:" -ForegroundColor Yellow
            Write-Host "1. GitHub Pages" -ForegroundColor White
            Write-Host "2. Netlify" -ForegroundColor White
            Write-Host "3. Vercel" -ForegroundColor White
            Write-Host ""
            Write-Host "Your built files are ready at: dist/namthaja/browser/" -ForegroundColor Cyan
            return
        }
    }
    
    # Configure bucket for static website hosting
    Write-Status "Configuring bucket for static website hosting..."
    try {
        gsutil web set -m index.html -e index.html "gs://$BUCKET_NAME"
        Write-Success "Bucket configured for static hosting"
    }
    catch {
        Write-Warning "Could not configure bucket for web hosting"
    }
    
    # Upload files to bucket
    Write-Status "Uploading files to bucket..."
    try {
        gcloud storage cp -r "dist/namthaja/browser/*" "gs://$BUCKET_NAME/"
        Write-Success "Files uploaded successfully"
    }
    catch {
        Write-Warning "Could not upload files with gcloud storage. Trying gsutil..."
        try {
            gsutil -m cp -r "dist/namthaja/browser/*" "gs://$BUCKET_NAME/"
            Write-Success "Files uploaded with gsutil"
        }
        catch {
            Write-Error "Could not upload files"
            return
        }
    }
    
    # Set public read permissions
    Write-Status "Setting public read permissions..."
    try {
        gsutil iam ch allUsers:objectViewer "gs://$BUCKET_NAME"
        Write-Success "Public permissions set"
    }
    catch {
        Write-Warning "Could not set public permissions"
    }
    
    # Get the website URL
    $WEBSITE_URL = "https://storage.googleapis.com/$BUCKET_NAME"
    Write-Success "Website deployed to: $WEBSITE_URL"
    Write-Host ""
    Write-Host "🎉 Your Namthaja website is now live!" -ForegroundColor Green
    Write-Host "URL: $WEBSITE_URL" -ForegroundColor Cyan
    Write-Host ""
    
    # Display custom domain instructions if provided
    if ($DOMAIN_NAME) {
        Write-Status "To use your custom domain ($DOMAIN_NAME), you'll need to:"
        Write-Host "1. Create a CNAME record pointing to c.storage.googleapis.com"
        Write-Host "2. Configure the bucket for your domain"
        Write-Host "3. Run: gsutil web set -m index.html -e index.html gs://$BUCKET_NAME"
    }
}

# Function to show deployment options
function Show-Options {
    Write-Host "Deployment Options:" -ForegroundColor $BLUE
    Write-Host "1. Google Cloud Storage (Static Website Hosting) - Attempting without billing" -ForegroundColor White
    Write-Host ""
    Write-Host "Note: This script will attempt to deploy without enabling billing APIs." -ForegroundColor Yellow
    Write-Host "If it fails, you may need to enable billing or use free alternatives." -ForegroundColor Yellow
    Write-Host ""
}

# Main deployment function
function Main {
    Write-Host "========================================" -ForegroundColor $GREEN
    Write-Host "  Namthaja Website Deployment Script  " -ForegroundColor $GREEN
    Write-Host "  (No Billing Version)                " -ForegroundColor $GREEN
    Write-Host "========================================" -ForegroundColor $GREEN
    Write-Host ""
    
    # Pre-deployment checks
    if (-not (Test-Gcloud)) { exit 1 }
    if (-not (Test-Auth)) { exit 1 }
    Set-Project
    
    # Build the application
    Build-App
    
    # Show deployment options
    Show-Options
    Write-Host "Attempting Google Cloud Storage deployment..." -ForegroundColor Blue
    Deploy-ToStorage
    
    Write-Host ""
    Write-Status "Deployment attempt completed!"
    Write-Status "Region: $REGION (Saudi Arabia)"
    Write-Status "Project: $PROJECT_ID"
}

# Run main function
Main
