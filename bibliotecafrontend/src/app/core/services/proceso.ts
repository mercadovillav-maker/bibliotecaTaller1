import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProcesoItem {
  codp: number;
  nombre: string;
  enlace: string;
  estado: number;
}

export interface PaginaProcesos {
  contenido: ProcesoItem[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class ProcesoApi {
  private apiUrl = 'http://localhost:8081/procesos';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaProcesos> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaProcesos>(this.apiUrl, { params });
  }

  crear(nombre: string, enlace: string): Observable<ProcesoItem> {
    return this.http.post<ProcesoItem>(this.apiUrl, { nombre, enlace });
  }

  modificar(codp: number, nombre: string, enlace: string): Observable<ProcesoItem> {
    return this.http.put<ProcesoItem>(`${this.apiUrl}/${codp}`, { nombre, enlace });
  }

  darDeBaja(codp: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codp}/baja`, {});
  }

  habilitar(codp: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codp}/habilitar`, {});
  }
}