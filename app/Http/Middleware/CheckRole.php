<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// app/Http/Middleware/CheckRole.php

// ...
class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  ...$roles  The role(s) required to access the route (e.g., 'admin', 'manager')
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    //                                                      ^^^^^^^^^^^^^^  <-- FIX IS HERE!
    {
        // $roles is now guaranteed to be an array, like ['admin'] or ['admin', 'manager']
        
        if (! $request->user()) {
            return redirect('/login');
        }

        if (! in_array($request->user()->role, $roles)) {
            
            $user = $request->user();

            if ($user->role === 'admin') {
                $redirectRoute = 'admin.dashboard'; 
            } else {
                $redirectRoute = 'dashboard';
            }
            
            return redirect(route($redirectRoute))->with('error', 'Unauthorized access.');
        }

        return $next($request);
    }
}
