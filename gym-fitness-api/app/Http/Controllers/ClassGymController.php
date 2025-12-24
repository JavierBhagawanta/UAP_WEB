<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ClassGym;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Storage;


class ClassGymController extends Controller
{
    public function index()
    {
        return response()->json(ClassGym::all());
    }

    public function show($id)
    {
        return response()->json(ClassGym::findOrFail($id));
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_kelas' => 'required',
            'deskripsi'  => 'required',
            'jadwal'     => 'required',
            'trainer'    => 'required',
            'image'      => 'nullable|file|max:5120'
        ]);

        $path = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('classes', 'public');
        }

        $data = ClassGym::create([
            'nama_kelas' => $request->nama_kelas,
            'deskripsi'  => $request->deskripsi,
            'jadwal'     => $request->jadwal,
            'trainer'    => $request->trainer,
            'image_path' => $path
        ]);

        return response()->json($data, 201);
    }

    public function update(Request $request, $id)
    {
        $class = ClassGym::findOrFail($id);

        if ($request->hasFile('image')) {
            $class->image_path = $request->file('image')->store('classes', 'public');
        }

        $class->update($request->only([
            'nama_kelas',
            'deskripsi',
            'jadwal',
            'trainer'
        ]));

        return response()->json($class);
    }

    public function destroy($id)
{
    $class = ClassGym::withTrashed()->findOrFail($id);

    // hapus file jika ada
    if ($class->image_path) {
        Storage::disk('public')->delete($class->image_path);
    }

    // hapus permanen dari database
    $class->forceDelete();

    return response()->json([
        'message' => 'Data berhasil dihapus permanen'
    ]);
}


}
