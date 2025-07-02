#!/bin/bash

# Setup Grafana Stack for K6 Performance Testing
echo "🚀 Setting up K6 + Grafana + InfluxDB Stack"
echo "============================================="

# Check if Docker and Docker Compose are installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Navigate to docker directory
cd docker

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p grafana/provisioning/datasources
mkdir -p grafana/provisioning/dashboards
mkdir -p grafana/dashboards
mkdir -p ../reports

# Copy environment template if it doesn't exist
if [ ! -f .env ]; then
    echo "📋 Creating environment file..."
    cp ../.env.example .env
    echo "⚠️  Please edit docker/.env file with your K6 Cloud credentials:"
    echo "   • K6_CLOUD_TOKEN=your_token_here"
    echo "   • K6_CLOUD_PROJECT_ID=your_project_id"
fi

# Start the stack
echo "🐳 Starting Grafana stack..."
docker-compose -f grafana-stack.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check if services are running
echo "🔍 Checking service status..."
if docker-compose -f grafana-stack.yml ps | grep -q "Up"; then
    echo "✅ Services are running!"
    echo ""
    echo "🌐 Access URLs:"
    echo "   • Grafana Dashboard: http://localhost:3000"
    echo "     - Username: admin"
    echo "     - Password: admin"
    echo "   • InfluxDB: http://localhost:8086"
    echo "     - Database: k6"
    echo "     - Username: k6user"
    echo "     - Password: k6pass"
    echo ""
    echo "📊 K6 Dashboard will be available at:"
    echo "   http://localhost:3000/d/k6-performance/k6-performance-dashboard"
    echo ""
    echo "🚀 Ready to run tests with:"
    echo "   ./run-grafana-cloud-test.sh"
else
    echo "❌ Some services failed to start. Check logs with:"
    echo "   docker-compose -f grafana-stack.yml logs"
fi