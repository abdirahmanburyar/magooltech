#!/bin/bash

# Magool Tech Solutions - Docker Management Commands

case "$1" in
    "start")
        echo "🚀 Starting Magool Tech Solutions..."
        docker-compose up -d
        echo "✅ Application started at http://localhost:8000"
        ;;
    "stop")
        echo "🛑 Stopping Magool Tech Solutions..."
        docker-compose down
        echo "✅ Application stopped"
        ;;
    "restart")
        echo "🔄 Restarting Magool Tech Solutions..."
        docker-compose down
        docker-compose up -d
        echo "✅ Application restarted at http://localhost:8000"
        ;;
    "build")
        echo "🏗️  Building Magool Tech Solutions..."
        docker-compose build --no-cache
        echo "✅ Build complete"
        ;;
    "logs")
        echo "📋 Showing application logs..."
        docker-compose logs -f app
        ;;
    "shell")
        echo "🐚 Accessing application shell..."
        docker-compose exec app bash
        ;;
    "migrate")
        echo "🗄️  Running database migrations..."
        docker-compose exec app php artisan migrate
        echo "✅ Migrations completed"
        ;;
    "seed")
        echo "🌱 Seeding database..."
        docker-compose exec app php artisan db:seed
        echo "✅ Database seeded"
        ;;
    "fresh")
        echo "🔄 Fresh migration and seeding..."
        docker-compose exec app php artisan migrate:fresh --seed
        echo "✅ Fresh migration and seeding completed"
        ;;
    "cache")
        echo "🧹 Clearing application cache..."
        docker-compose exec app php artisan cache:clear
        docker-compose exec app php artisan config:clear
        docker-compose exec app php artisan route:clear
        docker-compose exec app php artisan view:clear
        echo "✅ Cache cleared"
        ;;
    "npm")
        echo "📦 Installing npm dependencies..."
        docker-compose exec app npm install
        echo "✅ NPM dependencies installed"
        ;;
    "build-assets")
        echo "🏗️  Building frontend assets..."
        docker-compose exec app npm run build
        echo "✅ Frontend assets built"
        ;;
    "status")
        echo "📊 Container status:"
        docker-compose ps
        ;;
    "clean")
        echo "🧹 Cleaning up Docker resources..."
        docker-compose down -v
        docker system prune -f
        echo "✅ Cleanup completed"
        ;;
    *)
        echo "Magool Tech Solutions - Docker Management"
        echo ""
        echo "Usage: $0 {command}"
        echo ""
        echo "Commands:"
        echo "  start         Start the application"
        echo "  stop          Stop the application"
        echo "  restart       Restart the application"
        echo "  build         Build containers"
        echo "  logs          Show application logs"
        echo "  shell         Access application shell"
        echo "  migrate       Run database migrations"
        echo "  seed          Seed the database"
        echo "  fresh         Fresh migration and seeding"
        echo "  cache         Clear application cache"
        echo "  npm           Install npm dependencies"
        echo "  build-assets  Build frontend assets"
        echo "  status        Show container status"
        echo "  clean         Clean up Docker resources"
        ;;
esac
