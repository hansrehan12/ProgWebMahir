<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BarangRequest;
use App\Models\Barang;

class BarangController extends Controller
{
    public function index()
    {
        $barang = Barang::latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Data barang berhasil diambil',
            'data' => $barang,
        ]);
    }

    public function show($id)
    {
        $barang = Barang::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $barang,
        ]);
    }

    public function store(BarangRequest $request)
    {
        $barang = Barang::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Barang berhasil ditambahkan',
            'data' => $barang,
        ], 201);
    }

    public function update(BarangRequest $request, $id)
    {
        $barang = Barang::findOrFail($id);
        $barang->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Barang berhasil diperbarui',
            'data' => $barang,
        ]);
    }

    public function destroy($id)
    {
        $barang = Barang::findOrFail($id);
        $barang->delete();

        return response()->json([
            'success' => true,
            'message' => 'Barang berhasil dihapus',
        ]);
    }
}
