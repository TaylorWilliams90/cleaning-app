<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Customer\DashboardController;
use App\Http\Controllers\Customer\QuoteRequestController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// ------------------------------------
// 1. CUSTOMER DASHBOARD (Default User)
// ------------------------------------
Route::middleware(['auth'])->group(function () {
    // 1. Route to show the form (renders the React component)
    Route::get('/quote/request', function () {
        return Inertia::render('Customer/QuoteRequest');
    })->name('quote.create');

    // 2. Route to handle the form submission (POST request)
    Route::post('/quote/submit', [QuoteRequestController::class, 'store'])->name('quote.store');
});
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

// ------------------------------------
// 2. ADMIN DASHBOARD (Protected by Role)
// ------------------------------------
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () { 
    
    // Point to the correct Admin Dashboard component
    Route::get('/dashboard', function () {
        $unreadNotifications = auth()->user()->unreadNotifications;
        return Inertia::render('Admin/Dashboard', ['unreadNotifications' => $unreadNotifications,]);
    })->name('dashboard');

    // USER MANAGEMENT ROUTES (New!)
    Route::get('/users', [App\Http\Controllers\Admin\UserController::class, 'index'])->name('users.index');
    Route::patch('/users/{user}', [App\Http\Controllers\Admin\UserController::class, 'update'])->name('users.update');

    // QUOTE MANAGEMENT ROUTES (NEW!)
    Route::get('/quotes', [App\Http\Controllers\Admin\QuoteController::class, 'index'])->name('quotes.index');
    Route::get('/quotes/{quoteRequest}', [App\Http\Controllers\Admin\QuoteController::class, 'show'])->name('quotes.show');

    // QUOTE MANAGEMENT ROUTES
    Route::get('/quotes', [App\Http\Controllers\Admin\QuoteController::class, 'index'])->name('quotes.index');

    // NEW: Route to show a single quote
    Route::get('/quotes/{quoteRequest}', [App\Http\Controllers\Admin\QuoteController::class, 'show'])->name('quotes.show');

    // NEW: Route to handle status update
    Route::patch('/quotes/{quoteRequest}', [App\Http\Controllers\Admin\QuoteController::class, 'update'])->name('quotes.update');
    // NEW: Route to Delete
    Route::delete('/quotes/{quoteRequest}', [QuoteController::class, 'destroy'])->name('quotes.destroy');

});
// ------------------------------------
// End Admin Routes
// ------------------------------------

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
