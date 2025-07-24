#!/bin/bash

# CI/CD Setup Script for OpenConsole Astro Site
# This script sets up the complete CI/CD pipeline for GitHub Pages deployment

set -e  # Exit on any error

echo "🚀 Setting up CI/CD Pipeline for OpenConsole Astro Site"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if we're in the correct repository
if [ ! -f "astro.config.mjs" ]; then
    echo "❌ Error: Not in an Astro project directory"
    exit 1
fi

echo "📋 Repository: openconsole-astro-site"
echo "🔧 Setting up GitHub Actions workflows..."

# Ensure we're on main branch
git checkout main

# Test build locally first
echo "🧪 Testing build locally..."
npm ci
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed - dist directory not found"
    exit 1
fi

echo "✅ Local build successful!"

# Add and commit the CI/CD files
echo "📝 Committing CI/CD configuration..."
git add .github/
git add astro.config.mjs
git add package.json
git add scripts/

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️  No changes to commit"
else
    git commit -m "🚀 Setup CI/CD pipeline with GitHub Actions

- Add GitHub Actions workflows for deployment and CI
- Configure Astro for GitHub Pages deployment
- Update deployment scripts for correct repository name
- Add deploy branch trigger for automated deployment"
fi

# Push to main
echo "📤 Pushing to main branch..."
git push origin main

# Push to deploy branch to trigger first deployment
echo "🚀 Triggering initial deployment..."
git push origin main:deploy

echo ""
echo "🎉 CI/CD Pipeline Setup Complete!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 What's configured:"
echo "  ✅ GitHub Actions workflows (CI + Deployment)"
echo "  ✅ Deploy branch for triggering deployments"
echo "  ✅ Astro configured for GitHub Pages"
echo "  ✅ Updated deployment scripts"
echo ""
echo "📊 Workflow Overview:"
echo "  1. 📝 Develop on main branch"
echo "  2. 🚀 Push to deploy branch triggers deployment"
echo "  3. ⚙️  GitHub Actions builds and deploys to gh-pages"
echo "  4. 🌐 Site available at: https://prats-gits.github.io/openconsole-astro-site/"
echo ""
echo "🔗 Next steps:"
echo "  1. Check Actions: https://github.com/PRATS-gits/openconsole-astro-site/actions"
echo "  2. Enable GitHub Pages (if not already enabled)"
echo "  3. Set source to 'Deploy from a branch' → 'gh-pages' → '/ (root)'"
echo ""
echo "💡 Quick commands:"
echo "  • Deploy: npm run deploy"
echo "  • Preview: npm run preview:gh-pages"
echo "  • Build: npm run build"
