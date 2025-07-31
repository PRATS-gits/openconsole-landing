#!/bin/bash

# OpenConsole - GitHub Pages Deployment Script
# This script builds the project locally and pushes to deploy branch to trigger GitHub Actions

set -e  # Exit on any error

echo "🚀 Starting OpenConsole deployment to GitHub Pages..."
echo "📋 Strategy: main → deploy branch → GitHub Actions"

# Check if we're in a git repository
if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
    echo "❌ Error: Not in a git repository"
    exit 1
fi

# Check if there are uncommitted changes
if ! git diff --quiet || ! git diff --cached --quiet; then
    echo "⚠️  Warning: You have uncommitted changes. Please commit them first."
    echo "Would you like to commit them now? (y/N)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "📝 Please enter a commit message:"
        read -r commit_message
        git add .
        git commit -m "${commit_message:-Update OpenConsole}"
    else
        echo "❌ Please commit your changes before deploying"
        exit 1
    fi
fi

# Get current branch
CURRENT_BRANCH=$(git branch --show-current)
echo "📍 Current branch: $CURRENT_BRANCH"

# Ensure we're on main branch
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "⚠️  Warning: You're not on the main branch. Switching to main..."
    git checkout main
fi

# Pull latest changes
echo "📥 Pulling latest changes from origin/main..."
git pull origin main

# Test build locally first
echo "� Testing build locally..."
npm ci
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed - dist directory not found"
    exit 1
fi

echo "✅ Build successful locally!"

# First, ensure main branch is up to date
echo "📋 Ensuring main branch is up to date..."
git push origin main

# Push to deploy branch to trigger GitHub Actions
echo "� Pushing to deploy branch to trigger GitHub Actions deployment..."
git push origin main:deploy

echo "🎉 Deployment initiated!"
echo ""
echo "📋 Next steps:"
echo "1. Check GitHub Actions progress: https://github.com/PRATS-gits/openconsole-astro-site/actions"
echo "2. Your site will be available at: https://prats-gits.github.io/openconsole-astro-site/"
echo "3. Deployment usually takes 2-3 minutes to complete"
echo ""
echo "💡 Pro tip: You can also use 'git push origin main:deploy' to trigger deployment directly!"
