import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrestamoApi } from './prestamo.service';
import { Prestamo } from './prestamo.model';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';
import { ModalMensaje } from '../../shared/components/modal-mensaje/modal-mensaje';
import { Mensaje } from '../../core/services/mensaje';
import { ModalPrestamo } from './modal-prestamo/modal-prestamo';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar, ModalMensaje, ModalPrestamo],
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css'
})
export class Prestamos implements OnInit {

  private prestamoApi = inject(PrestamoApi);
  mensajeService = inject(Mensaje);

  prestamos: Prestamo[] = [];
  paginaActual = 0;
  totalPaginas = 0;
  numerosDePagina: number[] = [];

  filtroCi?: number;
  filtroEstado?: number;

  mostrarCrear = false;
  mostrarConfirmar = false;
  preguntaConfirmar = '';
  prestamoSeleccionado?: Prestamo;

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.prestamoApi.listar(this.filtroCi, this.filtroEstado, this.paginaActual)
      .subscribe({
        next: (res) => {
          this.prestamos = res.contenido;
          this.totalPaginas = res.totalPaginas;
          this.numerosDePagina = Array.from({ length: res.totalPaginas }, (_, i) => i);
        },
        error: () => this.mensajeService.error('Error al cargar préstamos')
      });
  }

  buscar() {
    this.paginaActual = 0;
    this.cargar();
  }

  cambiarEstado(estado: number | undefined) {
    this.filtroEstado = estado;
    this.paginaActual = 0;
    this.cargar();
  }

  cambiarPagina(pagina: number) {
    this.paginaActual = pagina;
    this.cargar();
  }

  abrirModalCrear() {
    this.mostrarCrear = true;
  }

  confirmarAnular(p: Prestamo) {
    this.prestamoSeleccionado = p;
    this.preguntaConfirmar = `¿Anular el préstamo Nro. ${p.codp}?`;
    this.mostrarConfirmar = true;
  }

  ejecutarAnular() {
    if (!this.prestamoSeleccionado) return;
    this.mostrarConfirmar = false;
    this.prestamoApi.anular(this.prestamoSeleccionado.codp).subscribe({
      next: () => {
        this.mensajeService.exito('Préstamo anulado correctamente');
        this.cargar();
      },
      error: () => this.mensajeService.error('Error al anular el préstamo')
    });
  }
}