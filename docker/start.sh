#!/bin/bash

# Fix git ownership issue
git config --global --add safe.directory /var/www/html

# Fix permissions for the application directory
chown -R www-data:www-data /var/www/html
chmod -R 755 /var/www/html

# Ensure correct database configuration
echo "Setting correct database configuration..."
sed -i 's/DB_HOST=127.0.0.1/DB_HOST=mysql/' .env
sed -i 's/DB_DATABASE=.*/DB_DATABASE=magooltech/' .env
sed -i 's/DB_USERNAME=.*/DB_USERNAME=magooltech/' .env
sed -i 's/DB_PASSWORD=.*/DB_PASSWORD=magooltech_password/' .env

# Wait for MySQL to be ready
echo "Waiting for MySQL to be ready..."
while ! php -r "
try {
    \$pdo = new PDO('mysql:host=mysql;port=3306', 'magooltech', 'magooltech_password');
    echo 'MySQL is ready!' . PHP_EOL;
    exit(0);
} catch (Exception \$e) {
    exit(1);
}
"; do
    echo "MySQL is not ready yet, waiting..."
    sleep 2
done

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

# Run database migrations
echo "Running database migrations..."
php artisan migrate --force

# Create storage symlink if it doesn't exist
if [ ! -L "public/storage" ]; then
    echo "Creating storage symlink..."
    php artisan storage:link
fi

# Switch to www-data user and start the Laravel development server
exec su -s /bin/bash -c "php artisan serve --host=0.0.0.0 --port=3000" www-data
