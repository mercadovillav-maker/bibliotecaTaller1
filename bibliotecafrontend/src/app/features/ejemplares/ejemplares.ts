import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EjemplarApi } from './ejemplar.service';
import { Ejemplar } from './ejemplar.model';
import { Auth } from '../../core/services/auth';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';
import { ModalMensaje } from '../../shared/components/modal-mensaje/modal-mensaje';
import { ModalEjemplar } from './modal-ejemplar/modal-ejemplar';
import { Mensaje } from '../../core/services/mensaje';

@Component({
  selector: 'app-ejemplares',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar, ModalMensaje, ModalEjemplar],
  templateUrl: './ejemplares.html',
  styleUrl: './ejemplares.css'
})
export class Ejemplares implements OnInit {

  private ejemplarApi = inject(EjemplarApi);
  private auth = inject(Auth);
  mensajeService = inject(Mensaje);

  ejemplares: Ejemplar[] = [];
  paginaActual = 0;
  totalPaginas = 0;
  numerosDePagina: number[] = [];

  filtroCodT?: number;
  filtroEstado?: number;

  mostrarConfirmar = false;
  mostrarCrear = false;
  preguntaConfirmar = '';
  ejemplarSeleccionado?: Ejemplar;

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.ejemplarApi.listar(this.filtroCodT, this.filtroEstado, this.paginaActual)
      .subscribe({
        next: (res) => {
          this.ejemplares = res.contenido;
          this.totalPaginas = res.totalPaginas;
          this.numerosDePagina = Array.from({ length: res.totalPaginas }, (_, i) => i);
        },
        error: () => this.mensajeService.error('Error al cargar ejemplares')
      });
  }

  buscar() {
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

  verDetalle(e: Ejemplar) {
    this.ejemplarSeleccionado = e;
  }

  confirmarBaja(e: Ejemplar) {
    this.ejemplarSeleccionado = e;
    this.preguntaConfirmar = `¿Dar de baja el ejemplar Nro. ${e.codinv}?`;
    this.mostrarConfirmar = true;
  }

  ejecutarBaja() {
    if (!this.ejemplarSeleccionado) return;
    this.mostrarConfirmar = false;
    const responsable = this.auth.nombreUsuario() || 'sistema';
    this.ejemplarApi.darDeBaja(this.ejemplarSeleccionado.codinv, responsable)
      .subscribe({
        next: () => {
          this.mensajeService.exito('Ejemplar dado de baja correctamente');
          this.cargar();
        },
        error: () => this.mensajeService.error('Error al dar de baja')
      });
  }

  habilitar(codinv: number) {
    this.ejemplarApi.habilitar(codinv).subscribe({
      next: () => {
        this.mensajeService.exito('Ejemplar habilitado correctamente');
        this.cargar();
      },
      error: () => this.mensajeService.error('Error al habilitar')
    });
  }

  cambiarEstado(estado: number | undefined) {
    this.filtroEstado = estado;
    this.paginaActual = 0;
    this.cargar();
  }
}