import { Injectable, inject } from '@angular/core';
import { Observable, expand, map, reduce, EMPTY } from 'rxjs';
import { AreaApi, Area } from './area';
import { EditorialApi, Editorial } from './editorial';
import { TipoApi, Tipo } from './tipo';
import { AutorApi, Autor } from './autor';
import { MenuAdminApi, MenuItem } from './menu-admin';
import { ProcesoApi, ProcesoItem } from './proceso';
import { RolApi, Rol } from './rol';
import { PersonaApi, Persona } from './persona';

interface Pagina<T> {
  contenido: T[];
  paginaActual: number;
  totalPaginas: number;
}

/** Trae TODAS las páginas de un listado (para llenar listas desplegables). */
function todas<T>(pedir: (pagina: number) => Observable<Pagina<T>>): Observable<T[]> {
  return pedir(0).pipe(
    expand(p => (p.paginaActual + 1 < p.totalPaginas ? pedir(p.paginaActual + 1) : EMPTY)),
    map(p => p.contenido),
    reduce((acumulado, lote) => acumulado.concat(lote), [] as T[])
  );
}

@Injectable({ providedIn: 'root' })
export class Catalogos {
  private areaApi = inject(AreaApi);
  private editorialApi = inject(EditorialApi);
  private tipoApi = inject(TipoApi);
  private autorApi = inject(AutorApi);
  private menuApi = inject(MenuAdminApi);
  private procesoApi = inject(ProcesoApi);
  private rolApi = inject(RolApi);
  private personaApi = inject(PersonaApi);

  areas(): Observable<Area[]> {
    return todas(p => this.areaApi.listar('', null, p));
  }

  editoriales(): Observable<Editorial[]> {
    return todas(p => this.editorialApi.listar('', null, p));
  }

  tipos(): Observable<Tipo[]> {
    return todas(p => this.tipoApi.listar('', null, p));
  }

  autores(): Observable<Autor[]> {
    return todas(p => this.autorApi.listar('', null, p));
  }

  /** Menús activos. */
  menus(): Observable<MenuItem[]> {
    return todas(p => this.menuApi.listar('', 1, p));
  }

  /** Procesos activos. */
  procesos(): Observable<ProcesoItem[]> {
    return todas(p => this.procesoApi.listar('', 1, p));
  }

  /** Roles activos. */
  roles(): Observable<Rol[]> {
    return todas(p => this.rolApi.listar('', 1, p));
  }

  /** Personas activas que ya tienen usuario (login). */
  usuarios(): Observable<Persona[]> {
    return todas(p => this.personaApi.listar('', 1, null, p)).pipe(
      map(lista => lista.filter(x => x.tieneAcceso && !!x.login))
    );
  }
}