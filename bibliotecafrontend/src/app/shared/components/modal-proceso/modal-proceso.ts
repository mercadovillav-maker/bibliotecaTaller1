import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProcesoApi, ProcesoItem } from '../../../core/services/proceso';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-proceso',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-proceso.html',
  styleUrl: './modal-proceso.css'
})
export class ModalProceso implements OnInit {

  @Input() proceso: ProcesoItem | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private procesoApi = inject(ProcesoApi);
  private mensaje = inject(Mensaje);

  nombre = '';
  enlace = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.proceso !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos del Proceso..' : 'Adicionar Proceso..';
  }

  ngOnInit(): void {
    if (this.proceso) {
      this.nombre = this.proceso.nombre;
      this.enlace = this.proceso.enlace;
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del proceso es obligatorio.');
      return;
    }
    if (!this.enlace.trim()) {
      this.error.set('El enlace del proceso es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const peticion = this.esEdicion
      ? this.procesoApi.modificar(this.proceso!.codp, this.nombre.trim(), this.enlace.trim())
      : this.procesoApi.crear(this.nombre.trim(), this.enlace.trim());

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Proceso modificado correctamente.' : 'Proceso registrado correctamente.');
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