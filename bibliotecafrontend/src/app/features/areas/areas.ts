import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AreaApi, Area, PaginaAreas } from '../../core/services/area';
import { Mensaje } from '../../core/services/mensaje';
import { ModalArea } from '../../shared/components/modal-area/modal-area';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; area: Area } | null;

@Component({
  selector: 'app-areas',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalArea, ModalConfirmar],
  templateUrl: './areas.html',
  styleUrl: './areas.css'
})
export class Areas implements OnInit {

  private areaApi = inject(AreaApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaAreas | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalArea = signal(false);
  areaSeleccionada: Area | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarAreas();
  }

  cargarAreas(): void {
    this.areaApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarAreas();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarAreas();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarAreas();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNueva(): void {
    this.areaSeleccionada = null;
    this.mostrarModalArea.set(true);
  }

  abrirEditar(area: Area): void {
    this.areaSeleccionada = area;
    this.mostrarModalArea.set(true);
  }

  cerrarModalArea(): void {
    this.mostrarModalArea.set(false);
  }

  onAreaGuardada(): void {
    this.mostrarModalArea.set(false);
    this.cargarAreas();
  }

  pedirBaja(area: Area): void {
    this.accionPendiente.set({ tipo: 'baja', area });
  }

  pedirHabilitar(area: Area): void {
    this.accionPendiente.set({ tipo: 'habilitar', area });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.areaApi.darDeBaja(accion.area.coda)
      : this.areaApi.habilitar(accion.area.coda);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Área dada de baja.' : 'Área habilitada.');
        this.accionPendiente.set(null);
        this.cargarAreas();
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
      ? '¿Seguro de eliminar (dar de baja) el área?'
      : '¿Seguro de habilitar el área?';
  }
}