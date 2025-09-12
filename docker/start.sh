#!/bin/bash

# Fix git ownership issue
git config --global --add safe.directory /var/www/html

# Fix permissions for the application directory
chown -R www-data:www-data /var/www/html
chmod -R 755 /var/www/html

# Install Composer dependencies if vendor directory doesn't exist
if [ ! -d "vendor" ]; then
    echo "Installing Composer dependencies..."
    composer install --no-dev --optimize-autoloader --no-interaction
fi

# Generate application key if not set
if ! grep -q "APP_KEY=base64:" .env; then
    echo "Generating application key..."
    php artisan key:generate --no-interaction
fi

# Create storage symlink if it doesn't exist
if [ ! -L "public/storage" ]; then
    echo "Creating storage symlink..."
    php artisan storage:link
fi

# Switch to www-data user and start the Laravel development server
exec su -s /bin/bash -c "php artisan serve --host=0.0.0.0 --port=3000" www-data
