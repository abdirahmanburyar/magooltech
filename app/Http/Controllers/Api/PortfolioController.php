<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\Request;

class PortfolioController extends Controller
{
    public function index(Request $request)
    {
        $query = Portfolio::published();

        if ($request->has('featured')) {
            $query->featured();
        }

        if ($request->has('limit')) {
            $query->limit($request->limit);
        }

        $portfolios = $query->ordered()->get();

        return response()->json([
            'success' => true,
            'data' => $portfolios
        ]);
    }

    public function show(Portfolio $portfolio)
    {
        if ($portfolio->status !== 'published') {
            return response()->json([
                'success' => false,
                'message' => 'Portfolio not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $portfolio
        ]);
    }
}
