#!/bin/bash

# Namthaja Website Deployment Script for Google Cloud Platform
# Project ID: namthaja-website-475704
# Region: Saudi Arabia (me-west1)

set -e  # Exit on any error

# Configuration
PROJECT_ID="namthaja-website-475704"
REGION="me-west1"  # Saudi Arabia region
SERVICE_NAME="namthaja-website"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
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

# Function to check if gcloud is installed
check_gcloud() {
    if ! command -v gcloud &> /dev/null; then
        print_error "Google Cloud CLI is not installed. Please install it first:"
        echo "https://cloud.google.com/sdk/docs/install"
        exit 1
    fi
    print_success "Google Cloud CLI is installed"
}

# Function to check if user is authenticated
check_auth() {
    if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | grep -q .; then
        print_warning "You are not authenticated with Google Cloud. Please run:"
        echo "gcloud auth login"
        exit 1
    fi
    print_success "User is authenticated with Google Cloud"
}

# Function to set the project
set_project() {
    print_status "Setting project to $PROJECT_ID"
    gcloud config set project $PROJECT_ID
    print_success "Project set to $PROJECT_ID"
}

# Function to enable required APIs
enable_apis() {
    print_status "Enabling required Google Cloud APIs..."
    gcloud services enable cloudbuild.googleapis.com
    gcloud services enable run.googleapis.com
    gcloud services enable appengine.googleapis.com
    print_success "Required APIs enabled"
}

# Function to build the Angular application
build_app() {
    print_status "Building Angular application for production..."

    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        print_status "Installing dependencies..."
        npm install
    fi

    # Build the application
    npm run build

    if [ $? -eq 0 ]; then
        print_success "Angular application built successfully"
    else
        print_error "Build failed"
        exit 1
    fi
}

# Function to deploy to Cloud Run
deploy_to_cloud_run() {
    print_status "Deploying to Google Cloud Run..."

    # Create a simple Dockerfile for Cloud Run
    cat > Dockerfile << EOF
FROM nginx:alpine
COPY dist/namthaja/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
EOF

    # Create nginx configuration
    cat > nginx.conf << EOF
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
EOF

    # Build and deploy to Cloud Run
    print_status "Building and deploying to Cloud Run..."
    gcloud run deploy $SERVICE_NAME \
        --source . \
        --platform managed \
        --region $REGION \
        --allow-unauthenticated \
        --port 8080 \
        --memory 512Mi \
        --cpu 1 \
        --max-instances 10

    # Get the service URL
    SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region=$REGION --format="value(status.url)")
    print_success "Service deployed to: $SERVICE_URL"

    # Clean up temporary files
    rm -f Dockerfile nginx.conf
}

# Function to deploy to App Engine
deploy_to_app_engine() {
    print_status "Deploying to Google App Engine..."

    # Create app.yaml if it doesn't exist
    if [ ! -f "app.yaml" ]; then
        print_status "Creating app.yaml configuration..."
        cat > app.yaml << EOF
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
EOF
    fi

    # Deploy to App Engine
    gcloud app deploy app.yaml --quiet

    # Get the app URL
    APP_URL=$(gcloud app browse --no-launch-browser)
    print_success "App deployed to: $APP_URL"
}

# Function to show deployment options
show_options() {
    echo -e "${BLUE}Deployment Options:${NC}"
    echo "1. Google Cloud Run - Good for containerized apps with custom server logic"
    echo "2. Google App Engine - Traditional PaaS option"
    echo ""
    echo "Choose deployment method (1-2):"
}

# Main deployment function
main() {
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  Namthaja Website Deployment Script  ${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""

    # Pre-deployment checks
    check_gcloud
    check_auth
    set_project
    enable_apis

    # Build the application
    build_app

    # Show deployment options
    show_options
    read -p "Enter your choice (1-2): " choice

    case $choice in
        1)
            deploy_to_cloud_run
            ;;
        2)
            deploy_to_app_engine
            ;;
        *)
            print_error "Invalid choice. Please run the script again and choose 1 or 2."
            exit 1
            ;;
    esac

    echo ""
    print_success "Deployment completed successfully!"
    print_status "Your Angular application is now live on Google Cloud Platform"
    print_status "Region: $REGION (Saudi Arabia)"
    print_status "Project: $PROJECT_ID"
}

# Run main function
main "$@"
