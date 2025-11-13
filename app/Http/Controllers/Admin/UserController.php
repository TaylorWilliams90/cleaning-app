<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class UserController extends Controller
{
    /**
     * Display a list of all users for the admin.
     */
    public function index(): Response
    {
        // Fetch all users except the currently logged-in admin (optional but clean)
        $users = User::orderBy('id', 'desc')
                     ->get()
                     ->map(function ($user) {
                         return [
                             'id' => $user->id,
                             'name' => $user->name,
                             'email' => $user->email,
                             'role' => $user->role,
                             'created_at' => $user->created_at->toFormattedDateString(),
                         ];
                     });

        return Inertia::render('Admin/UserIndex', [
            'users' => $users,
        ]);
    }

    /**
     * Update the role of a specific user.
     */
    public function update(Request $request, User $user): RedirectResponse
    {
        // Prevent an admin from changing their own role via this simple endpoint
        if (auth()->id() === $user->id) {
            return back()->with('error', 'You cannot change your own role here.');
        }

        // Validate the incoming request data
        $validated = $request->validate([
            'role' => ['required', 'string', 'in:customer,admin'], // Must be one of these two values
        ]);

        $user->update([
            'role' => $validated['role'],
        ]);

        return back()->with('success', "User '{$user->name}' role updated to '{$validated['role']}'.");
    }
}