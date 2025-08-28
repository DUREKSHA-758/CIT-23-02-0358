#!/bin/bash

echo "🛑 Stopping Event Countdown Timer Application..."

# Stop containers (but keep data)
echo "📦 Stopping containers..."
docker stop countdown-web countdown-db 2>/dev/null || true

echo "✅ Application stopped successfully!"
echo ""
echo "📝 Note: All data is preserved. Use ./start-app.sh to restart."
echo "🗑️ To completely remove the application: ./remove-app.sh"
