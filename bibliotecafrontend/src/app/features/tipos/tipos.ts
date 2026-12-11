import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoApi, Tipo, PaginaTipos } from '../../core/services/tipo';
import { Mensaje } from '../../core/services/mensaje';
import { ModalTipo } from '../../shared/components/modal-tipo/modal-tipo';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { operacion: 'baja' | 'habilitar'; tipo: Tipo } | null;

@Component({
  selector: 'app-tipos',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalTipo, ModalConfirmar],
  templateUrl: './tipos.html',
  styleUrl: './tipos.css'
})
export class Tipos implements OnInit {

  private tipoApi = inject(TipoApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaTipos | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalTipo = signal(false);
  tipoSeleccionado: Tipo | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarTipos();
  }

  cargarTipos(): void {
    this.tipoApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarTipos();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarTipos();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarTipos();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNuevo(): void {
    this.tipoSeleccionado = null;
    this.mostrarModalTipo.set(true);
  }

  abrirEditar(tipo: Tipo): void {
    this.tipoSeleccionado = tipo;
    this.mostrarModalTipo.set(true);
  }

  cerrarModalTipo(): void {
    this.mostrarModalTipo.set(false);
  }

  onTipoGuardado(): void {
    this.mostrarModalTipo.set(false);
    this.cargarTipos();
  }

  pedirBaja(tipo: Tipo): void {
    this.accionPendiente.set({ operacion: 'baja', tipo });
  }

  pedirHabilitar(tipo: Tipo): void {
    this.accionPendiente.set({ operacion: 'habilitar', tipo });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.operacion === 'baja'
      ? this.tipoApi.darDeBaja(accion.tipo.codtipo)
      : this.tipoApi.habilitar(accion.tipo.codtipo);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.operacion === 'baja' ? 'Tipo dado de baja.' : 'Tipo habilitado.');
        this.accionPendiente.set(null);
        this.cargarTipos();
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
    return accion.operacion === 'baja'
      ? '¿Seguro de eliminar (dar de baja) el tipo?'
      : '¿Seguro de habilitar el tipo?';
  }
}