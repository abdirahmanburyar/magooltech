<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\Admin\AdminController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public website pages (no authentication required)
// Health check route for Docker
Route::get('/health', function () {
    return response()->json(['status' => 'healthy', 'timestamp' => now()]);
});

Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/services', [PageController::class, 'services'])->name('services');
Route::get('/services/{slug}', [PageController::class, 'service'])->name('service.detail');
Route::get('/portfolio', [PageController::class, 'portfolio'])->name('portfolio');
Route::get('/portfolio/{uuid}', [PageController::class, 'portfolioDetail'])->name('portfolio.detail');
Route::get('/blog', [PageController::class, 'blog'])->name('blog');
Route::get('/blog/{slug}', [PageController::class, 'post'])->name('post.detail');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/gallery', [PageController::class, 'gallery'])->name('gallery');
Route::get('/team/{slug}', [PageController::class, 'teamMember'])->name('team.member');
Route::post('/contact', [PageController::class, 'storeContact'])->name('contact.store');

// Admin routes (authentication required)
Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Services
    Route::get('/services', [AdminController::class, 'services'])->name('services');
    Route::get('/services/create', [AdminController::class, 'createService'])->name('services.create');
    Route::post('/services', [AdminController::class, 'storeService'])->name('services.store');
    Route::get('/services/{service}/edit', [AdminController::class, 'editService'])->name('services.edit');
    Route::put('/services/{service}', [AdminController::class, 'updateService'])->name('services.update');
    Route::delete('/services/{service}', [AdminController::class, 'destroyService'])->name('services.destroy');
    
    // Posts
    Route::get('/posts', [AdminController::class, 'posts'])->name('posts');
    Route::get('/posts/create', [AdminController::class, 'createPost'])->name('posts.create');
    Route::post('/posts', [AdminController::class, 'storePost'])->name('posts.store');
    Route::get('/posts/{post}/edit', [AdminController::class, 'editPost'])->name('posts.edit');
    Route::put('/posts/{post}', [AdminController::class, 'updatePost'])->name('posts.update');
    Route::delete('/posts/{post}', [AdminController::class, 'destroyPost'])->name('posts.destroy');
    
    // Portfolio
    Route::get('/portfolio', [AdminController::class, 'portfolio'])->name('portfolio');
    Route::get('/portfolio/create', [AdminController::class, 'createPortfolio'])->name('portfolio.create');
    Route::post('/portfolio', [AdminController::class, 'storePortfolio'])->name('portfolio.store');
    Route::get('/portfolio/{portfolio}/edit', [AdminController::class, 'editPortfolio'])->name('portfolio.edit');
    Route::put('/portfolio/{portfolio}', [AdminController::class, 'updatePortfolio'])->name('portfolio.update');
    Route::delete('/portfolio/{portfolio}', [AdminController::class, 'destroyPortfolio'])->name('portfolio.destroy');
    
    // Portfolio image upload routes
    Route::post('/portfolio/upload', [AdminController::class, 'uploadPortfolioImage'])->name('admin.portfolio.upload');
    Route::delete('/portfolio/delete-image', [AdminController::class, 'deletePortfolioImage'])->name('admin.portfolio.delete-image');
    
    // Contacts
    Route::get('/contacts', [AdminController::class, 'contacts'])->name('contacts');
    
    // Users
    Route::get('/users', [AdminController::class, 'users'])->name('users');
    Route::get('/users/create', [AdminController::class, 'createUser'])->name('users.create');
    Route::post('/users', [AdminController::class, 'storeUser'])->name('users.store');
    Route::get('/users/{user}/edit', [AdminController::class, 'editUser'])->name('users.edit');
    Route::put('/users/{user}', [AdminController::class, 'updateUser'])->name('users.update');
    Route::delete('/users/{user}', [AdminController::class, 'destroyUser'])->name('users.destroy');
    
    // Partners
    Route::get('/partners', [AdminController::class, 'partners'])->name('partners');
    Route::get('/partners/create', [AdminController::class, 'createPartner'])->name('partners.create');
    Route::post('/partners', [AdminController::class, 'storePartner'])->name('partners.store');
    Route::get('/partners/{partner}/edit', [AdminController::class, 'editPartner'])->name('partners.edit');
    Route::put('/partners/{partner}', [AdminController::class, 'updatePartner'])->name('partners.update');
    Route::delete('/partners/{partner}', [AdminController::class, 'destroyPartner'])->name('partners.destroy');
    
    // Slideshow
    Route::get('/slides', [AdminController::class, 'slides'])->name('slides');
    Route::get('/slides/create', [AdminController::class, 'createSlide'])->name('slides.create');
    Route::post('/slides', [AdminController::class, 'storeSlide'])->name('slides.store');
    Route::get('/slides/{slide}/edit', [AdminController::class, 'editSlide'])->name('slides.edit');
    Route::put('/slides/{slide}', [AdminController::class, 'updateSlide'])->name('slides.update');
    Route::delete('/slides/{slide}', [AdminController::class, 'destroySlide'])->name('slides.destroy');
    
    // Gallery
    Route::get('/gallery', [AdminController::class, 'gallery'])->name('gallery');
    Route::get('/gallery/create', [AdminController::class, 'createGallery'])->name('gallery.create');
    Route::post('/gallery', [AdminController::class, 'storeGallery'])->name('gallery.store');
    Route::get('/gallery/{gallery}/edit', [AdminController::class, 'editGallery'])->name('gallery.edit');
    Route::put('/gallery/{gallery}', [AdminController::class, 'updateGallery'])->name('gallery.update');
    Route::delete('/gallery/{gallery}', [AdminController::class, 'destroyGallery'])->name('gallery.destroy');
    
    // Gallery upload routes
    Route::post('/gallery/upload', [App\Http\Controllers\GalleryUploadController::class, 'upload'])->name('gallery.upload');
    Route::delete('/gallery/delete-image', [App\Http\Controllers\GalleryUploadController::class, 'delete'])->name('gallery.delete-image');
    
    // Testimonials
    Route::get('/testimonials', [AdminController::class, 'testimonials'])->name('testimonials');
    Route::get('/testimonials/create', [AdminController::class, 'createTestimonial'])->name('testimonials.create');
    Route::post('/testimonials', [AdminController::class, 'storeTestimonial'])->name('testimonials.store');
    Route::get('/testimonials/{testimonial}/edit', [AdminController::class, 'editTestimonial'])->name('testimonials.edit');
    Route::put('/testimonials/{testimonial}', [AdminController::class, 'updateTestimonial'])->name('testimonials.update');
    Route::delete('/testimonials/{testimonial}', [AdminController::class, 'destroyTestimonial'])->name('testimonials.destroy');
    
    // Team
    Route::get('/team', [AdminController::class, 'team'])->name('team');
    Route::get('/team/create', [AdminController::class, 'createTeam'])->name('team.create');
    Route::post('/team', [AdminController::class, 'storeTeam'])->name('team.store');
    Route::get('/team/{team}/edit', [AdminController::class, 'editTeam'])->name('team.edit');
    Route::put('/team/{team}', [AdminController::class, 'updateTeam'])->name('team.update');
    Route::delete('/team/{team}', [AdminController::class, 'destroyTeam'])->name('team.destroy');
});

// User dashboard (Breeze default - separate from admin)
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
