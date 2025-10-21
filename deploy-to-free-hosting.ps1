# Free Hosting Deployment Script for Namthaja Website
# This script provides alternatives to Google Cloud when billing is not enabled

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Namthaja Free Hosting Options        " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Since Google Cloud requires billing, here are free alternatives:" -ForegroundColor Blue
Write-Host ""

# Check if build exists
if (Test-Path "dist/namthaja/browser/index.html") {
    Write-Host "✓ Your Angular app is built and ready!" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "Free Hosting Options:" -ForegroundColor Yellow
    Write-Host "1. GitHub Pages (Free)" -ForegroundColor White
    Write-Host "2. Netlify (Free tier)" -ForegroundColor White
    Write-Host "3. Vercel (Free tier)" -ForegroundColor White
    Write-Host "4. Firebase Hosting (Free tier)" -ForegroundColor White
    Write-Host ""
    
    $choice = Read-Host "Choose hosting option (1-4) or press Enter to see detailed instructions"
    
    switch ($choice) {
        "1" {
            Write-Host ""
            Write-Host "GitHub Pages Deployment:" -ForegroundColor Green
            Write-Host "1. Create a new repository on GitHub" -ForegroundColor White
            Write-Host "2. Upload the contents of 'dist/namthaja/browser' folder" -ForegroundColor White
            Write-Host "3. Enable GitHub Pages in repository settings" -ForegroundColor White
            Write-Host "4. Your site will be available at: https://yourusername.github.io/repository-name" -ForegroundColor White
            Write-Host ""
            Write-Host "Build folder location: $((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
        }
        "2" {
            Write-Host ""
            Write-Host "Netlify Deployment:" -ForegroundColor Green
            Write-Host "1. Go to https://netlify.com" -ForegroundColor White
            Write-Host "2. Sign up for free" -ForegroundColor White
            Write-Host "3. Drag and drop the 'dist/namthaja/browser' folder" -ForegroundColor White
            Write-Host "4. Your site will be deployed instantly with a custom URL" -ForegroundColor White
            Write-Host ""
            Write-Host "Build folder location: $((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
        }
        "3" {
            Write-Host ""
            Write-Host "Vercel Deployment:" -ForegroundColor Green
            Write-Host "1. Go to https://vercel.com" -ForegroundColor White
            Write-Host "2. Sign up for free" -ForegroundColor White
            Write-Host "3. Import your project or upload the 'dist/namthaja/browser' folder" -ForegroundColor White
            Write-Host "4. Your site will be deployed with a custom URL" -ForegroundColor White
            Write-Host ""
            Write-Host "Build folder location: $((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
        }
        "4" {
            Write-Host ""
            Write-Host "Firebase Hosting (Free tier):" -ForegroundColor Green
            Write-Host "1. Go to https://console.firebase.google.com" -ForegroundColor White
            Write-Host "2. Create a new project" -ForegroundColor White
            Write-Host "3. Install Firebase CLI: npm install -g firebase-tools" -ForegroundColor White
            Write-Host "4. Run: firebase init hosting" -ForegroundColor White
            Write-Host "5. Deploy: firebase deploy" -ForegroundColor White
            Write-Host ""
            Write-Host "Build folder location: $((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
        }
        default {
            Write-Host ""
            Write-Host "Detailed Instructions for All Options:" -ForegroundColor Green
            Write-Host ""
            Write-Host "Your built website files are located at:" -ForegroundColor Blue
            Write-Host "$((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
            Write-Host ""
            Write-Host "This folder contains:" -ForegroundColor Blue
            Get-ChildItem "dist/namthaja/browser" | ForEach-Object { Write-Host "  - $($_.Name)" -ForegroundColor White }
            Write-Host ""
            Write-Host "You can upload this entire folder to any of the hosting services above." -ForegroundColor Green
        }
    }
    
    Write-Host ""
    Write-Host "Alternative: Enable Google Cloud Billing" -ForegroundColor Yellow
    Write-Host "If you want to use Google Cloud:" -ForegroundColor White
    Write-Host "1. Go to: https://console.cloud.google.com/billing" -ForegroundColor White
    Write-Host "2. Select project: namthaja-website" -ForegroundColor White
    Write-Host "3. Add billing account (get $300 free credits)" -ForegroundColor White
    Write-Host "4. Then run: .\deploy-to-gcp.ps1" -ForegroundColor White
    
} else {
    Write-Host "✗ Build directory not found. Please run 'npm run build' first." -ForegroundColor Red
}
