#!/bin/bash

# GitHub Pages Enablement Script
# This script helps enable GitHub Pages for the repository using GitHub CLI

set -e

echo "🔧 GitHub Pages Enablement Helper"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) is not installed."
    echo "📥 Please install it from: https://cli.github.com/"
    echo ""
    echo "💡 Alternative: Enable GitHub Pages manually:"
    echo "   1. Go to: https://github.com/PRATS-gits/openconsole-astro-site/settings/pages"
    echo "   2. Set Source to: 'GitHub Actions'"
    echo "   3. Save the settings"
    exit 1
fi

# Check if authenticated
if ! gh auth status &> /dev/null; then
    echo "🔐 Please authenticate with GitHub first:"
    echo "   gh auth login"
    exit 1
fi

echo "📋 Repository: PRATS-gits/openconsole-astro-site"
echo "🎯 Enabling GitHub Pages with GitHub Actions as source..."

# Note: GitHub CLI doesn't have direct Pages API access yet
# This script provides instructions for manual setup
echo ""
echo "📖 Manual GitHub Pages Setup Instructions:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1. 🌐 Open repository settings:"
echo "   https://github.com/PRATS-gits/openconsole-astro-site/settings/pages"
echo ""
echo "2. ⚙️  Configure Pages:"
echo "   • Source: 'Deploy from a branch' OR 'GitHub Actions'"
echo "   • If 'Deploy from a branch': Select 'gh-pages' branch, '/ (root)'"
echo "   • If 'GitHub Actions': No additional configuration needed"
echo ""
echo "3. 💾 Save the configuration"
echo ""
echo "4. 🚀 Trigger deployment:"
echo "   git push origin main:deploy"
echo ""
echo "🎉 Your site will be available at:"
echo "   https://prats-gits.github.io/openconsole-astro-site/"
echo ""
echo "💡 Pro tip: Use 'GitHub Actions' as source for automatic deployment!"
echo "   This allows our workflow to manage the entire deployment process."
