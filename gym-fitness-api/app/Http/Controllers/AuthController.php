<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    // ================= REGISTER =================
    public function register(Request $request)
    {
        $request->validate([
            'name'     => 'required',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6'
        ]);

        $user = \App\Models\User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => bcrypt($request->password)
        ]);

        return response()->json($user);
    }

    // ================= LOGIN =================
    public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (!$token = Auth::attempt($credentials)) {
            return response()->json([
                'message' => 'Email atau password salah'
            ], 401);
        }

        return response()->json([
            'access_token' => $token,
            'token_type'   => 'bearer'
        ]);
    }

    // ================= ME =================
    public function me()
    {
        return response()->json(Auth::user());
    }

    // ================= LOGOUT (INI YANG DIMINTA) =================
    public function logout(Request $request)
    {
        Auth::logout(); // invalidate token

        return response()->json([
            'message' => 'Logout berhasil'
        ]);
    }
}
