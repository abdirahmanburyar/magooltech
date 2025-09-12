<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\Post;
use App\Models\Portfolio;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Partner;
use App\Models\Slide;
use App\Models\Gallery;
use App\Models\Testimonial;
use App\Models\Team;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = [
            'services' => Service::count(),
            'posts' => Post::count(),
            'portfolios' => Portfolio::count(),
            'contacts' => Contact::count(),
            'users' => User::count(),
        ];

        $recentPosts = Post::latest()->limit(5)->get();
        $recentPortfolios = Portfolio::latest()->limit(5)->get();
        $recentContacts = Contact::latest()->limit(5)->get();
        $recentUsers = User::latest()->limit(5)->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentPosts' => $recentPosts,
            'recentPortfolios' => $recentPortfolios,
            'recentContacts' => $recentContacts,
            'recentUsers' => $recentUsers,
        ]);
    }

    public function services()
    {
        $services = Service::orderBy('sort_order')->get();

        return Inertia::render('Admin/Services', [
            'services' => $services,
        ]);
    }

    public function createService()
    {
        return Inertia::render('Admin/ServiceForm');
    }

    public function storeService()
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:services,slug',
            'description' => 'required|string',
            'short_description' => 'nullable|string',
            'content' => 'nullable|string',
            'category' => 'nullable|string|max:255',
            'features' => 'nullable|array',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        Service::create($validated);

        return redirect()->route('admin.services')
            ->with('success', 'Service created successfully.');
    }

    public function editService(Service $service)
    {
        return Inertia::render('Admin/ServiceForm', [
            'service' => $service,
        ]);
    }

    public function updateService(Service $service)
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:services,slug,' . $service->id,
            'description' => 'required|string',
            'short_description' => 'nullable|string',
            'content' => 'nullable|string',
            'category' => 'nullable|string|max:255',
            'features' => 'nullable|array',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $service->update($validated);

        return redirect()->route('admin.services')
            ->with('success', 'Service updated successfully.');
    }

    public function destroyService(Service $service)
    {
        $service->delete();

        return redirect()->route('admin.services')
            ->with('success', 'Service deleted successfully.');
    }

    public function posts()
    {
        $posts = Post::with('user')->latest()->get();

        return Inertia::render('Admin/Posts', [
            'posts' => $posts,
        ]);
    }

    public function portfolio()
    {
        $portfolios = Portfolio::latest()->get();

        return Inertia::render('Admin/Portfolio', [
            'portfolios' => $portfolios,
        ]);
    }

    public function createPost()
    {
        return Inertia::render('Admin/PostForm');
    }

    public function storePost()
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'required|string',
            'image' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'author' => 'nullable|string|max:255',
            'author_title' => 'nullable|string|max:255',
            'tags' => 'nullable|array',
            'status' => 'required|in:draft,published,archived',
            'published_at' => 'nullable|date',
        ]);

        Post::create($validated);
        return redirect()->route('admin.posts')->with('success', 'Blog post created successfully.');
    }

    public function editPost(Post $post)
    {
        return Inertia::render('Admin/PostForm', ['post' => $post]);
    }

    public function updatePost(Post $post)
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'required|string',
            'image' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:255',
            'author' => 'nullable|string|max:255',
            'author_title' => 'nullable|string|max:255',
            'tags' => 'nullable|array',
            'status' => 'required|in:draft,published,archived',
            'published_at' => 'nullable|date',
        ]);

        $post->update($validated);
        return redirect()->route('admin.posts')->with('success', 'Blog post updated successfully.');
    }

    public function destroyPost(Post $post)
    {
        $post->delete();
        return redirect()->route('admin.posts')->with('success', 'Blog post deleted successfully.');
    }

    public function createPortfolio()
    {
        return Inertia::render('Admin/PortfolioForm');
    }

    public function storePortfolio()
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:1000',
            'content' => 'nullable|string',
            'client_name' => 'nullable|string|max:255',
            'images' => 'nullable|array', // JSON array of image paths
            'is_featured' => 'boolean',
            'status' => 'required|in:draft,published,archived',
            'sort_order' => 'integer|min:0',
        ]);

        // Handle array fields - they might come as arrays or JSON strings
        if (isset($validated['images']) && is_string($validated['images'])) {
            $validated['images'] = json_decode($validated['images'], true);
        }

        Portfolio::create($validated);
        return redirect()->route('admin.portfolio')->with('success', 'Portfolio item created successfully.');
    }

    public function editPortfolio(Portfolio $portfolio)
    {
        return Inertia::render('Admin/PortfolioForm', ['portfolio' => $portfolio]);
    }

    public function updatePortfolio(Portfolio $portfolio)
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'client_name' => 'nullable|string|max:255',
            'images' => 'nullable|array', // JSON array of image paths
            'is_featured' => 'boolean',
            'status' => 'required|in:draft,published,archived',
        ]);

        // Handle array fields - they might come as arrays or JSON strings
        if (isset($validated['images']) && is_string($validated['images'])) {
            $validated['images'] = json_decode($validated['images'], true);
        }

        $portfolio->update($validated);
        return redirect()->route('admin.portfolio')->with('success', 'Portfolio item updated successfully.');
    }

    public function destroyPortfolio(Portfolio $portfolio)
    {
        $portfolio->delete();
        return redirect()->route('admin.portfolio')->with('success', 'Portfolio item deleted successfully.');
    }

    // Portfolio Image Upload Methods
    public function uploadPortfolioImage(Request $request)
    {
        try {
            $request->validate([
                'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120', // 5MB max
            ]);

            $imagePath = $request->file('image')->store('portfolio', 'public');
            
            return response()->json([
                'success' => true,
                'image_path' => $imagePath,
                'image_url' => asset('storage/' . $imagePath)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to upload image: ' . $e->getMessage()
            ], 500);
        }
    }

    public function deletePortfolioImage(Request $request)
    {
        try {
            $request->validate([
                'image_path' => 'required|string',
            ]);

            $imagePath = $request->image_path;
            
            // Remove storage/ prefix if present
            if (str_starts_with($imagePath, 'storage/')) {
                $imagePath = str_replace('storage/', '', $imagePath);
            }

            if (\Storage::disk('public')->exists($imagePath)) {
                \Storage::disk('public')->delete($imagePath);
            }

            return response()->json([
                'success' => true,
                'message' => 'Image deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete image: ' . $e->getMessage()
            ], 500);
        }
    }

    public function contacts()
    {
        $contacts = Contact::latest()->get();

        return Inertia::render('Admin/Contacts', [
            'contacts' => $contacts,
        ]);
    }

    public function users()
    {
        $users = User::latest()->get();

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function createUser()
    {
        return Inertia::render('Admin/UserForm');
    }

    public function storeUser()
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        User::create($validated);

        return redirect()->route('admin.users')
            ->with('success', 'User created successfully.');
    }

    public function editUser(User $user)
    {
        return Inertia::render('Admin/UserForm', [
            'user' => $user,
        ]);
    }

    public function updateUser(User $user)
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return redirect()->route('admin.users')
            ->with('success', 'User updated successfully.');
    }

    public function destroyUser(User $user)
    {
        // Prevent deleting the current user
        if ($user->id === auth()->id()) {
            return redirect()->route('admin.users')
                ->with('error', 'You cannot delete your own account.');
        }

        $user->delete();

        return redirect()->route('admin.users')
            ->with('success', 'User deleted successfully.');
    }

    // Partners
    public function partners()
    {
        $partners = Partner::orderBy('sort_order')->get();
        return Inertia::render('Admin/Partners', ['partners' => $partners]);
    }

    public function createPartner()
    {
        return Inertia::render('Admin/PartnerForm');
    }

    public function storePartner()
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'logo' => 'required|string|max:255',
            'website' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        Partner::create($validated);
        return redirect()->route('admin.partners')->with('success', 'Partner created successfully.');
    }

    public function editPartner(Partner $partner)
    {
        return Inertia::render('Admin/PartnerForm', ['partner' => $partner]);
    }

    public function updatePartner(Partner $partner)
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'logo' => 'required|string|max:255',
            'website' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $partner->update($validated);
        return redirect()->route('admin.partners')->with('success', 'Partner updated successfully.');
    }

    public function destroyPartner(Partner $partner)
    {
        $partner->delete();
        return redirect()->route('admin.partners')->with('success', 'Partner deleted successfully.');
    }

    // Slides
    public function slides()
    {
        $slides = Slide::orderBy('sort_order')->get();
        return Inertia::render('Admin/Slides', ['slides' => $slides]);
    }

    public function createSlide()
    {
        return Inertia::render('Admin/SlideForm');
    }

    public function storeSlide()
    {
        $validated = request()->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
            'is_active' => 'nullable|in:0,1,true,false',
            'is_published' => 'nullable|in:0,1,true,false',
            'sort_order' => 'integer|min:0',
        ]);

        // Convert string boolean values to actual booleans
        $validated['is_active'] = filter_var($validated['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN);
        $validated['is_published'] = filter_var($validated['is_published'] ?? false, FILTER_VALIDATE_BOOLEAN);

        // Store the uploaded file
        $imagePath = request()->file('image')->store('slides', 'public');
        $validated['image'] = $imagePath;

        Slide::create($validated);
        return redirect()->route('admin.slides')->with('success', 'Slide created successfully.');
    }

    public function editSlide(Slide $slide)
    {
        return Inertia::render('Admin/SlideForm', ['slide' => $slide]);
    }

    public function updateSlide(Slide $slide)
    {
        // Check if we have a file upload
        if (request()->hasFile('image')) {
            $validated = request()->validate([
                'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
                'is_active' => 'nullable|in:0,1,true,false',
                'is_published' => 'nullable|in:0,1,true,false',
                'sort_order' => 'integer|min:0',
            ]);
            
            // Convert string boolean values to actual booleans
            $validated['is_active'] = filter_var($validated['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN);
            $validated['is_published'] = filter_var($validated['is_published'] ?? false, FILTER_VALIDATE_BOOLEAN);
            
            // Delete old image if exists
            if ($slide->image && \Storage::disk('public')->exists($slide->image)) {
                \Storage::disk('public')->delete($slide->image);
            }
            $imagePath = request()->file('image')->store('slides', 'public');
            $validated['image'] = $imagePath;
        } else {
            $validated = request()->validate([
                'image' => 'required|string|max:255',
                'is_active' => 'nullable|in:0,1,true,false',
                'is_published' => 'nullable|in:0,1,true,false',
                'sort_order' => 'integer|min:0',
            ]);
            
            // Convert string boolean values to actual booleans
            $validated['is_active'] = filter_var($validated['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN);
            $validated['is_published'] = filter_var($validated['is_published'] ?? false, FILTER_VALIDATE_BOOLEAN);
            
            // Keep existing image
            $validated['image'] = $slide->image;
        }

        $slide->update($validated);
        return redirect()->route('admin.slides')->with('success', 'Slide updated successfully.');
    }

    public function destroySlide(Slide $slide)
    {
        $slide->delete();
        return redirect()->route('admin.slides')->with('success', 'Slide deleted successfully.');
    }

    // Gallery
    public function gallery()
    {
        $galleries = Gallery::orderBy('sort_order')->get();
        return Inertia::render('Admin/Gallery', ['galleries' => $galleries]);
    }

    public function createGallery()
    {
        return Inertia::render('Admin/GalleryForm');
    }

    public function storeGallery()
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'images' => 'required|array|min:1',
            'images.*' => 'string',
            'category' => 'nullable|string|max:255',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        Gallery::create($validated);
        return redirect()->route('admin.gallery')->with('success', 'Gallery item created successfully.');
    }

    public function editGallery(Gallery $gallery)
    {
        return Inertia::render('Admin/GalleryForm', ['gallery' => $gallery]);
    }

    public function updateGallery(Gallery $gallery)
    {
        $validated = request()->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'images' => 'required|array|min:1',
            'images.*' => 'string',
            'category' => 'nullable|string|max:255',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $gallery->update($validated);
        return redirect()->route('admin.gallery')->with('success', 'Gallery item updated successfully.');
    }

    public function destroyGallery(Gallery $gallery)
    {
        $gallery->delete();
        return redirect()->route('admin.gallery')->with('success', 'Gallery item deleted successfully.');
    }

    // Testimonials
    public function testimonials()
    {
        $testimonials = Testimonial::orderBy('sort_order')->get();
        return Inertia::render('Admin/Testimonials', ['testimonials' => $testimonials]);
    }

    public function createTestimonial()
    {
        return Inertia::render('Admin/TestimonialForm');
    }

    public function storeTestimonial()
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'position' => 'nullable|string|max:255',
            'company' => 'nullable|string|max:255',
            'avatar' => 'nullable|string|max:255',
            'content' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        Testimonial::create($validated);
        return redirect()->route('admin.testimonials')->with('success', 'Testimonial created successfully.');
    }

    public function editTestimonial(Testimonial $testimonial)
    {
        return Inertia::render('Admin/TestimonialForm', ['testimonial' => $testimonial]);
    }

    public function updateTestimonial(Testimonial $testimonial)
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'position' => 'nullable|string|max:255',
            'company' => 'nullable|string|max:255',
            'avatar' => 'nullable|string|max:255',
            'content' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $testimonial->update($validated);
        return redirect()->route('admin.testimonials')->with('success', 'Testimonial updated successfully.');
    }

    public function destroyTestimonial(Testimonial $testimonial)
    {
        $testimonial->delete();
        return redirect()->route('admin.testimonials')->with('success', 'Testimonial deleted successfully.');
    }

    // Team
    public function team()
    {
        $teams = Team::orderBy('sort_order')->get();
        return Inertia::render('Admin/Team', ['teams' => $teams]);
    }

    public function createTeam()
    {
        return Inertia::render('Admin/TeamForm');
    }

    public function storeTeam()
    {
        
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'avatar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120', // 5MB max
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'social_links' => 'nullable|array', // Will be JSON encoded
            'qualifications' => 'nullable|string',
            'certifications' => 'nullable|array', // Will be JSON encoded
            'skills' => 'nullable|array', // Will be JSON encoded
            'experience_years' => 'nullable|integer|min:0',
            'department' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'join_date' => 'nullable|date',
            'achievements' => 'nullable|string',
            'languages' => 'nullable|array', // Will be JSON encoded
            'interests' => 'nullable|string',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        // Handle file upload
        if (request()->hasFile('avatar')) {
            $avatarPath = request()->file('avatar')->store('team-avatars', 'public');
            $validated['avatar'] = $avatarPath;
        }

        // Handle array fields - they might come as arrays or JSON strings
        $validated['social_links'] = is_string($validated['social_links'] ?? null) 
            ? json_decode($validated['social_links'], true) ?? [] 
            : ($validated['social_links'] ?? []);
        $validated['certifications'] = is_string($validated['certifications'] ?? null) 
            ? json_decode($validated['certifications'], true) ?? [] 
            : ($validated['certifications'] ?? []);
        $validated['skills'] = is_string($validated['skills'] ?? null) 
            ? json_decode($validated['skills'], true) ?? [] 
            : ($validated['skills'] ?? []);
        $validated['languages'] = is_string($validated['languages'] ?? null) 
            ? json_decode($validated['languages'], true) ?? [] 
            : ($validated['languages'] ?? []);

        Team::create($validated);
        return redirect()->route('admin.team')->with('success', 'Team member created successfully.');
    }

    public function editTeam(Team $team)
    {
        return Inertia::render('Admin/TeamForm', ['team' => $team]);
    }

    public function updateTeam(Team $team)
    {
        
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'avatar' => 'nullable|string|max:255', // Can be existing path or new file
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'social_links' => 'nullable|array', // Will be JSON encoded
            'qualifications' => 'nullable|string',
            'certifications' => 'nullable|array', // Will be JSON encoded
            'skills' => 'nullable|array', // Will be JSON encoded
            'experience_years' => 'nullable|integer|min:0',
            'department' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'join_date' => 'nullable|date',
            'achievements' => 'nullable|string',
            'languages' => 'nullable|array', // Will be JSON encoded
            'interests' => 'nullable|string',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        // Handle file upload
        if (request()->hasFile('avatar')) {
            // Delete old avatar if exists
            if ($team->avatar && \Storage::disk('public')->exists($team->avatar)) {
                \Storage::disk('public')->delete($team->avatar);
            }
            
            $avatarPath = request()->file('avatar')->store('team-avatars', 'public');
            $validated['avatar'] = $avatarPath;
        } else {
            // Keep existing avatar if no new file is uploaded
            $validated['avatar'] = $team->avatar;
        }

        // Handle array fields - they might come as arrays or JSON strings
        $validated['social_links'] = is_string($validated['social_links'] ?? null) 
            ? json_decode($validated['social_links'], true) ?? [] 
            : ($validated['social_links'] ?? []);
        $validated['certifications'] = is_string($validated['certifications'] ?? null) 
            ? json_decode($validated['certifications'], true) ?? [] 
            : ($validated['certifications'] ?? []);
        $validated['skills'] = is_string($validated['skills'] ?? null) 
            ? json_decode($validated['skills'], true) ?? [] 
            : ($validated['skills'] ?? []);
        $validated['languages'] = is_string($validated['languages'] ?? null) 
            ? json_decode($validated['languages'], true) ?? [] 
            : ($validated['languages'] ?? []);

        $team->update($validated);
        return redirect()->route('admin.team')->with('success', 'Team member updated successfully.');
    }

    public function destroyTeam(Team $team)
    {
        $team->delete();
        return redirect()->route('admin.team')->with('success', 'Team member deleted successfully.');
    }
}
