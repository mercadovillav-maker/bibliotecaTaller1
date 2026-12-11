import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RolApi, Rol } from '../../../core/services/rol';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-rol',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-rol.html',
  styleUrl: './modal-rol.css'
})
export class ModalRol implements OnInit {

  @Input() rol: Rol | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private rolApi = inject(RolApi);
  private mensaje = inject(Mensaje);

  nombre = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.rol !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos del Rol..' : 'Adicionar Rol..';
  }

  ngOnInit(): void {
    if (this.rol) {
      this.nombre = this.rol.nombre;
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del rol es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const peticion = this.esEdicion
      ? this.rolApi.modificar(this.rol!.codr, this.nombre.trim())
      : this.rolApi.crear(this.nombre.trim());

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Rol modificado correctamente.' : 'Rol registrado correctamente.');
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