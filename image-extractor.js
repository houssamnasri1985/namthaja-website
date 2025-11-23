#!/usr/bin/env node

const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs-extra');
const path = require('path');

class ImageExtractor {
  constructor() {
    this.publicDir = path.join(__dirname, 'public');
    this.imagesDir = path.join(this.publicDir, 'images');
    this.downloadedImages = new Set();
  }

  async init() {
    // Ensure directories exist
    await fs.ensureDir(this.imagesDir);
    console.log(`📁 Images will be saved to: ${this.imagesDir}`);
  }

  async extractFromUnsplash(url, options = {}) {
    console.log(`🔍 Extracting images from Unsplash: ${url}`);

    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      const images = [];

      // Unsplash specific selectors
      const selectors = [
        'img[src*="unsplash.com"]',
        'img[src*="images.unsplash.com"]',
        'img[data-src*="unsplash.com"]',
        'img[data-src*="images.unsplash.com"]',
        'img[srcset*="unsplash.com"]',
        'img[srcset*="images.unsplash.com"]'
      ];

      selectors.forEach(selector => {
        $(selector).each((i, element) => {
          const img = $(element);
          let src = img.attr('src') || img.attr('data-src');

          if (src) {
            // Handle srcset
            if (!src && img.attr('srcset')) {
              const srcset = img.attr('srcset');
              const matches = srcset.match(/([^\s,]+)/g);
              if (matches && matches.length > 0) {
                src = matches[0];
              }
            }

            // Clean up Unsplash URLs to get high quality versions
            if (src.includes('unsplash.com')) {
              src = this.optimizeUnsplashUrl(src);
              images.push({
                url: src,
                alt: img.attr('alt') || `unsplash-image-${i}`,
                title: img.attr('title') || ''
              });
            }
          }
        });
      });

      return images;
    } catch (error) {
      console.error(`❌ Error extracting from Unsplash: ${error.message}`);
      return [];
    }
  }

  async extractFromGenericWebsite(url) {
    console.log(`🔍 Extracting images from website: ${url}`);

    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      const images = [];

      // Generic image selectors
      $('img').each((i, element) => {
        const img = $(element);
        let src = img.attr('src') || img.attr('data-src');

        if (src) {
          // Handle relative URLs
          if (src.startsWith('//')) {
            src = 'https:' + src;
          } else if (src.startsWith('/')) {
            const baseUrl = new URL(url);
            src = baseUrl.origin + src;
          } else if (!src.startsWith('http')) {
            const baseUrl = new URL(url);
            src = new URL(src, baseUrl.origin).href;
          }

          images.push({
            url: src,
            alt: img.attr('alt') || `image-${i}`,
            title: img.attr('title') || ''
          });
        }
      });

      return images;
    } catch (error) {
      console.error(`❌ Error extracting from website: ${error.message}`);
      return [];
    }
  }

  optimizeUnsplashUrl(url) {
    // Convert Unsplash URLs to high quality versions
    if (url.includes('unsplash.com')) {
      // Remove size parameters and add high quality
      url = url.replace(/w=\d+/, 'w=1920');
      url = url.replace(/h=\d+/, 'h=1080');
      url = url.replace(/q=\d+/, 'q=80');

      // If no size parameters, add them
      if (!url.includes('w=')) {
        const separator = url.includes('?') ? '&' : '?';
        url += `${separator}w=1920&h=1080&q=80`;
      }
    }
    return url;
  }

  async downloadImage(imageInfo, index) {
    const { url, alt, title } = imageInfo;

    try {
      console.log(`📥 Downloading: ${url}`);

      const response = await axios.get(url, {
        responseType: 'stream',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });

      // Get file extension from URL or content type
      let extension = path.extname(new URL(url).pathname);
      if (!extension) {
        const contentType = response.headers['content-type'];
        if (contentType) {
          if (contentType.includes('jpeg') || contentType.includes('jpg')) {
            extension = '.jpg';
          } else if (contentType.includes('png')) {
            extension = '.png';
          } else if (contentType.includes('gif')) {
            extension = '.gif';
          } else if (contentType.includes('webp')) {
            extension = '.webp';
          } else {
            extension = '.jpg'; // default
          }
        } else {
          extension = '.jpg';
        }
      }

      // Create filename
      const sanitizedAlt = alt.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
      const filename = `${sanitizedAlt}-${index}${extension}`;
      const filepath = path.join(this.imagesDir, filename);

      // Skip if already downloaded
      if (this.downloadedImages.has(url)) {
        console.log(`⏭️  Skipping duplicate: ${filename}`);
        return { filename, url, skipped: true };
      }

      // Download and save
      const writer = fs.createWriteStream(filepath);
      response.data.pipe(writer);

      return new Promise((resolve, reject) => {
        writer.on('finish', () => {
          this.downloadedImages.add(url);
          console.log(`✅ Downloaded: ${filename}`);
          resolve({ filename, url, skipped: false });
        });
        writer.on('error', reject);
      });

    } catch (error) {
      console.error(`❌ Error downloading ${url}: ${error.message}`);
      return { filename: null, url, error: error.message };
    }
  }

  async extractAndDownload(url, options = {}) {
    await this.init();

    let images = [];

    // Determine extraction method based on URL
    if (url.includes('unsplash.com')) {
      images = await this.extractFromUnsplash(url, options);
    } else {
      images = await this.extractFromGenericWebsite(url);
    }

    if (images.length === 0) {
      console.log('❌ No images found on the page');
      return [];
    }

    console.log(`📊 Found ${images.length} images`);

    // Download images
    const results = [];
    for (let i = 0; i < images.length; i++) {
      const result = await this.downloadImage(images[i], i);
      results.push(result);

      // Add delay between downloads to be respectful
      if (i < images.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    // Summary
    const successful = results.filter(r => !r.skipped && !r.error).length;
    const skipped = results.filter(r => r.skipped).length;
    const failed = results.filter(r => r.error).length;

    console.log('\n📈 Download Summary:');
    console.log(`✅ Successful: ${successful}`);
    console.log(`⏭️  Skipped: ${skipped}`);
    console.log(`❌ Failed: ${failed}`);

    return results;
  }

  async extractFromMultipleUrls(urls, options = {}) {
    await this.init();

    const allResults = [];

    for (const url of urls) {
      console.log(`\n🌐 Processing: ${url}`);
      const results = await this.extractAndDownload(url, options);
      allResults.push(...results);

      // Add delay between websites
      if (urls.indexOf(url) < urls.length - 1) {
        console.log('⏳ Waiting before next website...');
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    return allResults;
  }
}

// CLI Usage
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(`
🖼️  Image Extractor

Usage:
  node image-extractor.js <url1> [url2] [url3] ...

Examples:
  node image-extractor.js https://unsplash.com/s/photos/nature
  node image-extractor.js https://example.com https://another-site.com
  node image-extractor.js https://unsplash.com/s/photos/business

Features:
  ✅ Unsplash optimization (high quality images)
  ✅ Generic website support
  ✅ Duplicate detection
  ✅ Automatic file naming
  ✅ Progress tracking
  ✅ Error handling
    `);
    return;
  }

  const extractor = new ImageExtractor();

  try {
    if (args.length === 1) {
      await extractor.extractAndDownload(args[0]);
    } else {
      await extractor.extractFromMultipleUrls(args);
    }
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
}

// Export for programmatic use
module.exports = ImageExtractor;

// Run CLI if called directly
if (require.main === module) {
  main();
}
