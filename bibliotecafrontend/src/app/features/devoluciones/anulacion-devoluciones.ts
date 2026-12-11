import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DevolucionApi } from './devolucion.service';
import { Devolucion } from './devolucion.model';
import { Mensaje } from '../../core/services/mensaje';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';
import { ModalMensaje } from '../../shared/components/modal-mensaje/modal-mensaje';

@Component({
  selector: 'app-anulacion-devoluciones',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar, ModalMensaje],
  templateUrl: './anulacion-devoluciones.html',
  styleUrl: './anulacion-devoluciones.css'
})
export class AnulacionDevoluciones implements OnInit {

  private devolucionApi = inject(DevolucionApi);
  mensajeService = inject(Mensaje);

  devoluciones: Devolucion[] = [];
  paginaActual = 0;
  totalPaginas = 0;
  numerosDePagina: number[] = [];

  // Filtros B-14
  fechaInicio = '';
  fechaFin = '';
  filtroEstudiante = '';
  filtroEstado?: number = 1; // 1=Activos, 0=Bajas, undefined=Todos

  devolucionSeleccionada?: Devolucion;
  devolucionAAnular?: Devolucion;
  mostrarConfirmar = false;
  preguntaConfirmar = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.devolucionApi.listar(
      this.fechaInicio || undefined,
      this.fechaFin || undefined,
      this.filtroEstudiante || undefined,
      this.filtroEstado,
      this.paginaActual
    ).subscribe({
      next: (res) => {
        this.devoluciones = res.contenido;
        this.totalPaginas = res.totalPaginas;
        this.numerosDePagina = Array.from({ length: res.totalPaginas }, (_, i) => i);

        if (this.devoluciones.length > 0) {
          this.devolucionSeleccionada = this.devoluciones[0];
        } else {
          this.devolucionSeleccionada = undefined;
        }
      },
      error: () => this.mensajeService.error('Error al cargar las devoluciones.')
    });
  }

  buscar(): void {
    this.paginaActual = 0;
    this.cargar();
  }

  cambiarEstado(estado: number | undefined): void {
    this.filtroEstado = estado;
    this.paginaActual = 0;
    this.cargar();
  }

  cambiarPagina(pagina: number): void {
    this.paginaActual = pagina;
    this.cargar();
  }

  seleccionarDevolucion(d: Devolucion): void {
    this.devolucionSeleccionada = d;
  }

  confirmarAnular(d: Devolucion): void {
    this.devolucionAAnular = d;
    this.preguntaConfirmar = `¿Seguro de anular la devolución Nro. ${d.codd}? Los ejemplares volverán a estado prestado.`;
    this.mostrarConfirmar = true;
  }

  ejecutarAnular(): void {
    if (!this.devolucionAAnular) return;
    this.mostrarConfirmar = false;

    this.devolucionApi.anular(this.devolucionAAnular.codd).subscribe({
      next: () => {
        this.mensajeService.exito('Devolución anulada correctamente.');
        this.cargar();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Error al anular la devolución.';
        this.mensajeService.error(msg);
      }
    });
  }
}