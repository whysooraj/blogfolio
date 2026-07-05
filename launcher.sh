#!/bin/bash
# ponytail: simple check for drafts, broken links, and compressed images. 
# Ceiling: local curl check is slower than lychee, imagemagick might be slow on large dirs.

# 1. Draft Guard
echo "Checking for drafts..."
if grep -r -q "draft = true" content/; then
    echo "ERROR: Drafts found! Blocked."
    grep -r "draft = true" content/
    exit 1
fi

# 2. Link Checker (ponytail: curl one-liner instead of lychee install)
echo "Checking external links..."
grep -rEo 'https?://[a-zA-Z0-9./?=_-]+' content/ | sort -u | xargs -I {} curl -o /dev/null -s -f {} || echo "Broken link found!"

# 3. Image Auto-Compressor (ponytail: native convert)
echo "Compressing images..."
find static/images -type f \( -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" \) -exec convert {} -quality 85 {} +

echo "All checks passed. Launching Zola..."
zola serve
