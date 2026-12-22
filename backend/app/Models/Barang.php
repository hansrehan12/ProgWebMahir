<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Barang extends Model
{
    protected $table = 'barangs_550';

    protected $primaryKey = 'id_barang_550';

    protected $fillable = ['id_kategori_550', 'kode_barang_550', 'nama_barang_550', 'harga_550', 'stok_550'];

    protected function casts(): array
    {
        return ['harga_550' => 'decimal:2', 'stok_550' => 'integer', 'id_kategori_550' => 'integer'];
    }

    public function kategori(): BelongsTo
    {
        return $this->belongsTo(Kategori::class, 'id_kategori_550');
    }
}
