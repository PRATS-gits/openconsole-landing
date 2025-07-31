#!/bin/bash
echo "🔍 Checking GitHub Pages deployment status..."
echo ""

# Check with cache-busting
URL="https://prats-gits.github.io/openconsole-astro-site/"
CACHE_BUST="?v=$(date +%s)"

echo "📡 Testing URL: $URL$CACHE_BUST"
echo ""

# Get headers
echo "📊 Response Headers:"
curl -s -I "$URL$CACHE_BUST" | grep -E "(last-modified|cache-control|date|etag)"
echo ""

# Check for updated content
echo "🔍 Checking for navbar logo..."
if curl -s "$URL$CACHE_BUST" | grep -q "openconsole-astro-site/icons/OpenConsole.svg"; then
    echo "✅ Logo path FOUND - navbar fix deployed!"
else
    echo "❌ Logo path not found - still deploying..."
fi
echo ""

echo "🕐 Current time: $(date)"
echo "⏳ If not updated yet, wait 2-5 minutes and run again"
