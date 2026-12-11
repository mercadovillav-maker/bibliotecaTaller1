import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Editorial {
  code: number;
  nombre: string;
  estado: number;
}

export interface PaginaEditoriales {
  contenido: Editorial[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

@Injectable({ providedIn: 'root' })
export class EditorialApi {
  private apiUrl = 'http://localhost:8081/editoriales';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaEditoriales> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaEditoriales>(this.apiUrl, { params });
  }

  crear(nombre: string): Observable<Editorial> {
    return this.http.post<Editorial>(this.apiUrl, { nombre });
  }

  modificar(code: number, nombre: string): Observable<Editorial> {
    return this.http.put<Editorial>(`${this.apiUrl}/${code}`, { nombre });
  }

  darDeBaja(code: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${code}/baja`, {});
  }

  habilitar(code: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${code}/habilitar`, {});
  }
}