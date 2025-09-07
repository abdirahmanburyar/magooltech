<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Post;
use App\Models\Portfolio;
use App\Models\Contact;
use App\Models\Slide;
use App\Models\Partner;
use App\Models\Gallery;
use App\Models\Testimonial;
use App\Models\Team;
use Inertia\Inertia;

class PageController extends Controller
{
    public function home()
    {
        $services = Service::where('is_active', true)
            ->orderBy('sort_order')
            ->limit(4)
            ->get();

        $posts = Post::where('status', 'published')
            ->whereNotNull('published_at')
            ->orderBy('published_at', 'desc')
            ->limit(3)
            ->get();

        $portfolios = Portfolio::where('status', 'published')
            ->where('is_featured', true)
            ->orderBy('project_date', 'desc')
            ->limit(6)
            ->get();

        $slides = Slide::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $partners = Partner::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $testimonials = Testimonial::where('is_active', true)
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->limit(6)
            ->get();

        return Inertia::render('Welcome', [
            'services' => $services,
            'posts' => $posts,
            'portfolios' => $portfolios,
            'slides' => $slides,
            'partners' => $partners,
            'testimonials' => $testimonials,
        ]);
    }

    public function about()
    {
        $team = Team::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $testimonials = Testimonial::where('is_active', true)
            ->orderBy('sort_order')
            ->limit(4)
            ->get();

        return Inertia::render('About', [
            'team' => $team,
            'testimonials' => $testimonials,
        ]);
    }

    public function services()
    {
        $services = Service::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('Services', [
            'services' => $services,
        ]);
    }

    public function service($slug)
    {
        $service = Service::where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        $relatedServices = Service::where('is_active', true)
            ->where('id', '!=', $service->id)
            ->where('category', $service->category)
            ->limit(3)
            ->get();

        return Inertia::render('ServiceDetail', [
            'service' => $service,
            'relatedServices' => $relatedServices,
        ]);
    }

    public function portfolio()
    {
        $portfolios = Portfolio::where('status', 'published')
            ->orderBy('project_date', 'desc')
            ->get();

        return Inertia::render('Portfolio', [
            'portfolios' => $portfolios,
        ]);
    }

    public function portfolioDetail($slug)
    {
        $portfolio = Portfolio::where('slug', $slug)
            ->firstOrFail();

        $relatedPortfolios = Portfolio::where('id', '!=', $portfolio->id)
            ->where('category', $portfolio->category)
            ->limit(3)
            ->get();

        return Inertia::render('PortfolioDetail', [
            'portfolio' => $portfolio,
            'relatedPortfolios' => $relatedPortfolios,
        ]);
    }

    public function blog()
    {
        $posts = Post::where('status', 'published')
            ->whereNotNull('published_at')
            ->orderBy('published_at', 'desc')
            ->paginate(9);

        return Inertia::render('Blog', [
            'posts' => $posts,
        ]);
    }

    public function post($slug)
    {
        $post = Post::where('slug', $slug)
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->firstOrFail();

        $relatedPosts = Post::where('status', 'published')
            ->where('id', '!=', $post->id)
            ->where('category', $post->category)
            ->limit(3)
            ->get();

        return Inertia::render('PostDetail', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
        ]);
    }

    public function contact()
    {
        return Inertia::render('Contact');
    }

    public function gallery()
    {
        $galleries = Gallery::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $categories = Gallery::where('is_active', true)
            ->distinct()
            ->pluck('category')
            ->filter()
            ->values();

        return Inertia::render('Gallery', [
            'galleries' => $galleries,
            'categories' => $categories,
        ]);
    }

    public function teamMember($slug)
    {
        $member = Team::where('is_active', true)
            ->where('slug', $slug)
            ->firstOrFail();

        // Get other team members for "Meet the Team" section
        $otherMembers = Team::where('is_active', true)
            ->where('id', '!=', $member->id)
            ->orderBy('sort_order')
            ->limit(4)
            ->get();

        return Inertia::render('TeamMember', [
            'member' => $member,
            'otherMembers' => $otherMembers,
        ]);
    }

    public function storeContact()
    {
        $validated = request()->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'company' => 'nullable|string|max:255',
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string|max:2000',
        ]);

        Contact::create($validated);

        return back()->with('success', 'Thank you for your message! We will get back to you soon.');
    }
}
