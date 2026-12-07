<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BarangRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Route parameter bisa berupa model Barang atau ID string saat apiResource
        $barangParam = $this->route('barang');
        $barangId = is_object($barangParam) ? $barangParam->id : $barangParam;

        return [
            'kode' => [
                'required',
                'string',
                'max:20',
                Rule::unique('barangs', 'kode')->ignore($barangId),
            ],
            'nama' => ['required', 'string', 'max:100'],
            'harga' => ['required', 'numeric', 'min:0'],
            'stok' => ['required', 'integer', 'min:0'],
        ];
    }
}
