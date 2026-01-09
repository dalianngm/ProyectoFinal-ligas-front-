import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Entrenador {
  id: number;
  nombre: string;
  experiencia: number;
}

@Injectable({
  providedIn: 'root'
})
export class EntrenadoresService {

  private apiUrl = 'http://localhost:8080/api/entrenadores';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Entrenador[]> {
    return this.http.get<Entrenador[]>(this.apiUrl);
  }

  create(entrenador: Partial<Entrenador>): Observable<Entrenador> {
    return this.http.post<Entrenador>(this.apiUrl, entrenador);
  }
}

