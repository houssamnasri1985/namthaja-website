# 🖼️ Image Extractor for Namthaja Project

This tool helps you extract and download images from external websites (like Unsplash, Pexels, etc.) directly into your project's `public/images/` folder.

## 🚀 Quick Start

### Option 1: Interactive Script (Recommended)
```bash
./extract-images.sh
```

### Option 2: Direct Commands
```bash
# Extract from Unsplash
node image-manager.js source unsplash

# Extract from all configured sources
node image-manager.js all

# Extract from custom URLs
node image-manager.js custom https://unsplash.com/s/photos/business https://example.com

# Interactive mode
node image-manager.js
```

### Option 3: Direct Image Extractor
```bash
# Single URL
node image-extractor.js https://unsplash.com/s/photos/nature

# Multiple URLs
node image-extractor.js https://unsplash.com/s/photos/business https://example.com
```

## 📁 File Structure

```
├── image-extractor.js      # Core extraction logic
├── image-manager.js        # Management interface
├── image-sources.json      # Configuration file
├── extract-images.sh       # Interactive bash script
└── public/
    └── images/            # Downloaded images (created automatically)
```

## ⚙️ Configuration

Edit `image-sources.json` to add your own image sources:

```json
{
  "sources": {
    "unsplash": {
      "description": "High-quality stock photos from Unsplash",
      "urls": [
        "https://unsplash.com/s/photos/business",
        "https://unsplash.com/s/photos/technology"
      ]
    },
    "custom": {
      "description": "Add your own URLs here",
      "urls": [
        "https://your-website.com/gallery"
      ]
    }
  }
}
```

## 🎯 Features

- ✅ **Unsplash Optimization**: Automatically downloads high-quality versions
- ✅ **Generic Website Support**: Works with any website
- ✅ **Duplicate Detection**: Prevents downloading the same image twice
- ✅ **Automatic Naming**: Creates meaningful filenames based on alt text
- ✅ **Progress Tracking**: Shows download progress and statistics
- ✅ **Error Handling**: Gracefully handles failed downloads
- ✅ **Rate Limiting**: Respectful delays between downloads

## 📊 Usage in Angular

After downloading images, you can use them in your Angular components:

```html
<!-- In your component template -->
<img src="/images/business-meeting-1.jpg" alt="Business Meeting" />
<img src="/images/technology-office-2.jpg" alt="Technology Office" />
```

```typescript
// In your component
export class MyComponent {
  imagePath = '/images/business-meeting-1.jpg';
}
```

## 🔧 Advanced Usage

### Programmatic Usage
```javascript
const ImageExtractor = require('./image-extractor');

const extractor = new ImageExtractor();
await extractor.extractAndDownload('https://unsplash.com/s/photos/business');
```

### Custom Configuration
You can modify the settings in `image-sources.json`:

```json
{
  "settings": {
    "maxImagesPerSource": 20,
    "delayBetweenDownloads": 1000,
    "delayBetweenSources": 2000,
    "imageQuality": "high",
    "outputDirectory": "public/images"
  }
}
```

## 🛠️ Troubleshooting

### Common Issues

1. **Permission Denied**: Make sure the script is executable
   ```bash
   chmod +x extract-images.sh
   ```

2. **No Images Found**: Some websites may block automated requests. Try different URLs or add delays.

3. **Network Errors**: Check your internet connection and try again.

4. **Dependencies Missing**: Run `npm install` to install required packages.

### Debug Mode
Add `--verbose` flag for detailed logging:
```bash
node image-extractor.js --verbose https://unsplash.com/s/photos/business
```

## 📝 Examples

### Extract Business Images from Unsplash
```bash
node image-manager.js source unsplash
```

### Extract from Multiple Custom Sources
```bash
node image-manager.js custom \
  "https://unsplash.com/s/photos/business" \
  "https://unsplash.com/s/photos/technology" \
  "https://unsplash.com/s/photos/office"
```

### Interactive Mode
```bash
node image-manager.js
# Then follow the prompts
```

## 🔒 Legal Notice

- Always respect website terms of service
- Some images may be copyrighted
- Use downloaded images responsibly
- Consider using official APIs when available (e.g., Unsplash API)

## 📞 Support

If you encounter any issues:
1. Check the console output for error messages
2. Verify your internet connection
3. Try with different URLs
4. Check if the target website allows automated access

---

**Happy image extracting! 🎉**
