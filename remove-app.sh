#!/bin/bash

echo "🗑️ Removing Event Countdown Timer Application..."

# Stop and remove containers
echo "📦 Removing containers..."
docker stop countdown-web countdown-db 2>/dev/null || true
docker rm countdown-web countdown-db 2>/dev/null || true

# Remove images
echo "🖼️ Removing images..."
docker rmi countdown-app 2>/dev/null || true
docker rmi mongo:7 2>/dev/null || true

# Remove network
echo "📡 Removing network..."
docker network rm countdown-network 2>/dev/null || true

# Remove volume (this will delete all data!)
echo "💾 Removing persistent volume and ALL DATA..."
read -p "Are you sure you want to delete all countdown data? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    docker volume rm countdown-db-data 2>/dev/null || true
    echo "✅ All data removed!"
else
    echo "📝 Data volume preserved."
fi

echo "✅ Application cleanup complete!"
