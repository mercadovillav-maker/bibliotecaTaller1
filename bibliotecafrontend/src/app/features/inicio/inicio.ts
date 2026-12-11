import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { Ui } from '../../core/services/ui';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  constructor(public auth: Auth, public ui: Ui) {}

  conectado(): boolean {
    return this.auth.estaConectado();
  }

  nombre(): string {
    return this.auth.nombreUsuario() ?? '';
  }

  acceder(): void {
    this.ui.abrirLogin();
  }
} 