#!/bin/bash

echo "🚀 Starting Event Countdown Timer Application..."

# Start MongoDB container
echo "🍃 Starting MongoDB service..."
docker run -d \
  --name countdown-db \
  --network countdown-network \
  --restart unless-stopped \
  -v countdown-db-data:/data/db \
  mongo:7

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB to initialize..."
sleep 10

# Start application container
echo "🌐 Starting web application..."
docker run -d \
  --name countdown-web \
  --network countdown-network \
  --restart unless-stopped \
  -p 3000:3000 \
  countdown-app

# Wait for application to be ready
echo "⏳ Waiting for application to start..."
sleep 5

echo "✅ Application started successfully!"
echo ""
echo "🌍 Access your application at: http://localhost:3000"
echo ""
echo "Services running:"
echo "  • Web Application: countdown-web (port 3000)"
echo "  • Database: countdown-db (internal)"
echo ""
echo "To stop the application: ./stop-app.sh"
