import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Rol {
  codr: number;
  nombre: string;
  estado: number;
}

export interface PaginaRoles {
  contenido: Rol[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class RolApi {
  private apiUrl = 'http://localhost:8081/roles';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaRoles> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaRoles>(this.apiUrl, { params });
  }

  crear(nombre: string): Observable<Rol> {
    return this.http.post<Rol>(this.apiUrl, { nombre });
  }

  modificar(codr: number, nombre: string): Observable<Rol> {
    return this.http.put<Rol>(`${this.apiUrl}/${codr}`, { nombre });
  }

  darDeBaja(codr: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codr}/baja`, {});
  }

  habilitar(codr: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codr}/habilitar`, {});
  }
}