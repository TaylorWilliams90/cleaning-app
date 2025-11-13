<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller; // Don't forget to extend the base Controller
use App\Models\QuoteRequest;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Http\Request;
use Inertia\Inertia;

class QuoteController extends Controller
{
    /**
     * Display a listing of all quote requests for the admin.
     */
    public function destroy(QuoteRequest $quoteRequest)
    {
        $quoteRequest->delete();

        // Redirect back to the index page with a success message
        return Redirect::route('admin.quotes.index')
            ->with('success', "Quote request #{$quoteRequest->id} has been permanently deleted.");
    }
    public function index()
    {
        // Fetch all quote requests, ordered by newest first ('New' status first is a bonus)
        $quotes = QuoteRequest::orderByRaw("FIELD(status, 'New', 'Processing', 'Quoted', 'Archived')")
                              ->orderBy('created_at', 'desc')
                              ->paginate(15); // Good practice to paginate large lists

        // Render the Inertia page and pass the quote data as a prop
        return Inertia::render('Admin/QuoteIndex', [
            'quotes' => $quotes,
        ]);
    }

    public function show(QuoteRequest $quoteRequest)
    {
        // Inertia's resource sharing means the user is already available.
        // We only need to pass the specific quote request object.
        return Inertia::render('Admin/QuoteShow', [
            'quote' => $quoteRequest->load('user'), // Load the associated user if available
        ]);
    }
    

    /**
     * Update the status of the specified quote request.
     */
    public function update(Request $request, QuoteRequest $quoteRequest)
    {
        $validated = $request->validate([
            'status' => 'required|in:New,Processing,Quoted,Archived',
        ]);

        $quoteRequest->update([
            'status' => $validated['status'],
        ]);

        // Redirect back to the detail page with a success message
        return Redirect::back()
            ->with('success', "Quote request status updated to {$validated['status']}!");
    }
}
