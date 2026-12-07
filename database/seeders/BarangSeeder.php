<?php

namespace Database\Seeders;

use App\Models\Barang;
use Illuminate\Database\Seeder;

class BarangSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'kode' => 'BRG001',
                'nama' => 'Mouse Wireless',
                'harga' => 125000,
                'stok' => 15,
            ],
            [
                'kode' => 'BRG002',
                'nama' => 'Keyboard Mechanical',
                'harga' => 450000,
                'stok' => 8,
            ],
            [
                'kode' => 'BRG003',
                'nama' => 'Monitor 24 Inch',
                'harga' => 1850000,
                'stok' => 5,
            ],
        ];

        foreach ($items as $item) {
            Barang::updateOrCreate(
                ['kode' => $item['kode']],
                $item
            );
        }
    }
}
