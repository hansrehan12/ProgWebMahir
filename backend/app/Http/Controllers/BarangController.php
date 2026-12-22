<?php

namespace App\Http\Controllers;

use App\Models\Barang;
use App\Models\Kategori;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BarangController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:150'],
            'id_kategori_550' => ['nullable', 'integer', 'min:1'],
        ]);

        $query = Barang::with('kategori')->orderBy('kode_barang_550');
        if (isset($filters['q'])) {
            $term = '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $filters['q']).'%';
            $query->where(function (Builder $query) use ($term) {
                $query->whereRaw("kode_barang_550 LIKE ? ESCAPE '!'", [$term])
                    ->orWhereRaw("nama_barang_550 LIKE ? ESCAPE '!'", [$term]);
            });
        }
        if (isset($filters['id_kategori_550'])) {
            $query->where('id_kategori_550', $filters['id_kategori_550']);
        }

        return response()->json($query->get());
    }

    public function store(Request $request): JsonResponse
    {
        $barang = Barang::create($this->validated($request));

        return response()->json($barang->load('kategori'), 201);
    }

    public function show(Barang $barang): JsonResponse
    {
        return response()->json($barang->load('kategori'));
    }

    public function update(Request $request, Barang $barang): JsonResponse
    {
        $barang->update($this->validated($request, $barang));

        return response()->json($barang->refresh()->load('kategori'));
    }

    public function destroy(Barang $barang): JsonResponse
    {
        $barang->delete();

        return response()->json(['message' => 'Barang berhasil dihapus.']);
    }

    private function validated(Request $request, ?Barang $barang = null): array
    {
        $uniqueCode = Rule::unique(Barang::class, 'kode_barang_550');
        if ($barang !== null) {
            $uniqueCode->ignoreModel($barang);
        }

        $presence = $request->isMethod('PATCH') ? 'sometimes' : 'required';

        return $request->validate([
            'id_kategori_550' => [$presence, 'required', 'integer', Rule::exists(Kategori::class, 'id_kategori_550')],
            'kode_barang_550' => [$presence, 'required', 'string', 'max:20', $uniqueCode],
            'nama_barang_550' => [$presence, 'required', 'string', 'max:150'],
            'harga_550' => [$presence, 'required', 'numeric', 'decimal:0,2', 'between:0,9999999999.99'],
            'stok_550' => [$presence, 'required', 'integer', 'between:0,2147483647'],
        ], [], [
            'id_kategori_550' => 'kategori',
            'kode_barang_550' => 'kode barang',
            'nama_barang_550' => 'nama barang',
            'harga_550' => 'harga',
            'stok_550' => 'stok',
        ]);
    }
}
