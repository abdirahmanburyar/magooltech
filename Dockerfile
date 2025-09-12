# Use PHP 8.2 with FPM
FROM php:8.2-fpm

# Set working directory
WORKDIR /var/www/html

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libzip-dev \
    zip \
    unzip \
    supervisor \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip

# Install Node.js 20
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy application files
COPY . .

# Create necessary directories
RUN mkdir -p storage/app/public/portfolio \
    && mkdir -p storage/logs \
    && mkdir -p bootstrap/cache

# Create .env file for Docker environment
RUN echo "APP_NAME=MagoolTech" > .env \
    && echo "APP_ENV=production" >> .env \
    && echo "APP_KEY=" >> .env \
    && echo "APP_DEBUG=false" >> .env \
    && echo "APP_URL=http://localhost:3000" >> .env \
    && echo "" >> .env \
    && echo "LOG_CHANNEL=stack" >> .env \
    && echo "LOG_DEPRECATIONS_CHANNEL=null" >> .env \
    && echo "LOG_LEVEL=debug" >> .env \
    && echo "" >> .env \
    && echo "DB_CONNECTION=mysql" >> .env \
    && echo "DB_HOST=mysql" >> .env \
    && echo "DB_PORT=3306" >> .env \
    && echo "DB_DATABASE=magooltech" >> .env \
    && echo "DB_USERNAME=magooltech" >> .env \
    && echo "DB_PASSWORD=magooltech_password" >> .env \
    && echo "" >> .env \
    && echo "BROADCAST_DRIVER=log" >> .env \
    && echo "CACHE_DRIVER=redis" >> .env \
    && echo "FILESYSTEM_DISK=local" >> .env \
    && echo "QUEUE_CONNECTION=redis" >> .env \
    && echo "SESSION_DRIVER=redis" >> .env \
    && echo "SESSION_LIFETIME=120" >> .env \
    && echo "" >> .env \
    && echo "REDIS_HOST=redis" >> .env \
    && echo "REDIS_PASSWORD=null" >> .env \
    && echo "REDIS_PORT=6379" >> .env

# Install PHP dependencies
RUN composer install --no-dev --optimize-autoloader --no-interaction

# Install Node.js dependencies and build assets
RUN npm cache clean --force \
    && npm install --no-audit --no-fund \
    && npm run build

# Set permissions
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html/storage \
    && chmod -R 755 /var/www/html/bootstrap/cache

# Copy Supervisor configuration
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Generate application key and create storage symlink
RUN php artisan key:generate --no-interaction \
    && php artisan storage:link

# Expose port 3000
EXPOSE 3000

# Start supervisor
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
