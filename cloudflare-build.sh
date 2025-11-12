#!/bin/bash
# Build script for Cloudflare Pages

echo "Building for Cloudflare Pages..."

# Install dependencies
npm ci

# Build Next.js app for Cloudflare
npm run build:cloudflare

echo "Build complete! Output in .vercel/output/static"

