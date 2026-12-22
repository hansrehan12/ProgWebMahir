<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class KategoriController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Kategori::withCount('barangs')->orderBy('kode_kategori_550')->get());
    }

    public function store(Request $request): JsonResponse
    {
        return response()->json(Kategori::create($this->validated($request)), 201);
    }

    public function show(Kategori $kategori): JsonResponse
    {
        return response()->json($kategori->loadCount('barangs'));
    }

    public function update(Request $request, Kategori $kategori): JsonResponse
    {
        $kategori->update($this->validated($request, $kategori));

        return response()->json($kategori->refresh());
    }

    public function destroy(Kategori $kategori): JsonResponse
    {
        try {
            $kategori->delete();
        } catch (QueryException $exception) {
            if ((int) ($exception->errorInfo[1] ?? 0) !== 1451) {
                throw $exception;
            }

            throw ValidationException::withMessages([
                'kategori' => 'Kategori masih dipakai oleh barang. Pindahkan atau hapus barang terkait terlebih dahulu.',
            ]);
        }

        return response()->json(['message' => 'Kategori berhasil dihapus.']);
    }

    private function validated(Request $request, ?Kategori $kategori = null): array
    {
        $uniqueCode = Rule::unique(Kategori::class, 'kode_kategori_550');
        if ($kategori !== null) {
            $uniqueCode->ignoreModel($kategori);
        }

        $presence = $request->isMethod('PATCH') ? 'sometimes' : 'required';

        return $request->validate([
            'kode_kategori_550' => [$presence, 'required', 'string', 'max:10', $uniqueCode],
            'nama_kategori_550' => [$presence, 'required', 'string', 'max:100'],
            'keterangan_550' => ['nullable', 'string', 'max:10000'],
        ], [], [
            'kode_kategori_550' => 'kode kategori',
            'nama_kategori_550' => 'nama kategori',
            'keterangan_550' => 'keterangan',
        ]);
    }
}
