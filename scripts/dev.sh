#!/bin/bash

# OpenConsole - Development Helper Script
# Quick commands for common development tasks

case "$1" in
    "start")
        echo "🚀 Starting OpenConsole development server..."
        echo "💡 Local development uses root path (/), while GitHub Pages uses /openconsole-onboard-1/"
        npm run dev
        ;;
    "build")
        echo "🔨 Building OpenConsole for production..."
        npm run build
        ;;
    "test-build")
        echo "🧪 Testing OpenConsole build..."
        ./scripts/build-test.sh
        ;;
    "deploy")
        echo "🚀 Deploying OpenConsole to GitHub Pages..."
        echo "📋 Strategy: main → deploy branch → GitHub Actions"
        ./scripts/deploy.sh
        ;;
    "check")
        echo "✅ Checking build for deployment..."
        npm run deploy:check
        ;;
    "status")
        echo "📊 OpenConsole Project Status:"
        echo "Repository: https://github.com/PRATS-gits/openconsole-onboard-1"
        echo "Live Site: https://prats-gits.github.io/openconsole-onboard-1/"
        echo "Deployment: main → deploy branch → GitHub Actions"
        echo ""
        echo "Current branch: $(git branch --show-current)"
        echo "Last commit: $(git log -1 --pretty=format:'%h - %s (%cr)')"
        echo ""
        if [ -d "dist" ]; then
            echo "✅ Build directory exists"
            echo "Build size: $(du -sh dist | cut -f1)"
        else
            echo "❌ Build directory not found - run 'npm run build'"
        fi
        echo ""
        echo "Git status:"
        git status --porcelain
        ;;
    "setup")
        echo "⚙️  Setting up OpenConsole development environment..."
        echo "Installing dependencies..."
        npm install
        echo "Testing build..."
        npm run build
        echo "✅ Setup complete! Run './scripts/dev.sh start' to begin development"
        ;;
    "clean")
        echo "🧹 Cleaning build artifacts..."
        rm -rf dist/
        rm -rf node_modules/.vite/
        echo "✅ Clean complete!"
        ;;
    *)
        echo "OpenConsole Development Helper"
        echo ""
        echo "Usage: ./scripts/dev.sh [command]"
        echo ""
        echo "Commands:"
        echo "  start      - Start development server"
        echo "  build      - Build for production"
        echo "  test-build - Test build without deploying"
        echo "  deploy     - Deploy to GitHub Pages"
        echo "  check      - Check build without deploying"
        echo "  status     - Show project status"
        echo "  setup      - Install dependencies and test build"
        echo "  clean      - Clean build artifacts"
        echo ""
        echo "Examples:"
        echo "  ./scripts/dev.sh start"
        echo "  ./scripts/dev.sh test-build"
        echo "  ./scripts/dev.sh deploy"
        ;;
esac
