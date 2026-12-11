import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrestamoApi } from '../prestamo.service';
import { Auth } from '../../../core/services/auth';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../../../shared/components/modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-prestamo',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-prestamo.html',
  styleUrl: './modal-prestamo.css'
})
export class ModalPrestamo {

  @Output() guardado = new EventEmitter<void>();
  @Output() cerrado = new EventEmitter<void>();

  private prestamoApi = inject(PrestamoApi);
  private auth = inject(Auth);
  private mensajeService = inject(Mensaje);

  datos = {
    ci: 0,
    tipopres: 1,
    fini: '',
    ffin: '',
    login: this.auth.nombreUsuario() ?? ''
  };

  codinvs: number[] = [0];
  mostrarConfirmacion = false;

  cerrar() {
    this.cerrado.emit();
  }

  agregarEjemplar() {
    this.codinvs.push(0);
  }

  quitarEjemplar(index: number) {
    if (this.codinvs.length > 1) {
      this.codinvs.splice(index, 1);
    }
  }

  guardar() {
    if (!this.datos.ci || this.datos.ci <= 0) {
      this.mensajeService.advertencia('El CI de la persona es obligatorio');
      return;
    }
    if (!this.datos.fini || !this.datos.ffin) {
      this.mensajeService.advertencia('Las fechas son obligatorias');
      return;
    }
    const codinvs = this.codinvs.filter(c => c > 0);
    if (codinvs.length === 0) {
      this.mensajeService.advertencia('Debe agregar al menos un ejemplar');
      return;
    }

    this.mostrarConfirmacion = true;
  }

  confirmarGuardar() {
    this.mostrarConfirmacion = false;
    const codinvs = this.codinvs.filter(c => c > 0);

    this.prestamoApi.crear({
      ci: this.datos.ci,
      tipopres: this.datos.tipopres,
      fini: this.datos.fini,
      ffin: this.datos.ffin,
      login: this.datos.login || this.auth.nombreUsuario() || undefined,
      codinvs
    }).subscribe({
      next: () => {
        this.mensajeService.exito('Préstamo registrado correctamente');
        this.guardado.emit();
      },
      error: (err) => {
        const msg = err?.error?.mensaje || 'Error al registrar el préstamo';
        this.mensajeService.error(msg);
      }
    });
  }
}