import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextoApi, Texto, PaginaTextos } from './texto.service';
import { Catalogos } from '../../core/services/catalogos';
import { Mensaje } from '../../core/services/mensaje';
import { ModalTexto } from './modal-texto/modal-texto';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { operacion: 'baja' | 'habilitar'; texto: Texto } | null;

@Component({
  selector: 'app-textos',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalTexto, ModalConfirmar],
  templateUrl: './textos.html',
  styleUrl: './textos.css'
})
export class Textos implements OnInit {

  private textoApi = inject(TextoApi);
  private catalogos = inject(Catalogos);
  private mensaje = inject(Mensaje);

  pagina = signal<PaginaTextos | null>(null);

  // nombres de áreas y editoriales para mostrarlos en la tabla
  private nombresAreas = new Map<number, string>();
  private nombresEditoriales = new Map<number, string>();

  filtro = '';
  estadoSeleccionado: number | null = 1;
  paginaActual = 0;

  mostrarModal = signal(false);
  textoSeleccionado: Texto | null = null;
  soloLectura = false;

  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.catalogos.areas().subscribe(lista => lista.forEach(a => this.nombresAreas.set(a.coda, a.nombre)));
    this.catalogos.editoriales().subscribe(lista => lista.forEach(e => this.nombresEditoriales.set(e.code, e.nombre)));
    this.cargar();
  }

  nombreArea(coda: number): string {
    return this.nombresAreas.get(coda) ?? '';
  }

  nombreEditorial(code: number): string {
    return this.nombresEditoriales.get(code) ?? '';
  }

  cargar(): void {
    this.textoApi
      .listar(this.filtro, this.estadoSeleccionado, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargar();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargar();
  }

  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargar();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  abrirNuevo(): void {
    this.textoSeleccionado = null;
    this.soloLectura = false;
    this.mostrarModal.set(true);
  }

  abrirEditar(texto: Texto): void {
    this.textoSeleccionado = texto;
    this.soloLectura = false;
    this.mostrarModal.set(true);
  }

  abrirVer(texto: Texto): void {
    this.textoSeleccionado = texto;
    this.soloLectura = true;
    this.mostrarModal.set(true);
  }

  cerrarModal(): void {
    this.mostrarModal.set(false);
  }

  onGuardado(): void {
    this.mostrarModal.set(false);
    this.cargar();
  }

  pedirBaja(texto: Texto): void {
    this.accionPendiente.set({ operacion: 'baja', texto });
  }

  pedirHabilitar(texto: Texto): void {
    this.accionPendiente.set({ operacion: 'habilitar', texto });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.operacion === 'baja'
      ? this.textoApi.darDeBaja(accion.texto.codt)
      : this.textoApi.habilitar(accion.texto.codt);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.operacion === 'baja' ? 'Texto dado de baja.' : 'Texto habilitado.');
        this.accionPendiente.set(null);
        this.cargar();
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
      ? '¿Seguro de eliminar (dar de baja) el texto?'
      : '¿Seguro de habilitar el texto?';
  }
}