<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $query = Post::published()->with('user');

        if ($request->has('featured')) {
            $query->featured();
        }

        if ($request->has('limit')) {
            $query->limit($request->limit);
        }

        $posts = $query->orderBy('published_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $posts
        ]);
    }

    public function show(Post $post)
    {
        if ($post->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Post not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $post->load('user')
        ]);
    }
}
