<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('barangs_550', function (Blueprint $table) {
            $table->id('id_barang_550');
            $table->foreignId('id_kategori_550')->constrained('kategoris_550', 'id_kategori_550')->restrictOnDelete();
            $table->string('kode_barang_550', 20)->unique();
            $table->string('nama_barang_550', 150);
            $table->decimal('harga_550', 12, 2);
            $table->integer('stok_550');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('barangs_550');
    }
};
