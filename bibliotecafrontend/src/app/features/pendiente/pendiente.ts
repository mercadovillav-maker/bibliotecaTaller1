import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pendiente',
  standalone: true,
  template: `
    <div class="pendiente">
      <h2>Pantalla en construcción</h2>
      <p>El proceso <strong>{{ ruta }}</strong> todavía no tiene su pantalla.</p>
    </div>
  `,
  styles: [`
    .pendiente {
      background: white;
      border-radius: 8px;
      padding: 32px;
      text-align: center;
      color: #475569;
    }
    .pendiente h2 {
      margin: 0 0 8px;
      color: #1e293b;
    }
  `]
})
export class Pendiente {

  constructor(private router: Router) {}

  get ruta(): string {
    return this.router.url;
  }
}