import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prestamo, PaginaPrestamos, DatosPrestamo } from './prestamo.model';

@Injectable({ providedIn: 'root' })
export class PrestamoApi {

  private http = inject(HttpClient);
  private base = 'http://localhost:8081/prestamos';

  listar(ci?: number, estado?: number, pagina: number = 0): Observable<PaginaPrestamos> {
    let params = new HttpParams().set('pagina', pagina);
    if (ci !== undefined) params = params.set('ci', ci);
    if (estado !== undefined) params = params.set('estado', estado);
    return this.http.get<PaginaPrestamos>(this.base, { params });
  }

  obtener(codp: number): Observable<Prestamo> {
    return this.http.get<Prestamo>(`${this.base}/${codp}`);
  }

  crear(datos: DatosPrestamo): Observable<Prestamo> {
    return this.http.post<Prestamo>(this.base, datos);
  }

  anular(codp: number): Observable<Prestamo> {
    return this.http.put<Prestamo>(`${this.base}/${codp}/anular`, null);
  }
}