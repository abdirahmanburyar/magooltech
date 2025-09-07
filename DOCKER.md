# Docker Setup for Magool Tech Solutions

This document provides instructions for running the Magool Tech Solutions application using Docker and Docker Compose.

## Prerequisites

- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Docker Compose
- Git

## Quick Start

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd magooltech
   ```

2. **Run the setup script**:
   ```bash
   ./docker-setup.sh
   ```

   This script will:
   - Check Docker installation
   - Copy environment configuration
   - Generate application key
   - Build and start containers
   - Run database migrations and seeding

3. **Access the application**:
   - Web Application: http://localhost (proxied by Nginx)
   - Direct Laravel App: http://localhost:3000
   - Admin Panel: http://localhost/admin
   - MySQL: localhost:3306
   - Redis: localhost:6379

## Manual Setup

If you prefer to set up manually:

1. **Copy environment file**:
   ```bash
   cp docker.env .env
   ```

2. **Generate application key**:
   ```bash
   docker run --rm -v $(pwd):/app -w /app php:8.2-cli php artisan key:generate
   ```

3. **Build and start containers**:
   ```bash
   docker-compose up -d --build
   ```

4. **Run Laravel setup**:
   ```bash
   docker-compose exec app php artisan migrate --seed
   docker-compose exec app php artisan storage:link
   ```

## Docker Management

Use the provided management script for common operations:

```bash
# Start the application
./docker-commands.sh start

# Stop the application
./docker-commands.sh stop

# Restart the application
./docker-commands.sh restart

# View logs
./docker-commands.sh logs

# Access application shell
./docker-commands.sh shell

# Run migrations
./docker-commands.sh migrate

# Seed database
./docker-commands.sh seed

# Clear cache
./docker-commands.sh cache

# Build frontend assets
./docker-commands.sh build-assets

# Check container status
./docker-commands.sh status

# Clean up resources
./docker-commands.sh clean
```

## Docker Compose Services

### Application (app)
- **Image**: Custom Laravel application
- **Port**: 3000:3000
- **Dependencies**: MySQL, Redis
- **Features**: PHP-FPM, Laravel development server
- **Health Check**: /health endpoint

### Database (mysql)
- **Image**: MySQL 8.0
- **Port**: 3306:3306
- **Database**: magooltech
- **Credentials**: magooltech/magooltech_password
- **Health Check**: MySQL ping
- **Persistence**: Docker volume for data

### Cache (redis)
- **Image**: Redis 7 Alpine
- **Port**: 6379:6379
- **Purpose**: Session storage, caching
- **Health Check**: Redis ping

### Web Server (nginx)
- **Image**: Nginx Alpine
- **Port**: 80:80, 443:443
- **Purpose**: Reverse proxy to Laravel app
- **Features**: Static file serving, load balancing

## Environment Configuration

The Docker environment uses the following key configurations:

- **Database**: MySQL with persistent volume
- **Cache**: Redis for sessions and caching
- **Storage**: Local storage with proper permissions
- **Security**: Nginx with security headers
- **Performance**: Gzip compression, static asset caching

## File Structure

```
magooltech/
├── docker/
│   ├── nginx.conf          # Nginx configuration
│   ├── supervisord.conf    # Supervisor configuration
│   └── mysql/
│       └── init.sql        # MySQL initialization
├── docker-compose.yml      # Docker Compose configuration
├── Dockerfile             # Application Dockerfile
├── docker.env             # Docker environment template
├── docker-setup.sh        # Setup script
├── docker-commands.sh     # Management script
└── .dockerignore          # Docker ignore file
```

## Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   # Check what's using the port
   netstat -tulpn | grep :8000
   # Stop conflicting services or change ports in docker-compose.yml
   ```

2. **Permission issues**:
   ```bash
   # Fix storage permissions
   docker-compose exec app chown -R www-data:www-data storage
   docker-compose exec app chmod -R 755 storage
   ```

3. **Database connection issues**:
   ```bash
   # Check if MySQL is running
   docker-compose ps mysql
   # Check logs
   docker-compose logs mysql
   ```

4. **Application not loading**:
   ```bash
   # Check application logs
   docker-compose logs app
   # Clear cache
   ./docker-commands.sh cache
   ```

### Reset Everything

To completely reset the application:

```bash
# Stop and remove all containers and volumes
docker-compose down -v
docker system prune -f

# Rebuild and restart
./docker-setup.sh
```

## Development

For development with hot reloading:

1. **Start containers**:
   ```bash
   docker-compose up -d
   ```

2. **Install dependencies** (if needed):
   ```bash
   ./docker-commands.sh npm
   ```

3. **Build assets**:
   ```bash
   ./docker-commands.sh build-assets
   ```

4. **Access application shell for development**:
   ```bash
   ./docker-commands.sh shell
   ```

## Production Deployment

For production deployment:

1. **Update environment variables** in `.env`
2. **Set proper APP_KEY** and database credentials
3. **Configure domain** in nginx.conf
4. **Enable SSL** if needed
5. **Set up monitoring** and logging
6. **Configure backup** for MySQL data

## Support

If you encounter issues:

1. Check the logs: `./docker-commands.sh logs`
2. Verify container status: `./docker-commands.sh status`
3. Check the troubleshooting section above
4. Review Docker and Docker Compose documentation
