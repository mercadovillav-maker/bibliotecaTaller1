import { Injectable, signal } from '@angular/core';
import { MenuConProcesos } from './menu';

/** Estado compartido entre el layout y las pantallas (abrir login, menús del rol). */
@Injectable({ providedIn: 'root' })
export class Ui {
  /** Cada vez que sube el número, el layout abre la ventana de login. */
  loginSolicitado = signal(0);
  /** Menús del rol seleccionado (los llena el layout). */
  menus = signal<MenuConProcesos[]>([]);

  /** Sube cuando cambian las asignaciones: el layout recarga el menú lateral. */
  recargaMenus = signal(0);

  pedirRecargaMenus(): void {
    this.recargaMenus.update(n => n + 1);
  }

  abrirLogin(): void {
    this.loginSolicitado.update(n => n + 1);
  }
}