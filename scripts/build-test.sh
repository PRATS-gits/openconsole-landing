#!/bin/bash

# OpenConsole - Build Test Script
# This script tests the build without deploying

set -e  # Exit on any error

echo "🔨 Testing OpenConsole build..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the project root?"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build the project
echo "🔨 Building project for production..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed - dist directory not found"
    exit 1
fi

echo "✅ Build successful!"
echo "📊 Build output:"
ls -la dist/

# Check file sizes
echo ""
echo "📏 File sizes:"
du -h dist/*

echo ""
echo "🎉 Build test completed successfully!"
echo "💡 Your build is ready for deployment. Run './scripts/deploy.sh' to deploy."
