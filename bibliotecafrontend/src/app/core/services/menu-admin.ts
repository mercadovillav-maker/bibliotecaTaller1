import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProcesoItem } from './proceso';

export interface MenuItem {
  codm: number;
  nombre: string;
  estado: number;
}

export interface PaginaMenus {
  contenido: MenuItem[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class MenuAdminApi {
  private apiUrl = 'http://localhost:8081/menus';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaMenus> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaMenus>(this.apiUrl, { params });
  }

  crear(nombre: string): Observable<MenuItem> {
    return this.http.post<MenuItem>(this.apiUrl, { nombre });
  }

  modificar(codm: number, nombre: string): Observable<MenuItem> {
    return this.http.put<MenuItem>(`${this.apiUrl}/${codm}`, { nombre });
  }

  darDeBaja(codm: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codm}/baja`, {});
  }

  habilitar(codm: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codm}/habilitar`, {});
  }

  // ---- Procesos de un menú ----
  listarProcesos(codm: number): Observable<ProcesoItem[]> {
    return this.http.get<ProcesoItem[]>(`${this.apiUrl}/${codm}/procesos`);
  }

  asignarProceso(codm: number, codp: number): Observable<string> {
    return this.http.post(`${this.apiUrl}/${codm}/procesos/${codp}`, {}, { responseType: 'text' });
  }

  quitarProceso(codm: number, codp: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${codm}/procesos/${codp}`);
  }

  // ---- Menús de un rol ----
  asignarMenuARol(codr: number, codm: number): Observable<string> {
    return this.http.post(`http://localhost:8081/roles/${codr}/menus/${codm}`, {}, { responseType: 'text' });
  }

  quitarMenuDeRol(codr: number, codm: number): Observable<void> {
    return this.http.delete<void>(`http://localhost:8081/roles/${codr}/menus/${codm}`);
  }
}