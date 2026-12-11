import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonaApi } from '../../../core/services/persona';
import { Mensaje } from '../../../core/services/mensaje';

const EXTENSIONES_PERMITIDAS = ['png', 'jpg', 'jpeg', 'gif', 'webp'];
const TIPOS_PERMITIDOS = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const TAMANIO_MAXIMO = 5 * 1024 * 1024;

@Component({
  selector: 'app-modal-foto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-foto.html',
  styleUrl: './modal-foto.css'
})
export class ModalFoto {

  @Input() codper!: number;
  @Output() fotoActualizada = new EventEmitter<string>();
  @Output() cancelar = new EventEmitter<void>();

  archivoSeleccionado: File | null = null;
  nombreArchivo = signal<string>('');
  guardando = signal(false);

  constructor(private personaApi: PersonaApi, private mensajeService: Mensaje) {}

  onArchivoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) return;

    const extension = archivo.name.split('.').pop()?.toLowerCase() ?? '';
    const extensionValida = EXTENSIONES_PERMITIDAS.includes(extension);
    const tipoValido = archivo.type === '' || TIPOS_PERMITIDOS.includes(archivo.type);

    if (!extensionValida || !tipoValido) {
      this.rechazar(input, 'Solo se permiten imágenes en formato PNG, JPG, GIF o WEBP.');
      return;
    }

    if (archivo.size > TAMANIO_MAXIMO) {
      this.rechazar(input, 'La imagen no puede superar los 5 MB.');
      return;
    }

    this.archivoSeleccionado = archivo;
    this.nombreArchivo.set(archivo.name);
  }

  modificar(): void {
    if (!this.archivoSeleccionado || !this.codper) return;

    this.guardando.set(true);
    this.personaApi.subirFoto(this.codper, this.archivoSeleccionado).subscribe({
      next: persona => {
        this.guardando.set(false);
        this.fotoActualizada.emit(persona.foto ?? '');
      },
      error: (err) => {
        this.guardando.set(false);
        this.mensajeService.error(err?.error?.mensaje ?? 'No se pudo subir la foto.');
      }
    });
  }

  onCancelar(): void {
    this.cancelar.emit();
  }

  private rechazar(input: HTMLInputElement, texto: string): void {
    input.value = '';
    this.archivoSeleccionado = null;
    this.nombreArchivo.set('');
    this.mensajeService.advertencia(texto, 'Archivo no permitido');
  }
}