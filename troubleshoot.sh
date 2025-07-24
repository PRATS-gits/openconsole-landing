#!/bin/bash
# GitHub Pages Troubleshooting Script

echo "🚨 GitHub Pages Troubleshooting Guide"
echo "=================================="
echo ""

echo "1. 🔍 Check GitHub Actions Status:"
echo "   Visit: https://github.com/PRATS-gits/openconsole-astro-site/actions"
echo "   Look for: 'Build and Deploy to gh-pages' workflow"
echo ""

echo "2. 📊 Verify gh-pages Branch:"
echo "   Latest commit should be recent (within last 10 minutes)"
echo "   Run: git log --oneline gh-pages -3"
echo ""

echo "3. 🌐 Check GitHub Pages Settings:"
echo "   Go to: Settings > Pages in your GitHub repo"
echo "   Ensure: Source is set to 'Deploy from a branch'"
echo "   Ensure: Branch is set to 'gh-pages / (root)'"
echo ""

echo "4. 🔄 Force Cache Refresh:"
echo "   Try: https://prats-gits.github.io/openconsole-astro-site/?v=\$(date +%s)"
echo "   Or: Ctrl+Shift+R (hard refresh)"
echo ""

echo "5. 🕐 Current Status Check:"
./check_deployment.sh
