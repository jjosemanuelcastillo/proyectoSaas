<?php

namespace Database\Seeders;

use App\Models\Empleado;
use App\Models\Empresa;
use App\Models\Horario;
use App\Models\Servicio;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class NegociosSevillaSeeder extends Seeder
{
    public function run(): void
    {
        // [nombre, descripción, dirección, [servicios: nombre, minutos, precio]]
        $negocios = [
            ['Peluquería Bella Vista', 'Peluquería y estética', 'C/ Feria 23', [
                ['Corte de pelo', 30, 15.00],
                ['Tinte', 90, 45.00],
                ['Peinado', 30, 18.00],
            ]],
            ['Fisio Sur', 'Fisioterapia deportiva', 'Av. de la Constitución 8', [
                ['Valoración inicial', 30, 25.00],
                ['Sesión de fisioterapia', 60, 40.00],
            ]],
            ['Barbería Nervión', 'Barbería clásica', 'C/ Luis Montoto 45', [
                ['Corte', 30, 12.00],
                ['Corte y barba', 45, 18.00],
            ]],
            ['Uñas Luna', 'Manicura y pedicura', 'C/ Asunción 12', [
                ['Manicura', 45, 20.00],
                ['Pedicura', 60, 28.00],
            ]],
        ];

        foreach ($negocios as [$nombre, $descripcion, $direccion, $servicios]) {
            $slug = Str::slug($nombre);

            // Si ya existe, lo salta (así puedes ejecutar el seeder varias veces)
            if (Empresa::where('slug', $slug)->exists()) {
                continue;
            }

            $empresa = Empresa::factory()->create([
                'nombre' => $nombre,
                'slug' => $slug,
                'descripcion' => $descripcion,
                'direccion' => $direccion,
                'ciudad' => 'Sevilla',
                'email' => $slug.'@reservas.test',
            ]);

            $idsServicios = [];
            foreach ($servicios as [$sNombre, $minutos, $precio]) {
                $idsServicios[] = Servicio::factory()->create([
                    'empresa_id' => $empresa->id,
                    'nombre' => $sNombre,
                    'duracion_minutos' => $minutos,
                    'precio' => $precio,
                ])->id;
            }

            $empleado = Empleado::create([
                'user_id' => User::factory()->empleado()->create()->id,
                'empresa_id' => $empresa->id,
            ]);
            $empleado->servicios()->sync($idsServicios);

            // Lunes a viernes, turno partido
            foreach (range(1, 5) as $dia) {
                foreach ([['09:00', '14:00'], ['16:00', '20:00']] as [$inicio, $fin]) {
                    Horario::create([
                        'empleado_id' => $empleado->id,
                        'dia_semana' => $dia,
                        'hora_inicio' => $inicio,
                        'hora_fin' => $fin,
                    ]);
                }
            }
        }
    }
}
