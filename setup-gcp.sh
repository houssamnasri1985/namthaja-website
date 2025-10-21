#!/bin/bash

# Google Cloud Platform Setup Script for Namthaja Website
# This script helps set up the initial GCP configuration

set -e

PROJECT_ID="namthaja-website"
REGION="me-west1"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Google Cloud Platform Setup Script  ${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    print_error "Google Cloud CLI is not installed."
    echo ""
    echo "Please install it from: https://cloud.google.com/sdk/docs/install"
    echo ""
    echo "For Windows, you can also run this PowerShell command as Administrator:"
    echo "(New-Object Net.WebClient).DownloadFile(\"https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe\", \"\$env:Temp\GoogleCloudSDKInstaller.exe\")"
    echo "& \$env:Temp\GoogleCloudSDKInstaller.exe"
    exit 1
fi

print_success "Google Cloud CLI is installed"

# Authenticate user
print_status "Authenticating with Google Cloud..."
gcloud auth login

# Create project if it doesn't exist
print_status "Creating project: $PROJECT_ID"
if gcloud projects describe $PROJECT_ID &> /dev/null; then
    print_warning "Project $PROJECT_ID already exists"
else
    gcloud projects create $PROJECT_ID --name="Namthaja Website"
    print_success "Project created: $PROJECT_ID"
fi

# Set the project
print_status "Setting active project to $PROJECT_ID"
gcloud config set project $PROJECT_ID

# Enable billing (user needs to do this manually)
print_warning "IMPORTANT: You need to enable billing for this project:"
echo "1. Go to: https://console.cloud.google.com/billing"
echo "2. Select project: $PROJECT_ID"
echo "3. Link a billing account"
echo ""

read -p "Press Enter after you have enabled billing..."

# Enable required APIs
print_status "Enabling required Google Cloud APIs..."
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable storage.googleapis.com
gcloud services enable appengine.googleapis.com
print_success "Required APIs enabled"

# Set default region
print_status "Setting default region to $REGION"
gcloud config set compute/region $REGION

# Display project information
echo ""
print_success "Setup completed successfully!"
echo ""
print_status "Project Information:"
echo "  Project ID: $PROJECT_ID"
echo "  Region: $REGION"
echo "  APIs Enabled: Cloud Build, Cloud Run, Cloud Storage, App Engine"
echo ""
print_status "Next steps:"
echo "1. Run the deployment script: ./deploy-to-gcp.sh"
echo "2. Or for Windows: .\deploy-to-gcp.ps1"
echo ""
print_status "Your Angular application is ready to be deployed!"
