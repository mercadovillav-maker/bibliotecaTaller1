import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditorialApi, Editorial } from '../../../core/services/editorial';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-editorial',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-editorial.html',
  styleUrl: './modal-editorial.css'
})
export class ModalEditorial implements OnInit {

  @Input() editorial: Editorial | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private editorialApi = inject(EditorialApi);
  private mensaje = inject(Mensaje);

  nombre = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.editorial !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos de la Editorial..' : 'Adicionar Editoriales..';
  }

  ngOnInit(): void {
    if (this.editorial) {
      this.nombre = this.editorial.nombre;
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre de la editorial es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const peticion = this.esEdicion
      ? this.editorialApi.modificar(this.editorial!.code, this.nombre.trim())
      : this.editorialApi.crear(this.nombre.trim());

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Editorial modificada correctamente.' : 'Editorial registrada correctamente.');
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