import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuAdminApi, MenuItem } from '../../../core/services/menu-admin';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-menu',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-menu.html',
  styleUrl: './modal-menu.css'
})
export class ModalMenu implements OnInit {

  @Input() menu: MenuItem | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private menuApi = inject(MenuAdminApi);
  private mensaje = inject(Mensaje);

  nombre = '';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.menu !== null;
  }

  get titulo(): string {
    return this.esEdicion ? 'Modificar Datos del Menú..' : 'Adicionar Menú..';
  }

  ngOnInit(): void {
    if (this.menu) {
      this.nombre = this.menu.nombre;
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del menú es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const peticion = this.esEdicion
      ? this.menuApi.modificar(this.menu!.codm, this.nombre.trim())
      : this.menuApi.crear(this.nombre.trim());

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Menú modificado correctamente.' : 'Menú registrado correctamente.');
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