import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Devolucion, PaginaDevoluciones, DatosDevolucion } from './devolucion.model';

@Injectable({ providedIn: 'root' })
export class DevolucionApi {

  private http = inject(HttpClient);
  private base = 'http://localhost:8081/devoluciones';

  listar(
    fechaIni?: string,
    fechaFin?: string,
    estudiante?: string,
    estado?: number,
    pagina: number = 0
  ): Observable<PaginaDevoluciones> {
    let params = new HttpParams().set('pagina', pagina);
    if (fechaIni) params = params.set('fechaIni', fechaIni);
    if (fechaFin) params = params.set('fechaFin', fechaFin);
    if (estudiante && estudiante.trim()) params = params.set('estudiante', estudiante.trim());
    if (estado !== undefined) params = params.set('estado', estado);
    return this.http.get<PaginaDevoluciones>(this.base, { params });
  }

  obtener(codd: number): Observable<Devolucion> {
    return this.http.get<Devolucion>(`${this.base}/${codd}`);
  }

  registrar(datos: DatosDevolucion): Observable<Devolucion> {
    return this.http.post<Devolucion>(this.base, datos);
  }

  anular(codd: number): Observable<Devolucion> {
    return this.http.put<Devolucion>(`${this.base}/${codd}/anular`, null);
  }
}