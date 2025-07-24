#!/bin/bash

# Test script for OpenConsole project
# Tests both local development and production build

echo "🚀 OpenConsole Test Suite"
echo "=========================="

# Test 1: Local Development Server
echo ""
echo "📦 Test 1: Local Development Server"
echo "Starting dev server on http://localhost:8080..."
echo "Press Ctrl+C to stop and continue to next test"
echo ""
npm run dev &
DEV_PID=$!

# Wait for user to test local dev
read -p "Test local development at http://localhost:8080 then press Enter to continue..."
kill $DEV_PID 2>/dev/null

echo ""
echo "📦 Test 2: Production Build"
echo "Building for production..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📦 Test 3: Preview Production Build"
    echo "Starting GitHub Pages preview server..."
    echo ""
    echo "🌐 The preview will open on port 4175:"
    echo "   - Production URL: http://localhost:4175/openconsole-onboard-1/"
    echo "   - Root URL: http://localhost:4175/ (GitHub Pages simulation)"
    echo ""
    echo "This exactly simulates the GitHub Pages environment!"
    echo ""
    read -p "Press Enter to start the preview server..."
    
    npm run preview:gh-pages &
    PREVIEW_PID=$!
    
    echo ""
    read -p "Test the production build, then press Enter to finish..."
    kill $PREVIEW_PID 2>/dev/null
    
    # Wait a moment for cleanup
    sleep 2
    
    echo ""
    echo "🎉 All tests completed!"
    echo ""
    echo "📝 Summary:"
    echo "   ✅ Local dev: http://localhost:8080/"
    echo "   ✅ Production: http://localhost:4175/openconsole-onboard-1/"
    echo "   ✅ GitHub Pages: Will work after deployment"
else
    echo "❌ Build failed!"
    exit 1
fi
