# Event Countdown Timer 🎉

A beautiful, responsive web application for tracking important events and celebrations with real-time countdowns. Built with Docker, Node.js, and MongoDB.

## Features

- ✨ Add unlimited countdown events
- 🎯 Real-time countdown display (days, hours, minutes, seconds)
- 💾 Persistent data storage with MongoDB
- 📱 Responsive design for all devices
- 🎨 Modern gradient UI with smooth animations
- 🔄 Auto-restart containers on failure

## Deployment Requirements

- **Docker Engine**: 20.10+ 
- **Docker Compose**: 2.0+ (optional)
- **Operating System**: Linux, macOS, or Windows with WSL2
- **Available Ports**: 3000 (for web access)
- **Minimum RAM**: 512MB
- **Disk Space**: ~200MB for images and data

## Application Description

The Event Countdown Timer allows users to create and manage countdown timers for important events. Each event displays a real-time countdown showing days, hours, minutes, and seconds remaining. The application features a modern, responsive design with smooth animations and gradient backgrounds.

**Key Components:**
- **Frontend**: Responsive HTML/CSS/JavaScript interface
- **Backend**: Node.js Express server with REST API
- **Database**: MongoDB for persistent event storage
- **Containerization**: Docker containers with networking

## Network and Volume Details

### Docker Network
- **Name**: `countdown-network`
- **Type**: Bridge network
- **Purpose**: Enables communication between web and database containers
- **Internal DNS**: Containers can reach each other by service name

### Persistent Volume
- **Name**: `countdown-db-data`
- **Mount Point**: `/data/db` (MongoDB data directory)
- **Purpose**: Preserves all event data between container restarts
- **Driver**: Local volume driver

## Container Configuration

### Web Application Container (`countdown-web`)
- **Base Image**: `node:18-alpine`
- **Port Mapping**: `3000:3000` (host:container)
- **Environment**: Production Node.js environment
- **Dependencies**: Express.js, MongoDB driver, CORS middleware
- **Restart Policy**: `unless-stopped`
- **Health Check**: HTTP endpoint availability

### Database Container (`countdown-db`)
- **Base Image**: `mongo:7`
- **Internal Port**: `27017`
- **Data Persistence**: Named volume mount
- **Restart Policy**: `unless-stopped`
- **Configuration**: Default MongoDB setup with authentication disabled for simplicity

## Container List

| Container Name | Role | Port | Image | Restart Policy |
|----------------|------|------|-------|----------------|
| `countdown-web` | Web Application Server | 3000 | `countdown-app` (custom) | unless-stopped |
| `countdown-db` | MongoDB Database | 27017 (internal) | `mongo:7` | unless-stopped |

## Instructions

### Prerequisites
```bash
# Verify Docker installation
docker --version
docker-compose --version

# Make scripts executable
chmod +x *.sh
