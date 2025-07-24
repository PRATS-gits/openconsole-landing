#!/bin/bash
echo "🕐 Monitoring GitHub Pages Status Change"
echo "======================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

URL="https://prats-gits.github.io/openconsole-astro-site/"
CACHE_BUST="?v=$(date +%s)"

check_status() {
    echo -e "${BLUE}🔍 Checking at $(date)${NC}"
    
    # Check response headers
    HEADERS=$(curl -s -I "$URL$CACHE_BUST")
    LAST_MODIFIED=$(echo "$HEADERS" | grep -i "last-modified" | cut -d' ' -f2-)
    
    echo "📊 Last Modified: $LAST_MODIFIED"
    
    # Check for logo path
    if curl -s "$URL$CACHE_BUST" | grep -q "openconsole-astro-site/icons/OpenConsole.svg"; then
        echo -e "${GREEN}✅ SUCCESS: Logo path found! Deployment working!${NC}"
        echo -e "${GREEN}🎉 Your navbar logo should now be visible${NC}"
        return 0
    else
        echo -e "${YELLOW}⏳ Still waiting for deployment update...${NC}"
        return 1
    fi
}

echo "Starting monitoring..."
echo "Expected: Logo path should appear within 5 minutes after settings change"
echo ""

# Check initial status
if check_status; then
    echo ""
    echo -e "${GREEN}🚀 All done! Visit your site to see the fixed navbar logo.${NC}"
    exit 0
fi

echo ""
echo "Will check every 30 seconds for the next 10 minutes..."
echo "Press Ctrl+C to stop monitoring"
echo ""

# Monitor for up to 10 minutes
for i in {1..20}; do
    sleep 30
    echo ""
    echo "Check #$i/20:"
    if check_status; then
        echo ""
        echo -e "${GREEN}🚀 Deployment successful! Your site is now updated.${NC}"
        break
    fi
done

echo ""
echo "Monitoring complete. Run this script again if needed."
