import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProcesoApi, ProcesoItem, PaginaProcesos } from '../../core/services/proceso';
import { Mensaje } from '../../core/services/mensaje';
import { ModalProceso } from '../../shared/components/modal-proceso/modal-proceso';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; proceso: ProcesoItem } | null;

@Component({
  selector: 'app-procesos',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalProceso, ModalConfirmar],
  templateUrl: './procesos.html',
  styleUrl: './procesos.css'
})
export class Procesos implements OnInit {

  private procesoApi = inject(ProcesoApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaProcesos | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalProceso = signal(false);
  procesoSeleccionado: ProcesoItem | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarProcesos();
  }

  cargarProcesos(): void {
    this.procesoApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarProcesos();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarProcesos();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarProcesos();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNuevo(): void {
    this.procesoSeleccionado = null;
    this.mostrarModalProceso.set(true);
  }

  abrirEditar(proceso: ProcesoItem): void {
    this.procesoSeleccionado = proceso;
    this.mostrarModalProceso.set(true);
  }

  cerrarModalProceso(): void {
    this.mostrarModalProceso.set(false);
  }

  onProcesoGuardado(): void {
    this.mostrarModalProceso.set(false);
    this.cargarProcesos();
  }

  pedirBaja(proceso: ProcesoItem): void {
    this.accionPendiente.set({ tipo: 'baja', proceso });
  }

  pedirHabilitar(proceso: ProcesoItem): void {
    this.accionPendiente.set({ tipo: 'habilitar', proceso });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.procesoApi.darDeBaja(accion.proceso.codp)
      : this.procesoApi.habilitar(accion.proceso.codp);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Proceso dado de baja.' : 'Proceso habilitado.');
        this.accionPendiente.set(null);
        this.cargarProcesos();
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
      ? '¿Seguro de eliminar (dar de baja) el proceso?'
      : '¿Seguro de habilitar el proceso?';
  }
}