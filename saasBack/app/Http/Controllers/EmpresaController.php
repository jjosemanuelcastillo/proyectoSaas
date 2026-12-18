<?php
namespace App\Http\Controllers;

use App\Models\Empresa;
use Illuminate\Http\Request;

class EmpresaController extends Controller
{
    public function getEmpresa(Request $request)
    {
        $query = Empresa::query()->where('activo', true);

        if ($request->filled('ciudad')) {
            $query->where('ciudad', 'like', '%' . $request->ciudad . '%');
        }

        if ($request->filled('texto')) {
            $texto = $request->texto;
            $query->where(function ($q) use ($texto) {
                $q->where('nombre', 'like', "%{$texto}%")
                    ->orWhere('descripcion', 'like', "%{$texto}%")
                    ->orWhereHas('servicios', function ($s) use ($texto) {
                        $s->where('nombre', 'like', "%{$texto}%")
                            ->where('activo', true);
                    });
            });
        }
        return response()->json(
            $query->orderBy('nombre')->get([
                'id', 'nombre', 'slug', 'descripcion', 'direccion', 'ciudad', 'logo',
            ])
        );
    }

    public function getEmpresaById(string $slug)
    {
        $empresa = Empresa::where('slug', $slug)->first([
            'nombre', 'slug', 'descripcion', 'direccion', 'ciudad', 'logo',
        ]);

        if ($empresa) {
            return response()->json($empresa, 200);
        }

        return response()->json([
            'message' => 'Negocio no encontrado',
        ], 404);
    }
}
