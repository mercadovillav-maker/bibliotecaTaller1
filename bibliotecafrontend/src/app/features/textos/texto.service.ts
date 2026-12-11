import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autor } from '../../core/services/autor';

export interface Texto {
  codt: number;
  titulo: string;
  resumen: string | null;
  isbn: string | null;
  edicion: number | null;
  fechapub: string | null;   // "AAAA-MM-DD"
  coda: number;              // área
  code: number;              // editorial
  estado: number;
  codtipo?: number | null;
  tipoNombre?: string | null;
  docum?: string | null;
}

export interface FiltroBusquedaTexto {
  filtro?: string;
  estado?: number | null;
  coda?: number | null;
  code?: number | null;
  codtipo?: number | null;
  pagina?: number;
}

export interface PaginaTextos {
  contenido: Texto[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface DatosTexto {
  titulo: string;
  resumen: string | null;
  isbn: string | null;
  edicion: number | null;
  fechapub: string | null;
  coda: number;
  code: number;
  codtipo?: number | null;
  autores: number[];
}

@Injectable({ providedIn: 'root' })
export class TextoApi {
  private apiUrl = 'http://localhost:8081/textos';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaTextos> {
    return this.buscarAvanzado({ filtro, estado, pagina });
  }

  buscarAvanzado(paramsObj: FiltroBusquedaTexto): Observable<PaginaTextos> {
    let params = new HttpParams().set('pagina', paramsObj.pagina ?? 0);
    if (paramsObj.filtro && paramsObj.filtro.trim()) {
      params = params.set('filtro', paramsObj.filtro.trim());
    }
    if (paramsObj.estado !== undefined && paramsObj.estado !== null) {
      params = params.set('estado', paramsObj.estado);
    }
    if (paramsObj.coda !== undefined && paramsObj.coda !== null) {
      params = params.set('coda', paramsObj.coda);
    }
    if (paramsObj.code !== undefined && paramsObj.code !== null) {
      params = params.set('code', paramsObj.code);
    }
    if (paramsObj.codtipo !== undefined && paramsObj.codtipo !== null) {
      params = params.set('codtipo', paramsObj.codtipo);
    }
    return this.http.get<PaginaTextos>(this.apiUrl, { params });
  }

  obtener(codt: number): Observable<Texto> {
    return this.http.get<Texto>(`${this.apiUrl}/${codt}`);
  }

  listarAutores(codt: number): Observable<Autor[]> {
    return this.http.get<Autor[]>(`${this.apiUrl}/${codt}/autores`);
  }

  urlDocumento(codt: number): string {
    return `${this.apiUrl}/${codt}/documento`;
  }

  obtenerDocumentoBlob(codt: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${codt}/documento`, { responseType: 'blob' });
  }

  crear(datos: DatosTexto): Observable<Texto> {
    return this.http.post<Texto>(this.apiUrl, datos);
  }

  modificar(codt: number, datos: DatosTexto): Observable<Texto> {
    return this.http.put<Texto>(`${this.apiUrl}/${codt}`, datos);
  }

  darDeBaja(codt: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codt}/baja`, {});
  }

  habilitar(codt: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codt}/habilitar`, {});
  }
  subirDocumento(codt: number, archivo: File): Observable<void> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    return this.http.post<void>(`${this.apiUrl}/${codt}/documento`, formData);
  }
}