# Magool Tech Solutions - Laravel 12 + React Website

A modern, professional website built with Laravel 12 backend and React frontend, featuring a complete admin panel and content management system.

## 🚀 Features

### Frontend
- **Modern React UI** with Tailwind CSS
- **Responsive Design** for all devices
- **Interactive Components** with smooth animations
- **SEO Optimized** with proper meta tags
- **Fast Loading** with optimized assets

### Backend
- **Laravel 12** with latest features
- **RESTful API** for frontend communication
- **Admin Panel** with full CRUD operations
- **User Authentication** with roles & permissions
- **File Upload** with image optimization
- **Database Migrations** for easy setup

### Admin Panel
- **Dashboard** with analytics and overview
- **Content Management** for services, posts, portfolio
- **User Management** with role-based access
- **Contact Management** with status tracking
- **Media Library** for file management

## 🛠️ Technology Stack

- **Backend**: Laravel 12, PHP 8.2+
- **Frontend**: React 18, Inertia.js
- **Styling**: Tailwind CSS
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Sanctum
- **File Storage**: Laravel Media Library
- **Icons**: Lucide React

## 📦 Installation

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- MySQL/PostgreSQL

### 1. Clone and Install Dependencies
```bash
# Install PHP dependencies
composer install

# Install Node.js dependencies
npm install
```

### 2. Environment Setup
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure your database in .env file
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=magooltech
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 3. Database Setup
```bash
# Run migrations
php artisan migrate

# Seed the database with sample data
php artisan db:seed
```

### 4. Build Assets
```bash
# Build for development
npm run dev

# Build for production
npm run build
```

### 5. Start Development Servers
```bash
# Start Laravel server
php artisan serve

# Start Vite dev server (in another terminal)
npm run dev
```

## 🎯 Usage

### Frontend Routes
- `/` - Homepage
- `/about` - About page
- `/services` - Services listing
- `/portfolio` - Portfolio showcase
- `/blog` - Blog posts
- `/contact` - Contact form

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/services` - Manage services
- `/admin/posts` - Manage blog posts
- `/admin/portfolio` - Manage portfolio
- `/admin/contacts` - Manage contact inquiries
- `/admin/users` - User management

### API Endpoints
- `GET /api/v1/services` - Get all services
- `GET /api/v1/posts` - Get all posts
- `GET /api/v1/portfolios` - Get all portfolios
- `POST /api/v1/contact` - Submit contact form

## 📁 Project Structure

```
magooltech/
├── app/
│   ├── Http/Controllers/Api/     # API controllers
│   ├── Models/                   # Eloquent models
│   └── ...
├── database/
│   ├── migrations/               # Database migrations
│   └── seeders/                  # Database seeders
├── resources/
│   ├── js/
│   │   ├── Components/           # React components
│   │   ├── Layouts/              # Layout components
│   │   └── Pages/                # Page components
│   └── css/                      # Stylesheets
├── routes/
│   ├── api.php                   # API routes
│   └── web.php                   # Web routes
└── public/
    └── assets/                   # Public assets
```

## 🔧 Configuration

### Admin Panel Access
1. Create an admin user: `php artisan make:seeder AdminUserSeeder`
2. Run the seeder: `php artisan db:seed --class=AdminUserSeeder`
3. Login with admin credentials

### File Uploads
- Images are automatically optimized using Intervention Image
- Files are stored in `storage/app/public`
- Create symlink: `php artisan storage:link`

### Email Configuration
Configure SMTP settings in `.env` for contact form notifications:
```env
MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-password
MAIL_ENCRYPTION=tls
```

## 🚀 Deployment

### Production Build
```bash
# Install dependencies
composer install --optimize-autoloader --no-dev
npm ci
npm run build

# Run migrations
php artisan migrate --force

# Cache configuration
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Environment Variables
Set the following in production:
- `APP_ENV=production`
- `APP_DEBUG=false`
- `DB_*` - Database credentials
- `MAIL_*` - Email configuration

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support, email info@magooltech.com or create an issue in the repository.

---

**Magool Tech Solutions** - Empowering Businesses with Smart Digital Solutions