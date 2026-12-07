<?php

use App\Http\Controllers\Api\BarangController;
use App\Http\Controllers\Api\DosenApiController;
use App\Http\Controllers\Api\MahasiswaApiController;
use Illuminate\Support\Facades\Route;

Route::apiResource('mahasiswa', MahasiswaApiController::class)
    ->names('api.mahasiswa');
Route::apiResource('dosen', DosenApiController::class)
    ->names('api.dosen');
Route::apiResource('barang', BarangController::class)
    ->names('api.barang');
