import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tipo {
  codtipo: number;
  nombre: string;
  estado: number;
  sw: number;
}

export interface PaginaTipos {
  contenido: Tipo[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class TipoApi {
  private apiUrl = 'http://localhost:8081/tipos';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaTipos> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaTipos>(this.apiUrl, { params });
  }

  crear(nombre: string, sw: number): Observable<Tipo> {
    return this.http.post<Tipo>(this.apiUrl, { nombre, sw });
  }

  modificar(codtipo: number, nombre: string, sw: number): Observable<Tipo> {
    return this.http.put<Tipo>(`${this.apiUrl}/${codtipo}`, { nombre, sw });
  }

  darDeBaja(codtipo: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codtipo}/baja`, {});
  }

  habilitar(codtipo: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codtipo}/habilitar`, {});
  }
}