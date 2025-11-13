<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller; // Don't forget to extend the base Controller
use App\Models\QuoteRequest;
use App\Models\User;
use App\Notifications\NewQuoteRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;

class QuoteRequestController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validation (Laravel handles the request validation!)
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'phone'   => 'nullable|string|max:20',
            'address' => 'required|string',
            'details' => 'nullable|string',
        ]);

        // 2. Database Insertion
        $quoteRequest = QuoteRequest::create([
            'user_id' => auth()->id(), // Use the logged-in user's ID
            'name'    => $validated['name'],
            'email'   => $validated['email'],
            'phone'   => $validated['phone'] ?? null,
            'address' => $validated['address'],
            'details' => $validated['details'] ?? null,
            'status'  => 'New',
        ]);

         $admins = User::where('role', 'admin')->get();

        foreach ($admins as $admin) {
            $admin->notify(new NewQuoteRequest($quoteRequest));
        }

        // 3. Inertia Response: Redirect back with a success flash message
        return Redirect::route('dashboard')
            ->with('success', 'Quote request submitted! We will contact you soon.');
    }
}