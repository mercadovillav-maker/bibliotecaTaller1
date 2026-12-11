import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface LoginRequest {
  login: string;
  password: string;
}

interface RegisterRequest {
  login: string;
  password: string;
}

interface AuthResponse {
  fecha: string;
  cedula: string;
  user: string;
  token: string;
  username: string;
  codper: number;
  foto: string | null;
  message: string;
  status: boolean;
}

@Injectable({ providedIn: 'root' })
export class Auth {

  private apiUrl = 'http://localhost:8081/auth';

  token = signal<string | null>(localStorage.getItem('token'));
  nombreUsuario = signal<string | null>(localStorage.getItem('nombreUsuario'));
  codper = signal<number | null>(
    localStorage.getItem('codper') ? Number(localStorage.getItem('codper')) : null
  );
  foto = signal<string | null>(localStorage.getItem('foto'));

  constructor(private http: HttpClient) { }

  login(credenciales: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credenciales).pipe(
      tap(response => {
        const { fecha, cedula, user, token, username } = response;
        console.log(JSON.stringify({ fecha, cedula, user, token, username }, null, 2));

        this.token.set(response.token);
        this.nombreUsuario.set(response.username);
        this.codper.set(response.codper);
        this.foto.set(response.foto);

        localStorage.setItem('token', response.token);
        localStorage.setItem('nombreUsuario', response.username);
        localStorage.setItem('codper', String(response.codper));
        if (response.foto) {
          localStorage.setItem('foto', response.foto);
        } else {
          localStorage.removeItem('foto');
        }
      })
    );
  }

  actualizarFoto(nuevoNombre: string): void {
    this.foto.set(nuevoNombre);
    localStorage.setItem('foto', nuevoNombre);
  }

  logout(): void {
    this.token.set(null);
    this.nombreUsuario.set(null);
    this.codper.set(null);
    this.foto.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('nombreUsuario');
    localStorage.removeItem('codper');
    localStorage.removeItem('foto');
  }

  estaConectado(): boolean {
    return this.token() !== null;
  }
}