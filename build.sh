#!/bin/bash
# Chispín - Build script for Vercel
# Replaces environment variable placeholders in chispin-index.html

# Stripe
sed -i "s|pk_test_REPLACE_WITH_YOUR_KEY|${STRIPE_PK:-pk_test_REPLACE_WITH_YOUR_KEY}|g" index.html
sed -i "s|price_REPLACE_WITH_YOUR_PRICE_ID|${STRIPE_PRICE_ID:-price_REPLACE_WITH_YOUR_PRICE_ID}|g" index.html

echo "✅ Build complete - env vars injected"
