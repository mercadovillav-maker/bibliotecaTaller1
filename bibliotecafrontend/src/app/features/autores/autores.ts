import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutorApi, Autor, PaginaAutores } from '../../core/services/autor';
import { Mensaje } from '../../core/services/mensaje';
import { ModalAutor } from '../../shared/components/modal-autor/modal-autor';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; autor: Autor } | null;

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalAutor, ModalConfirmar],
  templateUrl: './autores.html',
  styleUrl: './autores.css'
})
export class Autores implements OnInit {

  private autorApi = inject(AutorApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaAutores | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalAutor = signal(false);
  autorSeleccionado: Autor | null = null;
  modoSoloLectura = false;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarAutores();
  }

  cargarAutores(): void {
    this.autorApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarAutores();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarAutores();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarAutores();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  nombreCompleto(autor: Autor): string {
    return [autor.ap, autor.am, autor.nombre].filter(parte => !!parte).join(' ');
  }

  abrirNuevo(): void {
    this.autorSeleccionado = null;
    this.modoSoloLectura = false;
    this.mostrarModalAutor.set(true);
  }

  abrirEditar(autor: Autor): void {
    this.autorSeleccionado = autor;
    this.modoSoloLectura = false;
    this.mostrarModalAutor.set(true);
  }

  abrirVer(autor: Autor): void {
    this.autorSeleccionado = autor;
    this.modoSoloLectura = true;
    this.mostrarModalAutor.set(true);
  }

  cerrarModalAutor(): void {
    this.mostrarModalAutor.set(false);
  }

  onAutorGuardado(): void {
    this.mostrarModalAutor.set(false);
    this.cargarAutores();
  }

  pedirBaja(autor: Autor): void {
    this.accionPendiente.set({ tipo: 'baja', autor });
  }

  pedirHabilitar(autor: Autor): void {
    this.accionPendiente.set({ tipo: 'habilitar', autor });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.autorApi.darDeBaja(accion.autor.coda)
      : this.autorApi.habilitar(accion.autor.coda);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Autor dado de baja.' : 'Autor habilitado.');
        this.accionPendiente.set(null);
        this.cargarAutores();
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
      ? '¿Seguro de eliminar (dar de baja) el autor?'
      : '¿Seguro de habilitar el autor?';
  }
}
