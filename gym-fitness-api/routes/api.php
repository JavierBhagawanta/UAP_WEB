<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClassGymController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::get('/me',     [AuthController::class, 'me']);
    Route::post('/logout',[AuthController::class, 'logout']);

    // Protect resource actions
    Route::post('/classes',           [ClassGymController::class, 'store']);
    Route::patch('/classes/{id}',     [ClassGymController::class, 'update']);
    Route::delete('/classes/{id}',    [ClassGymController::class, 'destroy']);
});

// Public endpoints
Route::get('/classes',       [ClassGymController::class, 'index']);
Route::get('/classes/{id}',  [ClassGymController::class, 'show']);
