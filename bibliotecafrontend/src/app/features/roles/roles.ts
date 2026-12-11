import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RolApi, Rol, PaginaRoles } from '../../core/services/rol';
import { Mensaje } from '../../core/services/mensaje';
import { ModalRol } from '../../shared/components/modal-rol/modal-rol';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; rol: Rol } | null;

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalRol, ModalConfirmar],
  templateUrl: './roles.html',
  styleUrl: './roles.css'
})
export class Roles implements OnInit {

  private rolApi = inject(RolApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaRoles | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalRol = signal(false);
  rolSeleccionado: Rol | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.rolApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarRoles();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarRoles();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarRoles();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNuevo(): void {
    this.rolSeleccionado = null;
    this.mostrarModalRol.set(true);
  }

  abrirEditar(rol: Rol): void {
    this.rolSeleccionado = rol;
    this.mostrarModalRol.set(true);
  }

  cerrarModalRol(): void {
    this.mostrarModalRol.set(false);
  }

  onRolGuardado(): void {
    this.mostrarModalRol.set(false);
    this.cargarRoles();
  }

  pedirBaja(rol: Rol): void {
    this.accionPendiente.set({ tipo: 'baja', rol });
  }

  pedirHabilitar(rol: Rol): void {
    this.accionPendiente.set({ tipo: 'habilitar', rol });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.rolApi.darDeBaja(accion.rol.codr)
      : this.rolApi.habilitar(accion.rol.codr);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Rol dado de baja.' : 'Rol habilitado.');
        this.accionPendiente.set(null);
        this.cargarRoles();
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
      ? '¿Seguro de eliminar (dar de baja) el rol?'
      : '¿Seguro de habilitar el rol?';
  }
}