# Namthaja Website - Google Cloud Deployment

This repository contains deployment scripts for the Namthaja Angular website to Google Cloud Platform, optimized for the Saudi Arabia region.

## Quick Start

### Prerequisites
1. **Google Cloud CLI** - [Install here](https://cloud.google.com/sdk/docs/install)
2. **Node.js 18+** - For building the Angular app
3. **Google Cloud Account** - With billing enabled

### Windows (PowerShell)
```powershell
# 1. Setup Google Cloud (run once)
.\setup-gcp.ps1

# 2. Deploy your application
.\deploy-to-gcp.ps1

# Or deploy with specific method
.\deploy-to-gcp.ps1 -DeploymentMethod 1  # Cloud Storage
.\deploy-to-gcp.ps1 -DeploymentMethod 2  # Cloud Run
.\deploy-to-gcp.ps1 -DeploymentMethod 3  # App Engine
```

### Linux/Mac (Bash)
```bash
# 1. Setup Google Cloud (run once)
chmod +x setup-gcp.sh
./setup-gcp.sh

# 2. Deploy your application
chmod +x deploy-to-gcp.sh
./deploy-to-gcp.sh
```

## Deployment Options

| Method | Best For | Cost | URL Format |
|--------|----------|------|------------|
| **Cloud Storage** | Static sites (Recommended) | Very Low | `https://storage.googleapis.com/namthaja-website-static-assets` |
| **Cloud Run** | Containerized apps | Pay-per-use | `https://namthaja-website-[hash]-uc.a.run.app` |
| **App Engine** | Traditional PaaS | Fixed pricing | `https://namthaja-website.appspot.com` |

## Configuration

- **Project ID**: `namthaja-website`
- **Region**: `me-west1` (Saudi Arabia)
- **Service Name**: `namthaja-website`

## Files Created

- `deploy-to-gcp.sh` - Linux/Mac deployment script
- `deploy-to-gcp.ps1` - Windows PowerShell deployment script
- `setup-gcp.sh` - Linux/Mac setup script
- `setup-gcp.ps1` - Windows PowerShell setup script
- `app.yaml` - App Engine configuration
- `DEPLOYMENT_GUIDE.md` - Detailed deployment guide

## Troubleshooting

### Common Issues

1. **Authentication Error**
   ```bash
   gcloud auth login
   ```

2. **Project Not Found**
   ```bash
   gcloud projects create namthaja-website --name="Namthaja Website"
   ```

3. **Billing Not Enabled**
   - Go to [Google Cloud Console](https://console.cloud.google.com/billing)
   - Link a billing account to your project

4. **Build Failures**
   ```bash
   npm install
   npm run build
   ```

### Support

- **Google Cloud Console**: https://console.cloud.google.com
- **Documentation**: See `DEPLOYMENT_GUIDE.md` for detailed instructions
- **Logs**: Available in Cloud Console under respective services

## Cost Estimation

### Cloud Storage (Recommended)
- Storage: ~$0.02/GB/month
- Bandwidth: ~$0.12/GB
- Operations: ~$0.05/10,000 operations

### Cloud Run
- CPU: ~$0.00002400/vCPU-second
- Memory: ~$0.00000250/GB-second
- Requests: First 2M requests free

### App Engine
- Instance Hours: ~$0.05/hour (F1 instance)
- Bandwidth: ~$0.12/GB

---

**Ready to deploy?** Run the setup script first, then the deployment script!
