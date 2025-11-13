<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfAuthenticated
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string ...$guards): Response
    {
        $guards = empty($guards) ? [null] : $guards;

        foreach ($guards as $guard) {
            if (Auth::guard($guard)->check()) {
                
                // --- YOUR CUSTOM ROLE LOGIC GOES HERE ---
                $user = Auth::user();
                
                if ($user->role === 'admin') {
                    return redirect(route('admin.dashboard')); 
                }
                
                // Default redirect for all others (customers)
                return redirect(route('dashboard'));
                // --- END CUSTOM LOGIC ---
            }
        }

        return $next($request);
    }
}
