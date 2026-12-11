import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { Mensaje } from '../../../core/services/mensaje';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  login = '';
  password = '';

  @Output() loginExitoso = new EventEmitter<void>();

  @Output() cancelar = new EventEmitter<void>();

  private mensajeService = inject(Mensaje);

  constructor(private authService: Auth) { }

  onSubmit() {
    this.authService.login({ login: this.login, password: this.password }).subscribe({
      next: (response) => {
        this.mensajeService.exito(response.message ?? 'Inicio de sesión exitoso.');
        this.loginExitoso.emit();
      },
      error: (err) => {
        console.log('Error completo del login:', err);
        const mensaje = err?.error?.mensaje ?? 'Usuario o contraseña incorrectos.';
        this.mensajeService.error(mensaje);
      }
    });
  }

  onCancelar() {
    this.login = '';
    this.password = '';
    this.cancelar.emit();
  }
}
