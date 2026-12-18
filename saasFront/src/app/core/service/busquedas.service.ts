import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthResponse } from '../models/auth.models';
import { Observable } from 'rxjs';
import { Negocio } from '../models/negocio';
import { NegocioDetalles } from '../models/NegocioDetalles';

@Injectable({
  providedIn: 'root',
})
export class BusquedasService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);
  //usuario = signal<User | null>(null);

  busquedaCiudad(texto: string, ciudad: string): Observable<Negocio[]> {
    return this.http.get<Negocio[]>(`${this.apiUrl}/negocios`, {
      params: { texto: texto.trim(), ciudad: ciudad.trim() },
    });
  }

  getNegocioForSlug(slug: string): Observable<NegocioDetalles>{
    return this.http.get<NegocioDetalles>(`${this.apiUrl}/negocio/${slug}`)
  }
}
