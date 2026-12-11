import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ejemplar, PaginaEjemplares, DatosEjemplar } from './ejemplar.model';

@Injectable({ providedIn: 'root' })
export class EjemplarApi {

  private http = inject(HttpClient);
  private base = 'http://localhost:8081/ejemplares';

  listar(codt?: number, estado?: number, pagina: number = 0): Observable<PaginaEjemplares> {
    let params = new HttpParams().set('pagina', pagina);
    if (codt !== undefined) params = params.set('codt', codt);
    if (estado !== undefined) params = params.set('estado', estado);
    return this.http.get<PaginaEjemplares>(this.base, { params });
  }

  obtener(codinv: number): Observable<Ejemplar> {
    return this.http.get<Ejemplar>(`${this.base}/${codinv}`);
  }

  crear(datos: DatosEjemplar): Observable<Ejemplar> {
    return this.http.post<Ejemplar>(this.base, datos);
  }

  darDeBaja(codinv: number, perAnula: string): Observable<Ejemplar> {
    return this.http.put<Ejemplar>(
      `${this.base}/${codinv}/baja`,
      null,
      { params: new HttpParams().set('perAnula', perAnula) }
    );
  }

  habilitar(codinv: number): Observable<Ejemplar> {
    return this.http.put<Ejemplar>(`${this.base}/${codinv}/habilitar`, null);
  }
}