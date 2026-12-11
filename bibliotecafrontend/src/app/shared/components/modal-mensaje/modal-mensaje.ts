import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mensaje } from '../../../core/services/mensaje';

@Component({
  selector: 'app-modal-mensaje',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-mensaje.html',
  styleUrl: './modal-mensaje.css',
})
export class ModalMensaje {

  mensajeService = inject(Mensaje);

  icono = computed(() => {
    switch (this.mensajeService.estado().tipo) {
      case 'exito': return '✅';
      case 'error': return '⛔';
      case 'advertencia': return '⚠️';
      default: return 'ℹ️';
    }
  });

  cerrar(): void {
    this.mensajeService.cerrar();
  }
}
