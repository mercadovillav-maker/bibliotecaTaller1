import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal-confirmar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-confirmar.html',
  styleUrl: './modal-confirmar.css'
})
export class ModalConfirmar {
  @Input() pregunta = '¿Seguro de realizar esta operación?';
  @Output() aceptar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();
}
