<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

Route::post('/register', function (Request $request) {
    $request->validate([
        'name' => 'required|string|max:255',
        'regNo' => 'required|string|max:255',
        'yearOfStudy' => 'required|string',
        'email' => 'required|email',
        'category' => 'required|string'
    ]);

    $userData = [
        'name' => $request->name,
        'regNo' => $request->regNo,
        'yearOfStudy' => $request->yearOfStudy,
        'email' => $request->email,
        'category' => $request->category,
        'token' => bin2hex(random_bytes(32)),
        'created_at' => now()
    ];
    
    Cache::put('pending_user_' . $userData['token'], $userData, 3600);
    
    // Send confirmation email (implement mail service)
    
    return response()->json(['message' => 'Registration email sent', 'status' => 'success']);
});

Route::post('/send-otp', function (Request $request) {
    $request->validate(['email' => 'required|email']);
    
    $otp = rand(100000, 999999);
    Cache::put('otp_' . $request->email, $otp, 300);
    
    // Send OTP email (implement mail service)
    
    return response()->json(['message' => 'OTP sent', 'status' => 'success']);
});

Route::post('/verify-otp', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'otp' => 'required|numeric'
    ]);
    
    $cachedOtp = Cache::get('otp_' . $request->email);
    
    if ($cachedOtp && $cachedOtp == $request->otp) {
        $token = bin2hex(random_bytes(32));
        $userData = [
            'name' => 'User',
            'email' => $request->email,
            'category' => 'software',
            'token' => $token,
            'expires_at' => now()->addHours(24)->toISOString()
        ];
        
        Cache::put('user_session_' . $token, $userData, 86400);
        Cache::forget('otp_' . $request->email);
        
        return response()->json($userData);
    }
    
    return response()->json(['error' => 'Invalid OTP'], 400);
});

Route::get('/projects', function () {
    return response()->json([
        ['id' => 1, 'title' => 'E-Learning Platform', 'description' => 'Build a modern e-learning system'],
        ['id' => 2, 'title' => 'Student Portal', 'description' => 'University student management system']
    ]);
});

Route::post('/projects', function (Request $request) {
    $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'required|string',
        'token' => 'required|string'
    ]);
    
    $session = Cache::get('user_session_' . $request->token);
    if (!$session) {
        return response()->json(['error' => 'Session expired'], 401);
    }
    
    // Save project suggestion
    
    return response()->json(['message' => 'Project suggestion saved']);
});

// Admin Routes
Route::prefix('admin')->group(function () {
    Route::get('/selection-periods', function () {
        return response()->json([
            ['id' => 1, 'start_date' => '2024-01-01T00:00:00Z', 'end_date' => '2024-12-31T23:59:59Z', 'is_active' => true]
        ]);
    });
    
    Route::post('/selection-periods', function (Request $request) {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'is_active' => 'boolean',
            'created_by' => 'required|string'
        ]);
        
        return response()->json(['message' => 'Selection period created', 'id' => 1]);
    });
    
    Route::get('/users', function () {
        return response()->json([
            ['id' => 1, 'name' => 'John Doe', 'email' => 'john@example.com', 'category' => 'software', 'reg_no' => 'KU/CS/2023/001']
        ]);
    });
});