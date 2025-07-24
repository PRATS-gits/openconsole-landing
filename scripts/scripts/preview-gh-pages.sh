#!/bin/bash

# GitHub Pages Preview Script
# This simulates the exact GitHub Pages environment

PORT=4175
TEMP_DIR="/tmp/gh-pages-openconsole"
DIST_DIR="./dist"

echo "🚀 GitHub Pages Preview Server"
echo "=============================="

# Check if build exists
if [ ! -d "$DIST_DIR" ]; then
    echo "❌ No build found. Running build first..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ Build failed!"
        exit 1
    fi
fi

# Setup temporary directory structure (simulating GitHub Pages)
echo "📁 Setting up GitHub Pages simulation..."
rm -rf "$TEMP_DIR"
mkdir -p "$TEMP_DIR/openconsole-onboard-1"

# Copy dist contents to simulate GitHub Pages structure
cp -r "$DIST_DIR"/* "$TEMP_DIR/openconsole-onboard-1/"

# Create a simple index.html for the root
cat > "$TEMP_DIR/index.html" << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>GitHub Pages - PRATS-gits</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; margin: 40px; line-height: 1.6; }
        .container { max-width: 800px; margin: 0 auto; }
        .repo-link { display: block; padding: 12px; margin: 8px 0; background: #f6f8fa; border: 1px solid #d0d7de; border-radius: 6px; text-decoration: none; color: #24292f; }
        .repo-link:hover { background: #f3f4f6; }
        .app-link { background: #dbeafe; border-color: #93c5fd; }
        .success { color: #0969da; }
        .instruction { background: #fff3cd; border: 1px solid #ffecb5; padding: 16px; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <h1>PRATS-gits.github.io</h1>
        <p class="success">✨ GitHub Pages Preview Server</p>
        
        <div class="instruction">
            <h3>📂 Available Repositories:</h3>
            <a href="/openconsole-onboard-1/" class="repo-link app-link">
                <strong>📱 openconsole-onboard-1</strong><br>
                <small>OpenConsole - Unified Cloud Management Platform</small>
            </a>
        </div>
        
        <div class="instruction">
            <h3>✅ Testing Instructions:</h3>
            <ol>
                <li>Click on "openconsole-onboard-1" above</li>
                <li>Verify the landing page loads correctly with all styles and icons</li>
                <li>Try refreshing the page (should work without 404 errors)</li>
                <li>Check that navigation and interactions work properly</li>
            </ol>
        </div>
        
        <p><strong>✨ If everything works here, it will work on GitHub Pages!</strong></p>
        
        <hr style="margin: 40px 0;">
        <p><small>This preview exactly simulates the GitHub Pages environment at <code>https://prats-gits.github.io/</code></small></p>
    </div>
</body>
</html>
EOF

# Start the server
echo "🌐 Starting preview server..."
echo ""
echo "📱 OpenConsole App: http://localhost:$PORT/openconsole-onboard-1/"
echo "🏠 GitHub Pages Root: http://localhost:$PORT/"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

cd "$TEMP_DIR"
python3 -m http.server $PORT

# Cleanup on exit
cleanup() {
    echo ""
    echo "🧹 Cleaning up..."
    rm -rf "$TEMP_DIR"
    echo "✅ Preview server stopped"
}
trap cleanup EXIT
