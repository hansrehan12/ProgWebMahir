<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kategoris_550', function (Blueprint $table) {
            $table->id('id_kategori_550');
            $table->string('kode_kategori_550', 10)->unique();
            $table->string('nama_kategori_550', 100);
            $table->text('keterangan_550')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kategoris_550');
    }
};
