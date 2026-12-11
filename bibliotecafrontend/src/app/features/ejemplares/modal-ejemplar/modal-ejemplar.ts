import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EjemplarApi } from '../ejemplar.service';
import { Mensaje } from '../../../core/services/mensaje';
import { DatosEjemplar } from '../ejemplar.model';

@Component({
  selector: 'app-modal-ejemplar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-ejemplar.html',
  styleUrl: './modal-ejemplar.css'
})
export class ModalEjemplar {

  @Output() guardado = new EventEmitter<void>();
  @Output() cerrado = new EventEmitter<void>();

  private ejemplarApi = inject(EjemplarApi);
  private mensajeService = inject(Mensaje);

  datos: DatosEjemplar = {
    codt: 0,
    perResp: ''
  };

  cerrar() {
    this.cerrado.emit();
  }

  guardar() {
    if (!this.datos.codt || this.datos.codt <= 0) {
      this.mensajeService.advertencia('El código de texto es obligatorio');
      return;
    }

    this.ejemplarApi.crear(this.datos).subscribe({
      next: () => {
        this.mensajeService.exito('Ejemplar creado correctamente');
        this.guardado.emit();
      },
      error: (err) => {
        const msg = err?.error?.mensaje || 'Error al crear el ejemplar';
        this.mensajeService.error(msg);
      }
    });
  }
}