<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest; // Make sure this is imported
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the customer dashboard.
     */
    public function index()
    {
        // 1. Fetch the quote requests for the currently logged-in user.
        // We order them by creation date, newest first.
        $userQuotes = QuoteRequest::where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->get();
            
        // 2. Pass the fetched quotes data to the React component as a prop.
        return Inertia::render('Dashboard', [
            'quotes' => $userQuotes,
        ]);
    }
}