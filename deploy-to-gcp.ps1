# Namthaja Website Deployment Script for Google Cloud Platform (PowerShell Version)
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
    $activeAccount = gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>$null
    if (-not $activeAccount) {
        Write-Warning "You are not authenticated with Google Cloud. Please run:"
        Write-Host "gcloud auth login"
        return $false
    }
    Write-Success "User is authenticated with Google Cloud"
    return $true
}

# Function to set the project
function Set-Project {
    Write-Status "Setting project to $PROJECT_ID"
    gcloud config set project $PROJECT_ID
    Write-Success "Project set to $PROJECT_ID"
}

# Function to enable required APIs
function Enable-Apis {
    Write-Status "Enabling required Google Cloud APIs..."
    gcloud services enable cloudbuild.googleapis.com
    gcloud services enable run.googleapis.com
    gcloud services enable storage.googleapis.com
    gcloud services enable appengine.googleapis.com
    Write-Success "Required APIs enabled"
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

# Function to deploy to Cloud Storage (Static Website Hosting)
function Deploy-ToStorage {
    Write-Status "Deploying to Google Cloud Storage..."
    
    # Create bucket if it doesn't exist
    $bucketExists = gsutil ls "gs://$BUCKET_NAME" 2>$null
    if (-not $bucketExists) {
        Write-Status "Creating storage bucket: $BUCKET_NAME"
        gsutil mb -l $REGION "gs://$BUCKET_NAME"
        Write-Success "Bucket created: $BUCKET_NAME"
    } else {
        Write-Status "Bucket already exists: $BUCKET_NAME"
    }
    
    # Configure bucket for static website hosting
    Write-Status "Configuring bucket for static website hosting..."
    gsutil web set -m index.html -e index.html "gs://$BUCKET_NAME"
    
    # Upload files to bucket
    Write-Status "Uploading files to bucket..."
    gsutil -m cp -r "dist/namthaja/browser/*" "gs://$BUCKET_NAME/"
    
    # Set public read permissions
    Write-Status "Setting public read permissions..."
    gsutil iam ch allUsers:objectViewer "gs://$BUCKET_NAME"
    
    # Get the website URL
    $WEBSITE_URL = "https://storage.googleapis.com/$BUCKET_NAME"
    Write-Success "Website deployed to: $WEBSITE_URL"
    
    # Display custom domain instructions if provided
    if ($DOMAIN_NAME) {
        Write-Status "To use your custom domain ($DOMAIN_NAME), you'll need to:"
        Write-Host "1. Create a CNAME record pointing to c.storage.googleapis.com"
        Write-Host "2. Configure the bucket for your domain"
        Write-Host "3. Run: gsutil web set -m index.html -e index.html gs://$BUCKET_NAME"
    }
}

# Function to deploy to Cloud Run
function Deploy-ToCloudRun {
    Write-Status "Deploying to Google Cloud Run..."
    
    # Create a simple Dockerfile for Cloud Run
    $dockerfileContent = @"
FROM nginx:alpine
COPY dist/namthaja/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
"@
    $dockerfileContent | Out-File -FilePath "Dockerfile" -Encoding UTF8

    # Create nginx configuration
    $nginxContent = @"
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;
    
    server {
        listen 8080;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;
        
        location / {
            try_files \$uri \$uri/ /index.html;
        }
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
"@
    $nginxContent | Out-File -FilePath "nginx.conf" -Encoding UTF8

    # Build and deploy to Cloud Run
    Write-Status "Building and deploying to Cloud Run..."
    gcloud run deploy $SERVICE_NAME `
        --source . `
        --platform managed `
        --region $REGION `
        --allow-unauthenticated `
        --port 8080 `
        --memory 512Mi `
        --cpu 1 `
        --max-instances 10

    # Get the service URL
    $SERVICE_URL = gcloud run services describe $SERVICE_NAME --region=$REGION --format="value(status.url)"
    Write-Success "Service deployed to: $SERVICE_URL"
    
    # Clean up temporary files
    Remove-Item "Dockerfile" -ErrorAction SilentlyContinue
    Remove-Item "nginx.conf" -ErrorAction SilentlyContinue
}

# Function to deploy to App Engine
function Deploy-ToAppEngine {
    Write-Status "Deploying to Google App Engine..."
    
    # Create app.yaml if it doesn't exist
    if (-not (Test-Path "app.yaml")) {
        Write-Status "Creating app.yaml configuration..."
        $appYamlContent = @"
runtime: nodejs18
service: default
instance_class: F1
automatic_scaling:
  min_instances: 0
  max_instances: 10
  target_cpu_utilization: 0.6
env_variables:
  NODE_ENV: production
handlers:
- url: /
  static_files: dist/namthaja/browser/index.html
  upload: dist/namthaja/browser/index.html
- url: /(.*)
  static_files: dist/namthaja/browser/\1
  upload: dist/namthaja/browser/(.*)
"@
        $appYamlContent | Out-File -FilePath "app.yaml" -Encoding UTF8
    }
    
    # Deploy to App Engine
    gcloud app deploy app.yaml --quiet
    
    # Get the app URL
    $APP_URL = gcloud app browse --no-launch-browser
    Write-Success "App deployed to: $APP_URL"
}

# Function to show deployment options
function Show-Options {
    Write-Host "Deployment Options:" -ForegroundColor $BLUE
    Write-Host "1. Google Cloud Storage (Static Website Hosting) - Recommended for static sites"
    Write-Host "2. Google Cloud Run - Good for containerized apps with custom server logic"
    Write-Host "3. Google App Engine - Traditional PaaS option"
    Write-Host ""
    Write-Host "Choose deployment method (1-3):"
}

# Main deployment function
function Main {
    Write-Host "========================================" -ForegroundColor $GREEN
    Write-Host "  Namthaja Website Deployment Script  " -ForegroundColor $GREEN
    Write-Host "========================================" -ForegroundColor $GREEN
    Write-Host ""
    
    # Pre-deployment checks
    if (-not (Test-Gcloud)) { exit 1 }
    if (-not (Test-Auth)) { exit 1 }
    Set-Project
    Enable-Apis
    
    # Build the application
    Build-App
    
    # Show deployment options
    Show-Options
    $choice = Read-Host "Enter your choice (1-3)"
    
    switch ($choice) {
        "1" { Deploy-ToStorage }
        "2" { Deploy-ToCloudRun }
        "3" { Deploy-ToAppEngine }
        default {
            Write-Error "Invalid choice. Please run the script again and choose 1, 2, or 3."
            exit 1
        }
    }
    
    Write-Host ""
    Write-Success "Deployment completed successfully!"
    Write-Status "Your Angular application is now live on Google Cloud Platform"
    Write-Status "Region: $REGION (Saudi Arabia)"
    Write-Status "Project: $PROJECT_ID"
}

# Run main function
Main