import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutorApi, Autor } from '../../../core/services/autor';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-autor',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-autor.html',
  styleUrl: './modal-autor.css'
})
export class ModalAutor implements OnInit {

  @Input() autor: Autor | null = null;
  @Input() soloLectura = false;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private autorApi = inject(AutorApi);
  private mensaje = inject(Mensaje);

  nombre = '';
  apPaterno = '';
  apMaterno = '';
  genero: 'M' | 'F' = 'M';

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esEdicion(): boolean {
    return this.autor !== null;
  }

  get titulo(): string {
    if (this.soloLectura) return 'Datos del Autor..';
    return this.esEdicion ? 'Modificar Datos del Autor..' : 'Adicionar Nuevo Autor..';
  }

  ngOnInit(): void {
    if (this.autor) {
      this.nombre = this.autor.nombre;
      this.apPaterno = this.autor.ap ?? '';
      this.apMaterno = this.autor.am ?? '';
      this.genero = (this.autor.genero as 'M' | 'F') ?? 'M';
    }
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre del autor es obligatorio.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const datos = {
      nombre: this.nombre.trim(),
      ap: this.apPaterno.trim() || null,
      am: this.apMaterno.trim() || null,
      genero: this.genero
    };

    const peticion = this.esEdicion
      ? this.autorApi.modificar(this.autor!.coda, datos)
      : this.autorApi.crear(datos);

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(this.esEdicion ? 'Autor modificado correctamente.' : 'Autor registrado correctamente.');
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
