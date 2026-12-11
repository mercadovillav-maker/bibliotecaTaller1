import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PersonaApi, Persona, PaginaPersonas } from '../../core/services/persona';
import { Mensaje } from '../../core/services/mensaje';
import { ModalPersona } from '../../shared/components/modal-persona/modal-persona';
import { ModalAcceso } from '../../shared/components/modal-acceso/modal-acceso';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

type AccionPendiente = { tipo: 'baja' | 'habilitar'; persona: Persona } | null;

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalPersona, ModalAcceso, ModalConfirmar],
  templateUrl: './personal.html',
  styleUrl: './personal.css'
})
export class Personal implements OnInit {

  private personaApi = inject(PersonaApi);
  private mensaje = inject(Mensaje);
  private router = inject(Router);

  pagina = signal<PaginaPersonas | null>(null);

  filtro = '';
  estadoSeleccionado: number | null = 1;
  tipoperSeleccionado = '';
  paginaActual = 0;

  // Modal "Nuevo / Modificar / Ver"
  mostrarModalPersona = signal(false);
  personaSeleccionada: Persona | null = null;
  modoSoloLectura = false;

  // Modal de acceso
  mostrarModalAcceso = signal(false);
  personaParaAcceso: Persona | null = null;

  // Confirmación genérica para baja/habilitar
  accionPendiente = signal<AccionPendiente>(null);

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {
    this.personaApi
      .listar(this.filtro, this.estadoSeleccionado, this.tipoperSeleccionado || null, this.paginaActual)
      .subscribe(data => this.pagina.set(data));
  }

  buscarAlPresionarEnter(): void {
    this.paginaActual = 0;
    this.cargarPersonas();
  }

  cambiarEstado(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.paginaActual = 0;
    this.cargarPersonas();
  }

  cambiarTipoPersonal(): void {
    this.paginaActual = 0;
    this.cargarPersonas();
  }

  // ---------- Paginación ----------
  irAPagina(numero: number): void {
    const total = this.pagina()?.totalPaginas ?? 1;
    if (numero < 0 || numero >= total) return;
    this.paginaActual = numero;
    this.cargarPersonas();
  }

  get numerosDePagina(): number[] {
    const total = this.pagina()?.totalPaginas ?? 0;
    return Array.from({ length: total }, (_, i) => i);
  }

  // ---------- Modal Nuevo / Modificar / Ver ----------
  abrirNuevo(): void {
    this.personaSeleccionada = null;
    this.modoSoloLectura = false;
    this.mostrarModalPersona.set(true);
  }

  abrirEditar(persona: Persona): void {
    this.personaSeleccionada = persona;
    this.modoSoloLectura = false;
    this.mostrarModalPersona.set(true);
  }

  abrirVer(persona: Persona): void {
    this.personaSeleccionada = persona;
    this.modoSoloLectura = true;
    this.mostrarModalPersona.set(true);
  }

  cerrarModalPersona(): void {
    this.mostrarModalPersona.set(false);
  }

  onPersonaGuardada(): void {
    this.mostrarModalPersona.set(false);
    this.cargarPersonas();
  }

  // ---------- Modal de acceso ----------
  abrirAcceso(persona: Persona): void {
    this.personaParaAcceso = persona;
    this.mostrarModalAcceso.set(true);
  }

  cerrarModalAcceso(): void {
    this.mostrarModalAcceso.set(false);
  }

  onAccesoGuardado(): void {
    this.mostrarModalAcceso.set(false);
    this.cargarPersonas();
  }

  // ---------- Baja / Habilitar ----------
  pedirBaja(persona: Persona): void {
    this.accionPendiente.set({ tipo: 'baja', persona });
  }

  pedirHabilitar(persona: Persona): void {
    this.accionPendiente.set({ tipo: 'habilitar', persona });
  }

  cancelarAccionPendiente(): void {
    this.accionPendiente.set(null);
  }

  confirmarAccionPendiente(): void {
    const accion = this.accionPendiente();
    if (!accion) return;

    const peticion = accion.tipo === 'baja'
      ? this.personaApi.darDeBaja(accion.persona.codper)
      : this.personaApi.habilitar(accion.persona.codper);

    peticion.subscribe({
      next: () => {
        this.mensaje.exito(accion.tipo === 'baja' ? 'Persona dada de baja.' : 'Persona habilitada.');
        this.accionPendiente.set(null);
        this.cargarPersonas();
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
      ? '¿Seguro de eliminar (dar de baja) a esta persona?'
      : '¿Seguro de habilitar a esta persona?';
  }

  cerrar(): void {
    this.router.navigate(['/']);
  }
}
