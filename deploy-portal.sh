#!/bin/bash

# Hakim Portal Deployment Script
# This script builds and deploys the Angular portal to Google Cloud Run

set -e  # Exit on any error

# Configuration
PROJECT_ID="namthaja-website-475704"
REGION="me-central1"
SERVICE_NAME="portal"
IMAGE_NAME="us-docker.pkg.dev/$PROJECT_ID/portal/$SERVICE_NAME"

echo "🚀 Starting Hakim Portal Deployment..."
echo "Project ID: $PROJECT_ID"
echo "Region: $REGION"
echo "Service: $SERVICE_NAME"

# Check if gcloud is installed and authenticated
if ! command -v gcloud &> /dev/null; then
    echo "❌ gcloud CLI is not installed. Please install it first."
    exit 1
fi

# Check if user is authenticated
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | grep -q .; then
    echo "❌ Not authenticated with gcloud. Please run 'gcloud auth login' first."
    exit 1
fi

# Set the project
echo "📋 Setting project to $PROJECT_ID..."
gcloud config set project $PROJECT_ID

# Check if nvm is available and use correct Node version
if command -v nvm &> /dev/null; then
    echo "📦 Using Node.js version from .nvmrc..."
    nvm use
elif [ -f .nvmrc ]; then
    echo "⚠️  nvm not found but .nvmrc exists. Please ensure you're using Node.js $(cat .nvmrc)"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build the application
echo "🔨 Building Angular application..."
npm run build

# Check if build was successful
if [ ! -d "dist/namthaja" ]; then
    echo "❌ Build failed. dist/namthaja directory not found."
    exit 1
fi

echo "✅ Build completed successfully!"

# Build and push using Cloud Build
echo "🔨 Building and pushing Docker image using Cloud Build..."
gcloud builds submit --tag $IMAGE_NAME:latest .

# Deploy to Cloud Run
echo "🚀 Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
    --image=$IMAGE_NAME:latest \
    --platform=managed \
    --region=$REGION \
    --allow-unauthenticated \
    --port=8080 \
    --memory=1Gi \
    --cpu=1 \
    --min-instances=0 \
    --max-instances=10 \
    --timeout=300 \
    --concurrency=80 \
    --set-env-vars="NODE_ENV=production"

# Get the service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region=$REGION --format="value(status.url)")

echo "✅ Deployment completed successfully!"
echo "🌐 Portal URL: $SERVICE_URL"
echo "🔍 Health check: $SERVICE_URL/health"

# Test the deployment
echo "🧪 Testing deployment..."
if curl -f "$SERVICE_URL/health" > /dev/null 2>&1; then
    echo "✅ Health check passed!"
else
    echo "⚠️  Health check failed. Please check the service logs."
fi

echo "🎉 Portal deployment completed!"
echo "📝 Next steps:"
echo "   1. Update proxy.conf.prod.json with actual service URLs"
echo "   2. Redeploy if needed"
echo "   3. Configure custom domain (optional)"
