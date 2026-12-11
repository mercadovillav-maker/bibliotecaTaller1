import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Catalogos } from '../../core/services/catalogos';
import { Menu } from '../../core/services/menu';
import { Rol } from '../../core/services/rol';
import { Persona, PersonaApi } from '../../core/services/persona';
import { Mensaje } from '../../core/services/mensaje';
import { Ui } from '../../core/services/ui';
import { iguales } from '../../core/utils/conjuntos';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-usuario-roles',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './usuario-roles.html',
  styleUrl: './usuario-roles.css'
})
export class UsuarioRoles implements OnInit {

  private catalogos = inject(Catalogos);
  private menuApi = inject(Menu);
  private personaApi = inject(PersonaApi);
  private mensaje = inject(Mensaje);
  private ui = inject(Ui);

  usuarios = signal<Persona[]>([]);
  roles = signal<Rol[]>([]);

  codper: number | null = null;
  private original = new Set<number>();
  elegidos = signal<Set<number>>(new Set());

  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  ngOnInit(): void {
    this.catalogos.usuarios().subscribe(l => this.usuarios.set(l));
    this.catalogos.roles().subscribe(l => this.roles.set(l));
  }

  nombreUsuario(p: Persona): string {
    const nombre = [p.ap, p.am, p.nombre].filter(x => !!x).join(' ');
    return `${nombre} (${p.login})`;
  }

  private get personaElegida(): Persona | undefined {
    return this.usuarios().find(u => u.codper === this.codper);
  }

  onUsuarioCambiado(): void {
    this.original = new Set();
    this.elegidos.set(new Set());
    const persona = this.personaElegida;
    if (!persona?.login) return;

    this.menuApi.obtenerRolesDeUsuario(persona.login).subscribe(lista => {
      this.original = new Set(lista.map(r => r.codr));
      this.elegidos.set(new Set(this.original));
    });
  }

  marcado(codr: number): boolean {
    return this.elegidos().has(codr);
  }

  alternar(codr: number): void {
    this.elegidos.update(actual => {
      const nuevo = new Set(actual);
      if (nuevo.has(codr)) nuevo.delete(codr); else nuevo.add(codr);
      return nuevo;
    });
  }

  get hayCambios(): boolean {
    return !iguales(this.original, this.elegidos());
  }

  descartar(): void {
    this.elegidos.set(new Set(this.original));
  }

  pedirGuardar(): void {
    this.mostrarConfirmacion.set(true);
  }

  cancelarGuardar(): void {
    this.mostrarConfirmacion.set(false);
  }

  confirmarGuardar(): void {
    this.mostrarConfirmacion.set(false);
    if (this.codper === null) return;

    const elegidos = this.elegidos();
    this.guardando.set(true);
    this.personaApi.asignarRoles(this.codper, Array.from(elegidos)).subscribe({
      next: () => {
        this.guardando.set(false);
        this.original = new Set(elegidos);
        this.mensaje.exito('Roles del usuario actualizados correctamente.');
        this.ui.pedirRecargaMenus();
      },
      error: () => {
        this.guardando.set(false);
        this.mensaje.error('No se pudo guardar los cambios. Intenta de nuevo.');
        this.onUsuarioCambiado();
      }
    });
  }
} 