import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoApi, Tipo } from '../../../core/services/tipo';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-tipo',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-tipo.html',
  styleUrl: './modal-tipo.css'
})
export class ModalTipo implements OnInit {

  @Input() tipo: Tipo | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private tipoApi = inject(TipoApi);
  private mensaje = inject(Mensaje);

  nombre = '';
  conDocumento = false;

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.tipo !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos del Tipo..' : 'Adicionar Tipos..';
  }

  ngOnInit(): void {
    if (this.tipo) {
      this.nombre = this.tipo.nombre;
      this.conDocumento = this.tipo.sw === 1;
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del tipo es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const sw = this.conDocumento ? 1 : 0;

    const peticion = this.esEdicion
      ? this.tipoApi.modificar(this.tipo!.codtipo, this.nombre.trim(), sw)
      : this.tipoApi.crear(this.nombre.trim(), sw);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Tipo modificado correctamente.' : 'Tipo registrado correctamente.');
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