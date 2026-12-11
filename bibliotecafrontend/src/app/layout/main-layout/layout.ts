import { Component, signal, effect, untracked, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Login } from '../../features/auth/login/login';
import { Auth } from '../../core/services/auth';
import { Sistema } from '../../core/services/sistema';
import { Ui } from '../../core/services/ui';
import { Menu, Rol, MenuConProcesos } from '../../core/services/menu';
import { ModalMensaje } from '../../shared/components/modal-mensaje/modal-mensaje';
import { ModalFoto } from '../../shared/components/modal-foto/modal-foto';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Login, ModalMensaje, ModalFoto],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

  menuUsuarioAbierto = signal(false);
  loginAbierto = signal(false);
  fotoModalAbierto = signal(false);
  fechaLiteral = signal<string>('');
 

  roles = signal<Rol[]>([]);
  rolSeleccionado = signal<Rol | null>(null);
  menus = signal<MenuConProcesos[]>([]);
  grupoAbiertoId = signal<number | null>(null);

  private esMovil = window.innerWidth <= 768;
  menuAbierto = signal(!this.esMovil);

  constructor(
    public authService: Auth,
    private sistemaService: Sistema,
    private menuService: Menu,
    private ui: Ui,
    private router: Router,
    private http: HttpClient
  ) {
    effect(() => {
      if (this.ui.recargaMenus() > 0) {
        untracked(() => {
          const rol = this.rolSeleccionado();
          if (rol) this.seleccionarRol(rol);
        });
      }
    });

    this.sistemaService.obtenerFecha().subscribe(response => {
      const [anio, mes, dia] = response.fecha.split('-').map(Number);
      const fecha = new Date(anio, mes - 1, dia);
      this.fechaLiteral.set(this.formatearFechaLiteral(fecha));
    });

    if (this.conectado()) {
      this.cargarRolesYMenus();

    }
  }

  @HostListener('window:resize')
  onResize(): void {
    const esMovilAhora = window.innerWidth <= 768;
    if (esMovilAhora !== this.esMovil) {
      this.esMovil = esMovilAhora;
      this.menuAbierto.set(!esMovilAhora);
    }
  }

  toggleMenu(): void {
    this.menuAbierto.update(valor => !valor);
  }

  toggleGrupo(codm: number): void {
    this.grupoAbiertoId.update(actual => (actual === codm ? null : codm));
  }

  grupoAbierto(codm: number): boolean {
    return this.grupoAbiertoId() === codm;
  }

  inicial(nombre: string): string {
    return nombre.trim().charAt(0).toUpperCase();
  }

  toggleMenuUsuario(): void {
    this.menuUsuarioAbierto.update(valor => !valor);
  }

  conectado(): boolean {
    return this.authService.estaConectado();
  }

  nombreUsuario(): string {
    return this.authService.nombreUsuario() ?? 'Invitado';
  }

  toggleConexion(): void {
    if (this.conectado()) {
      this.authService.logout();
      this.menuUsuarioAbierto.set(false);
      this.roles.set([]);
      this.rolSeleccionado.set(null);
      this.menus.set([]);
      this.ui.menus.set([]);
      this.grupoAbiertoId.set(null);
      this.router.navigateByUrl('/');
    } else {
      this.loginAbierto.set(true);
    }
  }

  onLoginExitoso(): void {
    this.loginAbierto.set(false);
    this.menuUsuarioAbierto.set(false);
    this.cargarRolesYMenus();

  }

  cerrarModalLogin(): void {
    this.loginAbierto.set(false);
  }

  abrirModalFoto(): void {
    if (!this.conectado()) return;
    this.fotoModalAbierto.set(true);
  }

  cerrarModalFoto(): void {
    this.fotoModalAbierto.set(false);
  }

  onFotoActualizada(nuevoNombre: string): void {
    this.authService.actualizarFoto(nuevoNombre);
    this.fotoModalAbierto.set(false);
  }

  seleccionarRol(rol: Rol): void {
    this.rolSeleccionado.set(rol);
    this.menuService.obtenerMenusDeRol(rol.codr).subscribe(menus => {
      this.menus.set(menus);
      this.ui.menus.set(menus);
      const url = this.router.url;
      const actual = menus.find(m => m.procesos.some(p => url.startsWith(p.enlace)));
      this.grupoAbiertoId.set(actual ? actual.codm : null);
    });
  }


  private cargarRolesYMenus(): void {
    const login = this.authService.nombreUsuario();
    if (!login) return;

    this.menuService.obtenerRolesDeUsuario(login).subscribe(roles => {
      this.roles.set(roles);
      if (roles.length > 0) {
        this.seleccionarRol(roles[0]);
      }
    });
  }

  private formatearFechaLiteral(fecha: Date): string {
    const formato = new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const texto = formato.format(fecha);
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }
}