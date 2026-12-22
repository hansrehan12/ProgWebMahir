<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kategori extends Model
{
    protected $table = 'kategoris_550';

    protected $primaryKey = 'id_kategori_550';

    protected $fillable = ['kode_kategori_550', 'nama_kategori_550', 'keterangan_550'];

    public function barangs(): HasMany
    {
        return $this->hasMany(Barang::class, 'id_kategori_550');
    }
}
