import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Area {
  coda: number;
  nombre: string;
  observacion: string | null;
  estado: number;
}

export interface PaginaAreas {
  contenido: Area[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class AreaApi {
  private apiUrl = 'http://localhost:8081/areas';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaAreas> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaAreas>(this.apiUrl, { params });
  }

  crear(nombre: string, observacion: string | null): Observable<Area> {
    return this.http.post<Area>(this.apiUrl, { nombre, observacion });
  }

  modificar(coda: number, nombre: string, observacion: string | null): Observable<Area> {
    return this.http.put<Area>(`${this.apiUrl}/${coda}`, { nombre, observacion });
  }

  darDeBaja(coda: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${coda}/baja`, {});
  }

  habilitar(coda: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${coda}/habilitar`, {});
  }
}