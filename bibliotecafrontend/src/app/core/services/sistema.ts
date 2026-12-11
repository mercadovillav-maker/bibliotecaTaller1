import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface FechaResponse {
  fecha: string;
}

@Injectable({ providedIn: 'root' })
export class Sistema {
  private apiUrl = 'http://localhost:8081/sistema';

  constructor(private http: HttpClient) {}

  obtenerFecha(): Observable<FechaResponse> {
    return this.http.get<FechaResponse>(`${this.apiUrl}/fecha`);
  }
}