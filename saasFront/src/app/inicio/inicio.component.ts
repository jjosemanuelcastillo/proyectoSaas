import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../core/service/auth.service';
import { Router } from '@angular/router';
import { BusquedasService } from '../core/service/busquedas.service';
import { Negocio } from '../core/models/negocio';
import { JsonPipe } from '@angular/common';
import { ɵInternalFormsSharedModule } from '@angular/forms';
@Component({
  selector: 'app-inicio',
  imports: [JsonPipe, ɵInternalFormsSharedModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent implements OnInit {
  user: any = null;
  negocios = signal<Negocio[]>([]);
  ciudadBuscada = signal('');
  constructor(
    private authServcie: AuthService,
    private router: Router,
    private negocio: BusquedasService,
  ) {}

  ngOnInit(): void {
    this.authServcie.getUser().subscribe({
      next: (res) => {
        this.user = res;
      },

      error: () => {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      },
    });

    this.cargarNegocios('', '');
  }

  buscar(evento: Event, texto: string, ciudad: string): void {
    evento.preventDefault();
    this.cargarNegocios(texto, ciudad);
  }
  private cargarNegocios(texto: string, ciudad: string): void {
    this.negocio.busquedaCiudad(texto, ciudad).subscribe({
      next: (res) => {
        this.negocios.set(res);
        this.ciudadBuscada.set(ciudad.trim());
      },
      error: (err) => {
        console.log(err);
        this.negocios.set([]);
      },
    });
  }

  get iniciales(): string {
    if (!this.user?.name) return '';
    return this.user.name
      .trim()
      .split(/\s+/) // separa por espacios: ["Marta", "Gómez"]
      .slice(0, 2) // se queda con las dos primeras palabras
      .map((p: string) => p[0]) // primera letra de cada una
      .join('') // "MG"
      .toUpperCase();
  }

  inicialesNegocio(nombre: string): string {
    return nombre
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();
  }

  cerrarSesion(){

  }

  detailNbussines(slug: string){

    this.router.navigate([`/negocio/${slug}`])
  }
}
