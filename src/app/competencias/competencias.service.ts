import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Competencia {
  id?: number;
  nombre: string;
  fecha: string;
}

export interface Partido {
  id?: number;
  local: string;
  visitante: string;
  golesLocal?: number;
  golesVisitante?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CompetenciasService {

  private apiUrl = 'http://localhost:8080/api/competencias';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Competencia[]> {
    return this.http.get<Competencia[]>(this.apiUrl);
  }

  create(data: Competencia): Observable<Competencia> {
    return this.http.post<Competencia>(this.apiUrl, data);
  }

  update(id: number, data: Competencia): Observable<Competencia> {
    return this.http.put<Competencia>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getFixture(id: number): Observable<Partido[]> {
    return this.http.get<Partido[]>(`${this.apiUrl}/${id}/fixture`);
  }
}



