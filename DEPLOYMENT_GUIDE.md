# Namthaja Website - Google Cloud Platform Deployment Guide

## Prerequisites

1. **Install Google Cloud CLI**
   ```bash
   # Download and install from: https://cloud.google.com/sdk/docs/install
   # Or use package manager:
   # Windows (PowerShell as Administrator):
   (New-Object Net.WebClient).DownloadFile("https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe", "$env:Temp\GoogleCloudSDKInstaller.exe")
   & $env:Temp\GoogleCloudSDKInstaller.exe
   ```

2. **Authenticate with Google Cloud**
   ```bash
   gcloud auth login
   ```

3. **Create a new project (if not already created)**
   ```bash
   gcloud projects create namthaja-website --name="Namthaja Website"
   ```

## Deployment Options

The deployment script offers three options:

### 1. Google Cloud Storage (Recommended for Static Sites)
- **Best for**: Static Angular applications
- **Cost**: Very low (pay per storage and bandwidth)
- **Features**: CDN, global distribution, custom domains
- **URL**: `https://storage.googleapis.com/namthaja-website-static-assets`

### 2. Google Cloud Run
- **Best for**: Containerized applications with custom server logic
- **Cost**: Pay per request (can scale to zero)
- **Features**: Automatic scaling, custom domains, HTTPS
- **URL**: `https://namthaja-website-[hash]-uc.a.run.app`

### 3. Google App Engine
- **Best for**: Traditional PaaS deployment
- **Cost**: Fixed pricing with automatic scaling
- **Features**: Managed platform, easy deployment
- **URL**: `https://namthaja-website.appspot.com`

## Usage

1. **Make the script executable** (Linux/Mac):
   ```bash
   chmod +x deploy-to-gcp.sh
   ```

2. **Run the deployment script**:
   ```bash
   ./deploy-to-gcp.sh
   ```

3. **Follow the prompts** to choose your deployment method

## Configuration

### Project Settings
- **Project ID**: `namthaja-website`
- **Region**: `me-west1` (Saudi Arabia)
- **Service Name**: `namthaja-website`

### Custom Domain Setup

If you have a custom domain, update the `DOMAIN_NAME` variable in the script:

```bash
DOMAIN_NAME="your-domain.com"
```

Then configure DNS:
1. Create a CNAME record pointing to `c.storage.googleapis.com` (for Cloud Storage)
2. Or configure Cloud Run/App Engine custom domain mapping

## Post-Deployment

### Monitoring
- **Cloud Console**: https://console.cloud.google.com
- **Logs**: Available in Cloud Console under respective services
- **Monitoring**: Set up alerts for uptime and performance

### Security
- **HTTPS**: Automatically enabled for all deployment options
- **CORS**: Configure if needed for API calls
- **Firewall**: Set up Cloud Armor for DDoS protection

### Performance Optimization
- **CDN**: Cloud Storage automatically uses Google's CDN
- **Caching**: Static assets are cached for 1 year
- **Compression**: Enable gzip compression in nginx config (Cloud Run)

## Troubleshooting

### Common Issues

1. **Authentication Error**
   ```bash
   gcloud auth login
   gcloud config set project namthaja-website
   ```

2. **Build Failures**
   - Check Node.js version (requires Node 18+)
   - Run `npm install` manually
   - Check Angular CLI version compatibility

3. **Permission Errors**
   ```bash
   gcloud auth application-default login
   ```

4. **Region Issues**
   - Ensure `me-west1` region is available
   - Check billing is enabled for the project

### Useful Commands

```bash
# Check project status
gcloud config get-value project

# List services
gcloud run services list --region=me-west1

# View logs
gcloud logging read "resource.type=cloud_run_revision" --limit=50

# Update deployment
./deploy-to-gcp.sh
```

## Cost Estimation

### Cloud Storage (Recommended)
- **Storage**: ~$0.02/GB/month
- **Bandwidth**: ~$0.12/GB
- **Operations**: ~$0.05/10,000 operations

### Cloud Run
- **CPU**: ~$0.00002400/vCPU-second
- **Memory**: ~$0.00000250/GB-second
- **Requests**: First 2M requests free

### App Engine
- **Instance Hours**: ~$0.05/hour (F1 instance)
- **Bandwidth**: ~$0.12/GB

## Support

For issues specific to this deployment:
1. Check Google Cloud Console for error logs
2. Verify project permissions and billing
3. Ensure all required APIs are enabled
4. Contact Google Cloud Support for platform-specific issues
