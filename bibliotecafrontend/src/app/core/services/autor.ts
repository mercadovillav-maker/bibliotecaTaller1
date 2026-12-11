import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Autor {
  coda: number;
  nombre: string;
  ap: string | null;
  am: string | null;
  genero: string | null;
  estado: number;
}

export interface PaginaAutores {
  contenido: Autor[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface DatosAutor {
  nombre: string;
  ap: string | null;
  am: string | null;
  genero: string;
}

@Injectable({ providedIn: 'root' })
export class AutorApi {
  private apiUrl = 'http://localhost:8081/autores';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, pagina = 0): Observable<PaginaAutores> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    return this.http.get<PaginaAutores>(this.apiUrl, { params });
  }

  crear(datos: DatosAutor): Observable<Autor> {
    return this.http.post<Autor>(this.apiUrl, datos);
  }

  modificar(coda: number, datos: DatosAutor): Observable<Autor> {
    return this.http.put<Autor>(`${this.apiUrl}/${coda}`, datos);
  }

  darDeBaja(coda: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${coda}/baja`, {});
  }

  habilitar(coda: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${coda}/habilitar`, {});
  }
}
