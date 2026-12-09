<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminSession
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! (bool) $request->session()->get('admin_authenticated', false)) {
            return response()->json(['message' => 'Sesi admin tidak ditemukan. Silakan masuk kembali.'], 401);
        }

        return $next($request);
    }
}
