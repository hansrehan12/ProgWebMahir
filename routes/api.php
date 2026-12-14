<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BarangController;
use App\Http\Controllers\Api\DosenApiController;
use App\Http\Controllers\Api\MahasiswaApiController;
use Illuminate\Support\Facades\Route;

Route::apiResource('mahasiswa', MahasiswaApiController::class)
    ->names('api.mahasiswa');
Route::apiResource('dosen', DosenApiController::class)
    ->names('api.dosen');

// Route auth publik
Route::post('/auth/login', [AuthController::class, 'login']);

// Route terlindungi JWT guard api
Route::middleware('auth:api')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::post('/auth/refresh', [AuthController::class, 'refresh']);

    Route::apiResource('barang', BarangController::class)
        ->names('api.barang');
});
