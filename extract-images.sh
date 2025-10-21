#!/bin/bash

# Image Extractor Script for Namthaja Project
# This script helps extract images from external websites to the public/images folder

echo "🖼️  Namthaja Image Extractor"
echo "=============================="

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Create images directory if it doesn't exist
mkdir -p public/images

echo ""
echo "Available commands:"
echo "1. Extract from Unsplash"
echo "2. Extract from all configured sources"
echo "3. Extract from custom URLs"
echo "4. Interactive mode"
echo "5. Exit"
echo ""

read -p "Choose an option (1-5): " choice

case $choice in
    1)
        echo "🎯 Extracting from Unsplash..."
        node image-manager.js source unsplash
        ;;
    2)
        echo "🚀 Extracting from all sources..."
        node image-manager.js all
        ;;
    3)
        read -p "Enter URLs (comma-separated): " urls
        if [ ! -z "$urls" ]; then
            echo "🎯 Extracting from custom URLs..."
            node image-manager.js custom $urls
        else
            echo "❌ No URLs provided"
        fi
        ;;
    4)
        echo "🔄 Starting interactive mode..."
        node image-manager.js
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option"
        exit 1
        ;;
esac

echo ""
echo "✅ Image extraction completed!"
echo "📁 Images saved to: public/images/"
echo ""
echo "You can now use these images in your Angular project by referencing them as:"
echo "  /images/filename.jpg"
echo ""
