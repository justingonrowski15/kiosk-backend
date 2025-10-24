<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\LocationController;
use App\Http\Controllers\Api\TherapistController;
use App\Http\Controllers\Api\CheckInController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');



Route::get('/locations', [LocationController::class, 'index']);
Route::get('/locations/{id}/therapists', [TherapistController::class, 'byLocation']);
Route::post('/checkins', [CheckInController::class, 'store']);