import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuAdminApi, MenuItem, PaginaMenus } from '../../core/services/menu-admin';
import { Mensaje } from '../../core/services/mensaje';
import { ModalMenu } from '../../shared/components/modal-menu/modal-menu';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; menu: MenuItem } | null;

@Component({
  selector: 'app-menus',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalMenu, ModalConfirmar],
  templateUrl: './menus.html',
  styleUrl: './menus.css'
})
export class Menus implements OnInit {

  private menuApi = inject(MenuAdminApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaMenus | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalMenu = signal(false);
  menuSeleccionado: MenuItem | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarMenus();
  }

  cargarMenus(): void {
    this.menuApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarMenus();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarMenus();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarMenus();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNuevo(): void {
    this.menuSeleccionado = null;
    this.mostrarModalMenu.set(true);
  }

  abrirEditar(menu: MenuItem): void {
    this.menuSeleccionado = menu;
    this.mostrarModalMenu.set(true);
  }

  cerrarModalMenu(): void {
    this.mostrarModalMenu.set(false);
  }

  onMenuGuardado(): void {
    this.mostrarModalMenu.set(false);
    this.cargarMenus();
  }

  pedirBaja(menu: MenuItem): void {
    this.accionPendiente.set({ tipo: 'baja', menu });
  }

  pedirHabilitar(menu: MenuItem): void {
    this.accionPendiente.set({ tipo: 'habilitar', menu });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.menuApi.darDeBaja(accion.menu.codm)
      : this.menuApi.habilitar(accion.menu.codm);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Menú dado de baja.' : 'Menú habilitado.');
        this.accionPendiente.set(null);
        this.cargarMenus();
      },
      error: () => {
        this.mensaje.error('No se pudo completar la operación.');
        this.accionPendiente.set(null);
      }
    });
  }

  get textoConfirmacionPendiente(): string {
    const accion = this.accionPendiente();
    if (!accion) return '';
    return accion.tipo === 'baja'
      ? '¿Seguro de eliminar (dar de baja) el menú?'
      : '¿Seguro de habilitar el menú?';
  }
}