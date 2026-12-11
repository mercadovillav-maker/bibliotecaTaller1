import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { PersonaApi } from '../../../core/services/persona';
import { Menu, Rol } from '../../../core/services/menu';
import { Mensaje } from '../../../core/services/mensaje';
import { ModalConfirmar } from '../modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-modal-acceso',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './modal-acceso.html',
  styleUrl: './modal-acceso.css'
})
export class ModalAcceso implements OnInit {

  @Input() codper!: number;
  @Input() nombrePersona = '';
  @Input() loginExistente: string | null = null;

  @Output() guardado = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  private personaApi = inject(PersonaApi);
  private menuApi = inject(Menu);
  private mensaje = inject(Mensaje);

  login = '';
  password = '';
  repetirPassword = '';

  roles = signal<Rol[]>([]);
  rolesSeleccionados = signal<Set<number>>(new Set());

  error = signal<string | null>(null);
  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  get esModificar(): boolean {
    return this.loginExistente !== null;
  }

  get titulo(): string {
    return this.esModificar ? 'Modificar Datos de Acceso..' : 'Asignar Datos de Acceso..';
  }

  ngOnInit(): void {
    this.menuApi.listarRoles().subscribe(todos => this.roles.set(todos));

    if (this.loginExistente) {
      this.login = this.loginExistente;
      this.menuApi.obtenerRolesDeUsuario(this.loginExistente).subscribe(actuales => {
        this.rolesSeleccionados.set(new Set(actuales.map(rol => rol.codr)));
      });
    }
  }

  rolMarcado(codr: number): boolean {
    return this.rolesSeleccionados().has(codr);
  }

  toggleRol(codr: number): void {
    this.rolesSeleccionados.update(actuales => {
      const nuevos = new Set(actuales);
      if (nuevos.has(codr)) {
        nuevos.delete(codr);
      } else {
        nuevos.add(codr);
      }
      return nuevos;
    });
  }

  onGuardarClick(): void {
    this.error.set(null);

    if (!this.esModificar && !this.login.trim()) {
      this.error.set('El nombre de usuario es obligatorio.');
      return;
    }

    const cambiaPassword = this.password.length > 0 || this.repetirPassword.length > 0;
    if (!this.esModificar || cambiaPassword) {
      if (!this.password || this.password.length < 4) {
        this.error.set('La contraseña debe tener al menos 4 caracteres.');
        return;
      }
      if (this.password !== this.repetirPassword) {
        this.error.set('Las contraseñas no coinciden.');
        return;
      }
    }

    if (this.rolesSeleccionados().size === 0) {
      this.error.set('Selecciona al menos un rol: define los menús que verá el usuario.');
      return;
    }

    this.mostrarConfirmacion.set(true);
  }

  confirmarGuardado(): void {
    this.mostrarConfirmacion.set(false);
    this.guardando.set(true);

    const roles = Array.from(this.rolesSeleccionados());
    let peticion: Observable<unknown>;

    if (this.esModificar) {
      const pasos: Observable<unknown>[] = [this.personaApi.asignarRoles(this.codper, roles)];
      if (this.password) {
        pasos.push(this.personaApi.modificarPassword(this.codper, this.password));
      }
      peticion = forkJoin(pasos);
    } else {
      peticion = this.personaApi.asignarAcceso(this.codper, this.login.trim(), this.password, roles);
    }

    peticion.subscribe({
      next: () => {
        this.guardando.set(false);
        this.mensaje.exito(
          this.esModificar ? 'Datos de acceso actualizados correctamente.' : 'Acceso asignado correctamente.'
        );
        this.guardado.emit();
      },
      error: (err) => {
        this.guardando.set(false);
        const texto = err?.error?.mensaje ?? 'No se pudo guardar el acceso. Intenta de nuevo.';
        this.mensaje.error(texto);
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