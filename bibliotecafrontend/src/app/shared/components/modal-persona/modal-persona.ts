import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PersonaApi, Persona, PersonaFormulario } from '../../../core/services/persona';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-persona',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-persona.html',
  styleUrl: './modal-persona.css'
})
export class ModalPersona implements OnInit {

  @Input() persona: Persona | null = null;
  @Input() soloLectura = false;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private personaApi = inject(PersonaApi);
  private mensaje = inject(Mensaje);

  cedula: number | null = null;
  nombre = '';
  apPaterno = '';
  apMaterno = '';
  genero: 'M' | 'F' = 'M';
  tipoPersonal: 'A' | 'P' = 'A';
  telefonos: string[] = [];
  nuevoTelefono = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.persona !== null;
  }

  get titulo(): string {
    if (this.soloLectura) return 'Datos de la Persona..';
    return this.esEdicion ? 'Modificar Datos de la Persona..' : 'Adicionar Nueva Persona..';
  }

  ngOnInit(): void {
    if (this.persona) {
      this.cedula = this.persona.ci;
      this.nombre = this.persona.nombre;
      this.apPaterno = this.persona.ap;
      this.apMaterno = this.persona.am;
      this.genero = (this.persona.genero as 'M' | 'F') ?? 'M';
      this.tipoPersonal = (this.persona.tipoper as 'A' | 'P') ?? 'A';
      this.telefonos = [...(this.persona.telefonos ?? [])];
    }
  }

  agregarTelefono(): void {
    const numero = this.nuevoTelefono.trim();
    if (!numero) return;
    this.telefonos.push(numero);
    this.nuevoTelefono = '';
  }

  quitarTelefono(index: number): void {
    this.telefonos.splice(index, 1);
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const datos: PersonaFormulario = {
      nombre: this.nombre.trim(),
      ap: this.apPaterno.trim(),
      am: this.apMaterno.trim(),
      genero: this.genero,
      tipoper: this.tipoPersonal,
      ci: this.cedula,
      telefonos: this.telefonos,
    };

    const peticion = this.esEdicion
      ? this.personaApi.modificar(this.persona!.codper, datos)
      : this.personaApi.crear(datos);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Persona modificada correctamente.' : 'Persona registrada correctamente.');
        this.guardado.emit();
      },
      error: () => {
        this.guardando.set(false);
        this.mensaje.error('No se pudo guardar los datos. Intenta de nuevo.');
      }
    });
  }

  cancelarConfirmacion(): void {
    this.mostrarConfirmacion.set(false);
  }

  onCancelar(): void {
    this.cancelar.emit();
  }
}
