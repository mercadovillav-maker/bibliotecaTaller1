import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AreaApi, Area } from '../../../core/services/area';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-area',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-area.html',
  styleUrl: './modal-area.css'
})
export class ModalArea implements OnInit {

  @Input() area: Area | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private areaApi = inject(AreaApi);
  private mensaje = inject(Mensaje);

  nombre = '';
  observacion = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.area !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos del Area..' : 'Adicionar Areas..';
  }

  ngOnInit(): void {
    if (this.area) {
      this.nombre = this.area.nombre;
      this.observacion = this.area.observacion ?? '';
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del área es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const peticion = this.esEdicion
      ? this.areaApi.modificar(this.area!.coda, this.nombre.trim(), this.observacion.trim() || null)
      : this.areaApi.crear(this.nombre.trim(), this.observacion.trim() || null);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Área modificada correctamente.' : 'Área registrada correctamente.');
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