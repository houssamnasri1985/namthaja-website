#!/usr/bin/env node

const ImageExtractor = require('./image-extractor');
const fs = require('fs-extra');
const path = require('path');

class ImageExtractorManager {
  constructor() {
    this.configPath = path.join(__dirname, 'image-sources.json');
    this.config = null;
  }

  async loadConfig() {
    try {
      this.config = await fs.readJson(this.configPath);
      console.log('📋 Configuration loaded successfully');
    } catch (error) {
      console.error('❌ Error loading configuration:', error.message);
      process.exit(1);
    }
  }

  async extractFromSource(sourceName) {
    if (!this.config.sources[sourceName]) {
      console.error(`❌ Source "${sourceName}" not found in configuration`);
      return;
    }

    const source = this.config.sources[sourceName];
    console.log(`\n🎯 Extracting from ${sourceName}: ${source.description}`);
    console.log(`📊 URLs to process: ${source.urls.length}`);

    const extractor = new ImageExtractor();
    const results = await extractor.extractFromMultipleUrls(source.urls);

    return results;
  }

  async extractFromAllSources() {
    console.log('🚀 Starting extraction from all configured sources...\n');

    const allResults = [];

    for (const [sourceName, source] of Object.entries(this.config.sources)) {
      if (source.urls.length > 0) {
        const results = await this.extractFromSource(sourceName);
        allResults.push(...results);
      }
    }

    return allResults;
  }

  async extractFromCustomUrls(urls) {
    console.log(`🎯 Extracting from ${urls.length} custom URLs...`);

    const extractor = new ImageExtractor();
    return await extractor.extractFromMultipleUrls(urls);
  }

  showAvailableSources() {
    console.log('\n📚 Available Sources:');
    Object.entries(this.config.sources).forEach(([name, source]) => {
      console.log(`  • ${name}: ${source.description} (${source.urls.length} URLs)`);
    });
  }

  async interactiveMode() {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const question = (query) => new Promise(resolve => rl.question(query, resolve));

    console.log('\n🖼️  Interactive Image Extractor\n');

    while (true) {
      console.log('\nOptions:');
      console.log('1. Extract from specific source');
      console.log('2. Extract from all sources');
      console.log('3. Extract from custom URLs');
      console.log('4. Show available sources');
      console.log('5. Exit');

      const choice = await question('\nEnter your choice (1-5): ');

      switch (choice) {
        case '1':
          this.showAvailableSources();
          const sourceName = await question('\nEnter source name: ');
          await this.extractFromSource(sourceName);
          break;

        case '2':
          await this.extractFromAllSources();
          break;

        case '3':
          const urlsInput = await question('\nEnter URLs (comma-separated): ');
          const urls = urlsInput.split(',').map(url => url.trim()).filter(url => url);
          if (urls.length > 0) {
            await this.extractFromCustomUrls(urls);
          }
          break;

        case '4':
          this.showAvailableSources();
          break;

        case '5':
          console.log('👋 Goodbye!');
          rl.close();
          return;

        default:
          console.log('❌ Invalid choice. Please try again.');
      }
    }
  }
}

// CLI Usage
async function main() {
  const args = process.argv.slice(2);
  const manager = new ImageExtractorManager();

  await manager.loadConfig();

  if (args.length === 0) {
    // Interactive mode
    await manager.interactiveMode();
    return;
  }

  const command = args[0];

  switch (command) {
    case 'source':
      if (args[1]) {
        await manager.extractFromSource(args[1]);
      } else {
        manager.showAvailableSources();
      }
      break;

    case 'all':
      await manager.extractFromAllSources();
      break;

    case 'custom':
      if (args.length > 1) {
        const urls = args.slice(1);
        await manager.extractFromCustomUrls(urls);
      } else {
        console.log('❌ Please provide URLs after "custom" command');
      }
      break;

    case 'sources':
      manager.showAvailableSources();
      break;

    default:
      console.log(`
🖼️  Image Extractor Manager

Usage:
  node image-manager.js [command] [options]

Commands:
  source <name>     Extract from specific source
  all              Extract from all configured sources
  custom <urls>    Extract from custom URLs
  sources          Show available sources
  (no command)     Interactive mode

Examples:
  node image-manager.js source unsplash
  node image-manager.js all
  node image-manager.js custom https://unsplash.com/s/photos/nature
  node image-manager.js sources
      `);
  }
}

// Run CLI if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = ImageExtractorManager;
