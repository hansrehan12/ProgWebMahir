<?php

use App\Http\Controllers\BarangController;
use App\Http\Controllers\KategoriController;
use Illuminate\Support\Facades\Route;

Route::pattern('kategori', '[0-9]+');
Route::pattern('barang', '[0-9]+');

Route::apiResource('kategoris', KategoriController::class)->parameters(['kategoris' => 'kategori']);
Route::apiResource('barangs', BarangController::class)->parameters(['barangs' => 'barang']);
