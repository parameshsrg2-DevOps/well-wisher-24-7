#!/bin/bash
# Deploy script for Well Wisher 24/7

echo "🚀 Starting deployment process..."

# Navigate to project root
cd "$(dirname "$0")"

# Install dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Build frontend
echo "🔨 Building frontend..."
cd client
npm run build
cd ..

echo "✅ Frontend built successfully!"
echo "📁 Build output: client/dist/"

# Optional: Deploy to Netlify CLI (if configured)
# npm install -g netlify-cli
# netlify deploy --prod

echo ""
echo "🎉 Ready for deployment!"
echo "   Push to GitHub to auto-deploy via Netlify, or use Netlify CLI"