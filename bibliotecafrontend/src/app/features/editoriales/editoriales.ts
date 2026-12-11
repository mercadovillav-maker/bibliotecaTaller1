import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditorialApi, Editorial, PaginaEditoriales } from '../../core/services/editorial';
import { Mensaje } from '../../core/services/mensaje';
import { ModalEditorial } from '../../shared/components/modal-editorial/modal-editorial';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; editorial: Editorial } | null;

@Component({
  selector: 'app-editoriales',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalEditorial, ModalConfirmar],
  templateUrl: './editoriales.html',
  styleUrl: './editoriales.css'
})
export class Editoriales implements OnInit {

  private editorialApi = inject(EditorialApi);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaEditoriales | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModalEditorial = signal(false);
  editorialSeleccionada: Editorial | null = null;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarEditoriales();
  }

  cargarEditoriales(): void {
    this.editorialApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarEditoriales();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarEditoriales();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarEditoriales();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNueva(): void {
    this.editorialSeleccionada = null;
    this.mostrarModalEditorial.set(true);
  }

  abrirEditar(editorial: Editorial): void {
    this.editorialSeleccionada = editorial;
    this.mostrarModalEditorial.set(true);
  }

  cerrarModalEditorial(): void {
    this.mostrarModalEditorial.set(false);
  }

  onEditorialGuardada(): void {
    this.mostrarModalEditorial.set(false);
    this.cargarEditoriales();
  }

  pedirBaja(editorial: Editorial): void {
    this.accionPendiente.set({ tipo: 'baja', editorial });
  }

  pedirHabilitar(editorial: Editorial): void {
    this.accionPendiente.set({ tipo: 'habilitar', editorial });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.editorialApi.darDeBaja(accion.editorial.code)
      : this.editorialApi.habilitar(accion.editorial.code);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Editorial dada de baja.' : 'Editorial habilitada.');
        this.accionPendiente.set(null);
        this.cargarEditoriales();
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
      ? '¿Seguro de eliminar (dar de baja) la editorial?'
      : '¿Seguro de habilitar la editorial?';
  }
}