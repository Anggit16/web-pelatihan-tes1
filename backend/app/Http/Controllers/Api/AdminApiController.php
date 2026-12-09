<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminApiController
{
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email', 'max:254'],
            'password' => ['required', 'string', 'max:200'],
        ]);

        $configuredEmail = config('admin.email');
        $configuredHash = config('admin.password_hash');

        if (
            $configuredEmail === '' ||
            $configuredHash === '' ||
            ! hash_equals($configuredEmail, strtolower($credentials['email'])) ||
            ! Hash::check($credentials['password'], $configuredHash)
        ) {
            return response()->json(['message' => 'Email atau kata sandi tidak sesuai.'], 422);
        }

        $request->session()->regenerate();
        $request->session()->put('admin_authenticated', true);
        $request->session()->put('admin_user', [
            'name' => config('admin.name'),
            'role' => 'Administrator',
            'email' => $configuredEmail,
        ]);

        return response()->json(['user' => $request->session()->get('admin_user')]);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->session()->get('admin_user');

        if (! (bool) $request->session()->get('admin_authenticated', false) || ! is_array($user)) {
            return response()->json(['message' => 'Sesi admin tidak ditemukan.'], 401);
        }

        return response()->json(['user' => $user]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Sesi admin telah berakhir.']);
    }
}
