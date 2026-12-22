<?php

namespace Database\Seeders;

use App\Models\Barang;
use App\Models\Kategori;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InventarisSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            $categories = [
                ['KTG-01', 'Elektronik', 'Perangkat elektronik dan aksesori kerja.'],
                ['KTG-02', 'Alat Tulis', 'Perlengkapan tulis dan administrasi kantor.'],
                ['KTG-03', 'Perlengkapan Kantor', 'Perabot dan perlengkapan ruang kerja.'],
            ];

            $categoryIds = [];
            foreach ($categories as [$code, $name, $description]) {
                $categoryIds[$code] = Kategori::firstOrCreate(
                    ['kode_kategori_550' => $code],
                    ['nama_kategori_550' => $name, 'keterangan_550' => $description],
                )->getKey();
            }

            $items = [
                ['BRG-001', 'Mouse Wireless', 'KTG-01', 125000, 24],
                ['BRG-002', 'Keyboard Mekanikal', 'KTG-01', 380000, 12],
                ['BRG-003', 'Buku Catatan A5', 'KTG-02', 18500, 48],
                ['BRG-004', 'Pulpen Gel', 'KTG-02', 8500, 0],
                ['BRG-005', 'Rak Dokumen', 'KTG-03', 92000, 5],
            ];

            foreach ($items as [$code, $name, $categoryCode, $price, $stock]) {
                Barang::firstOrCreate(['kode_barang_550' => $code], [
                    'nama_barang_550' => $name,
                    'id_kategori_550' => $categoryIds[$categoryCode],
                    'harga_550' => $price,
                    'stok_550' => $stock,
                ]);
            }
        });
    }
}
