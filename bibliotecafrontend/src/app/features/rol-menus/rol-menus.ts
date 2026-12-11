import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { Catalogos } from '../../core/services/catalogos';
import { MenuAdminApi, MenuItem } from '../../core/services/menu-admin';
import { Menu, Rol } from '../../core/services/menu';
import { Mensaje } from '../../core/services/mensaje';
import { Ui } from '../../core/services/ui';
import { diferencia, iguales } from '../../core/utils/conjuntos';
import { ModalConfirmar } from '../../shared/components/modal-confirmar/modal-confirmar';

@Component({
  selector: 'app-rol-menus',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalConfirmar],
  templateUrl: './rol-menus.html',
  styleUrl: './rol-menus.css'
})
export class RolMenus implements OnInit {

  private catalogos = inject(Catalogos);
  private api = inject(MenuAdminApi);
  private menuApi = inject(Menu);
  private mensaje = inject(Mensaje);
  private ui = inject(Ui);

  roles = signal<Rol[]>([]);
  menus = signal<MenuItem[]>([]);

  codr: number | null = null;
  private original = new Set<number>();
  elegidos = signal<Set<number>>(new Set());

  guardando = signal(false);
  mostrarConfirmacion = signal(false);

  ngOnInit(): void {
    this.catalogos.roles().subscribe(l => this.roles.set(l));
    this.catalogos.menus().subscribe(l => this.menus.set(l));
  }

  onRolCambiado(): void {
    this.original = new Set();
    this.elegidos.set(new Set());
    if (this.codr === null) return;

    this.menuApi.obtenerMenusDeRol(this.codr).subscribe(lista => {
      this.original = new Set(lista.map(m => m.codm));
      this.elegidos.set(new Set(this.original));
    });
  }

  marcado(codm: number): boolean {
    return this.elegidos().has(codm);
  }

  alternar(codm: number): void {
    this.elegidos.update(actual => {
      const nuevo = new Set(actual);
      if (nuevo.has(codm)) nuevo.delete(codm); else nuevo.add(codm);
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
    if (this.codr === null) return;

    const codr = this.codr;
    const elegidos = this.elegidos();
    const peticiones: Observable<unknown>[] = [
      ...diferencia(elegidos, this.original).map(codm => this.api.asignarMenuARol(codr, codm)),
      ...diferencia(this.original, elegidos).map(codm => this.api.quitarMenuDeRol(codr, codm))
    ];
    if (peticiones.length === 0) return;

    this.guardando.set(true);
    forkJoin(peticiones).subscribe({
      next: () => {
        this.guardando.set(false);
        this.original = new Set(elegidos);
        this.mensaje.exito('Menús del rol actualizados correctamente.');
        this.ui.pedirRecargaMenus();
      },
      error: () => {
        this.guardando.set(false);
        this.mensaje.error('No se pudo guardar los cambios. Intenta de nuevo.');
        this.onRolCambiado();
      }
    });
  }
} 