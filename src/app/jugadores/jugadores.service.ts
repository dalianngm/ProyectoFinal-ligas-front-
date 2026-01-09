import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Jugador {
  id: number;
  nombre: string;
  posicion: string;
  equipoId: number;
  equipoNombre?: string;
}

@Injectable({
  providedIn: 'root'
})
export class JugadoresService {

  private apiUrl = 'http://localhost:8080/api/jugadores';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Jugador[]> {
    return this.http.get<Jugador[]>(this.apiUrl);
  }

  getById(id: number): Observable<Jugador> {
    return this.http.get<Jugador>(`${this.apiUrl}/${id}`);
  }

  create(jugador: Partial<Jugador>): Observable<Jugador> {
    return this.http.post<Jugador>(this.apiUrl, jugador);
  }
}

