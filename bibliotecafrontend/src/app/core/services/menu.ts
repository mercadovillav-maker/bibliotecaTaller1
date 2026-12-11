import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Rol {
  codr: number;
  nombre: string;
  estado: number;
}

export interface Proceso {
  codp: number;
  nombre: string;
  enlace: string;
  estado: number;
}

export interface MenuConProcesos {
  codm: number;
  nombre: string;
  procesos: Proceso[];
}

interface PaginaRolesInterna {
  contenido: Rol[];
}

@Injectable({ providedIn: 'root' })
export class Menu {
  private apiUrl = 'http://localhost:8081';

  constructor(private http: HttpClient) {}

  listarRoles(): Observable<Rol[]> {
    return this.http
      .get<PaginaRolesInterna>(`${this.apiUrl}/roles`, { params: { estado: 1, pagina: 0 } })
      .pipe(map(p => p.contenido));
  }

  obtenerRolesDeUsuario(login: string): Observable<Rol[]> {
    return this.http.get<Rol[]>(`${this.apiUrl}/usuarios/${login}/roles`);
  }

  obtenerMenusDeRol(codr: number): Observable<MenuConProcesos[]> {
    return this.http.get<MenuConProcesos[]>(`${this.apiUrl}/roles/${codr}/menus`);
  }
}