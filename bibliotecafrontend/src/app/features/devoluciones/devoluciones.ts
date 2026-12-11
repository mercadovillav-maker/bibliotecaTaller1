import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrestamoApi } from '../prestamos/prestamo.service';
import { Prestamo, DetallePrestamo } from '../prestamos/prestamo.model';
import { DevolucionApi } from './devolucion.service';
import { Auth } from '../../core/services/auth';
import { Mensaje } from '../../core/services/mensaje';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';
import { ModalMensaje } from '../../shared/components/modal-mensaje/modal-mensaje';

@Component({
  selector: 'app-devoluciones',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar, ModalMensaje],
  templateUrl: './devoluciones.html',
  styleUrl: './devoluciones.css'
})
export class Devoluciones implements OnInit {

  private prestamoApi = inject(PrestamoApi);
  private devolucionApi = inject(DevolucionApi);
  private auth = inject(Auth);
  mensajeService = inject(Mensaje);

  prestamos: Prestamo[] = [];
  paginaActual = 0;
  totalPaginas = 0;
  numerosDePagina: number[] = [];

  // Filtros B-13
  fechaInicio = '';
  fechaFin = '';
  filtroEstudiante = '';
  filtroNroPrestamo?: number;
  filtroDetalleEstado: 'PRESTADOS' | 'DEVUELTOS' = 'PRESTADOS';

  prestamoSeleccionado?: Prestamo;
  seleccionados = new Set<number>();

  mostrarConfirmar = false;
  preguntaConfirmar = '';

  ngOnInit(): void {
    this.cargarPrestamos();
  }

  cargarPrestamos(): void {
    this.prestamoApi.listar(undefined, 1, this.paginaActual).subscribe({
      next: (res) => {
        let lista = res.contenido;

        if (this.fechaInicio) {
          lista = lista.filter(p => p.fecha >= this.fechaInicio);
        }
        if (this.fechaFin) {
          lista = lista.filter(p => p.fecha <= this.fechaFin);
        }
        if (this.filtroEstudiante.trim()) {
          const q = this.filtroEstudiante.trim().toLowerCase();
          lista = lista.filter(p => (p.nombrePersona ?? '').toLowerCase().includes(q));
        }
        if (this.filtroNroPrestamo) {
          lista = lista.filter(p => p.codp === Number(this.filtroNroPrestamo));
        }

        // Filtrar según radio button Prestados / Devueltos
        lista = lista.filter(p => {
          const tienePendientes = p.detalle.some(d => d.estado === 1);
          return this.filtroDetalleEstado === 'PRESTADOS' ? tienePendientes : !tienePendientes;
        });

        this.prestamos = lista;
        this.totalPaginas = res.totalPaginas;
        this.numerosDePagina = Array.from({ length: res.totalPaginas }, (_, i) => i);

        if (this.prestamos.length > 0) {
          this.seleccionarPrestamo(this.prestamos[0]);
        } else {
          this.prestamoSeleccionado = undefined;
          this.seleccionados.clear();
        }
      },
      error: () => this.mensajeService.error('Error al cargar los préstamos.')
    });
  }

  buscar(): void {
    this.paginaActual = 0;
    this.cargarPrestamos();
  }

  cambiarFiltroEstado(valor: 'PRESTADOS' | 'DEVUELTOS'): void {
    this.filtroDetalleEstado = valor;
    this.paginaActual = 0;
    this.cargarPrestamos();
  }

  cambiarPagina(pagina: number): void {
    this.paginaActual = pagina;
    this.cargarPrestamos();
  }

  seleccionarPrestamo(p: Prestamo): void {
    this.prestamoSeleccionado = p;
    this.seleccionados.clear();
  }

  toggleEjemplar(item: DetallePrestamo): void {
    if (item.estado === 0) return; // Ya fue devuelto
    if (this.seleccionados.has(item.codinv)) {
      this.seleccionados.delete(item.codinv);
    } else {
      this.seleccionados.add(item.codinv);
    }
  }

  pedirGuardarDevolucion(): void {
    if (!this.prestamoSeleccionado || this.seleccionados.size === 0) {
      this.mensajeService.error('Seleccione al menos un ejemplar pendiente para devolver.');
      return;
    }
    this.preguntaConfirmar = `¿Confirmar la devolución de ${this.seleccionados.size} ejemplar(es) del préstamo Nro. ${this.prestamoSeleccionado.codp}?`;
    this.mostrarConfirmar = true;
  }

  ejecutarGuardarDevolucion(): void {
    if (!this.prestamoSeleccionado) return;
    this.mostrarConfirmar = false;

    this.devolucionApi.registrar({
      codp: this.prestamoSeleccionado.codp,
      login: this.auth.nombreUsuario() ?? undefined,
      codinvs: Array.from(this.seleccionados)
    }).subscribe({
      next: () => {
        this.mensajeService.exito('Devolución registrada correctamente.');
        this.seleccionados.clear();
        this.cargarPrestamos();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Error al registrar la devolución.';
        this.mensajeService.error(msg);
      }
    });
  }
}