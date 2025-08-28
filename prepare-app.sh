#!/bin/bash

echo "🚀 Preparing Event Countdown Timer Application..."

# Create Docker network
echo "📡 Creating Docker network..."
docker network create countdown-network 2>/dev/null || echo "Network already exists"

# Create named volume for MongoDB data
echo "💾 Creating persistent volume..."
docker volume create countdown-db-data 2>/dev/null || echo "Volume already exists"

# Build the application image
echo "🏗️ Building application image..."
docker build -t countdown-app ./app

# Pull MongoDB image
echo "📦 Pulling MongoDB image..."
docker pull mongo:7

echo "✅ Preparation complete!"
echo ""
echo "Next steps:"
echo "  Run: ./start-app.sh to start the application"
echo "  Then visit: http://localhost:3000"
