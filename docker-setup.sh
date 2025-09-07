#!/bin/bash

# Magool Tech Solutions - Docker Setup Script

echo "🚀 Setting up Magool Tech Solutions with Docker..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📋 Copying Docker environment file..."
    cp docker.env .env
    echo "⚠️  Please update the .env file with your actual APP_KEY and other settings."
fi

# Generate APP_KEY if not set
if grep -q "your-app-key-here" .env; then
    echo "🔑 Generating application key..."
    docker run --rm -v $(pwd):/app -w /app php:8.2-cli php -r "echo 'APP_KEY=base64:' . base64_encode(random_bytes(32)) . PHP_EOL;" >> .env.tmp
    grep -v "APP_KEY=" .env > .env.tmp2
    cat .env.tmp .env.tmp2 > .env
    rm .env.tmp .env.tmp2
fi

# Build and start containers
echo "🏗️  Building Docker containers..."
docker-compose build

echo "🚀 Starting containers..."
docker-compose up -d

# Wait for MySQL to be ready
echo "⏳ Waiting for MySQL to be ready..."
sleep 10

# Run Laravel setup commands
echo "🔧 Setting up Laravel application..."
docker-compose exec app php artisan key:generate
docker-compose exec app php artisan migrate --force
docker-compose exec app php artisan db:seed --force
docker-compose exec app php artisan storage:link

echo "✅ Setup complete!"
echo ""
echo "🌐 Application is available at: http://localhost (proxied by Nginx)"
echo "🔗 Direct Laravel app: http://localhost:3000"
echo "🗄️  MySQL is available at: localhost:3306"
echo "🔴 Redis is available at: localhost:6379"
echo ""
echo "📋 Useful commands:"
echo "  docker-compose up -d          # Start containers"
echo "  docker-compose down           # Stop containers"
echo "  docker-compose logs -f app    # View application logs"
echo "  docker-compose exec app bash  # Access application container"
echo "  docker-compose exec app php artisan migrate  # Run migrations"
echo "  docker-compose exec app php artisan db:seed  # Seed database"
