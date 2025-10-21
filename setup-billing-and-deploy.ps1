# Setup Billing and Deploy to Google Cloud Storage

Write-Host "========================================" -ForegroundColor Green
Write-Host "  Google Cloud Billing Setup & Deploy  " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "To deploy to Google Cloud Storage, you need to enable billing first." -ForegroundColor Blue
Write-Host ""

Write-Host "Step 1: Enable Billing" -ForegroundColor Yellow
Write-Host "1. Open this link: https://console.cloud.google.com/billing" -ForegroundColor White
Write-Host "2. Select your project: namthaja-website" -ForegroundColor White
Write-Host "3. Click 'Link a billing account'" -ForegroundColor White
Write-Host "4. Add a credit card (you get $300 free credits!)" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Have you enabled billing? (y/n)"

if ($continue -eq "y" -or $continue -eq "Y") {
    Write-Host ""
    Write-Host "Great! Now let's deploy to Google Cloud Storage..." -ForegroundColor Green
    
    # Try to create bucket and deploy
    Write-Host "Creating storage bucket..." -ForegroundColor Blue
    try {
        gcloud storage buckets create gs://namthaja-website-static-assets --location=me-west1
        Write-Host "✓ Bucket created successfully!" -ForegroundColor Green
        
        Write-Host "Configuring bucket for static website hosting..." -ForegroundColor Blue
        gsutil web set -m index.html -e index.html gs://namthaja-website-static-assets
        
        Write-Host "Uploading files..." -ForegroundColor Blue
        gcloud storage cp -r "dist/namthaja/browser/*" gs://namthaja-website-static-assets/
        
        Write-Host "Setting public permissions..." -ForegroundColor Blue
        gsutil iam ch allUsers:objectViewer gs://namthaja-website-static-assets
        
        $websiteUrl = "https://storage.googleapis.com/namthaja-website-static-assets"
        Write-Host ""
        Write-Host "🎉 SUCCESS! Your website is now live at:" -ForegroundColor Green
        Write-Host $websiteUrl -ForegroundColor Cyan
        Write-Host ""
        Write-Host "You can also run the full deployment script:" -ForegroundColor Blue
        Write-Host ".\deploy-to-gcp.ps1" -ForegroundColor White
        
    } catch {
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
        Write-Host ""
        Write-Host "Let's try the full deployment script instead..." -ForegroundColor Yellow
        Write-Host "Running: .\deploy-to-gcp.ps1" -ForegroundColor Blue
        
        # Run the full deployment script
        echo "1" | .\deploy-to-gcp.ps1
    }
} else {
    Write-Host ""
    Write-Host "No problem! Here are your options:" -ForegroundColor Blue
    Write-Host ""
    Write-Host "1. Enable billing later and run: .\deploy-to-gcp.ps1" -ForegroundColor White
    Write-Host "2. Use free hosting: .\deploy-to-free-hosting.ps1" -ForegroundColor White
    Write-Host "3. Your built files are ready at: dist/namthaja/browser/" -ForegroundColor White
}

Write-Host ""
Write-Host "Build location: $((Get-Location).Path)\dist\namthaja\browser" -ForegroundColor Cyan
