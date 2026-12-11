import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Persona {
  codper: number;
  nombre: string;
  ap: string;
  am: string;
  genero: string;
  estado: number;
  tipoper: string;
  foto: string | null;
  ci: number | null;
  telefonos: string[];
  tieneAcceso: boolean;
  login: string | null;
}

export interface PaginaPersonas {
  contenido: Persona[];
  paginaActual: number;
  totalPaginas: number;
  totalElementos: number;
}

export interface PersonaFormulario {
  nombre: string;
  ap: string;
  am: string;
  genero: string;
  tipoper: string;
  foto?: string | null;
  ci: number | null;
  telefonos: string[];
}

@Injectable({ providedIn: 'root' })
export class PersonaApi {
  private apiUrl = 'http://localhost:8081/personas';

  constructor(private http: HttpClient) {}

  listar(filtro?: string, estado?: number | null, tipoper?: string | null, pagina = 0): Observable<PaginaPersonas> {
    let params = new HttpParams().set('pagina', pagina);
    if (filtro) params = params.set('filtro', filtro);
    if (estado !== undefined && estado !== null) params = params.set('estado', estado);
    if (tipoper) params = params.set('tipoper', tipoper);

    return this.http.get<PaginaPersonas>(this.apiUrl, { params });
  }

  crear(datos: PersonaFormulario): Observable<Persona> {
    return this.http.post<Persona>(this.apiUrl, datos);
  }

  modificar(codper: number, datos: PersonaFormulario): Observable<Persona> {
    return this.http.put<Persona>(`${this.apiUrl}/${codper}`, datos);
  }

  darDeBaja(codper: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codper}/baja`, {});
  }

  habilitar(codper: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${codper}/habilitar`, {});
  }

  asignarAcceso(codper: number, login: string, password: string, roles: number[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${codper}/acceso`, { login, password, roles });
  }

  modificarPassword(codper: number, password: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${codper}/acceso`, { password });
  }

  asignarRoles(codper: number, roles: number[]): Observable<any> {
    return this.http.put(`${this.apiUrl}/${codper}/roles`, { roles });
  }

  subirFoto(codper: number, archivo: File): Observable<Persona> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    return this.http.put<Persona>(`${this.apiUrl}/${codper}/foto`, formData);
  }
}