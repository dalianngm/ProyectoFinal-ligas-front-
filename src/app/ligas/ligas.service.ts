import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Liga {
  id: number;
  nombre: string;
  pais: string;
}

@Injectable({
  providedIn: 'root'
})
export class LigasService {

  private apiUrl = 'http://localhost:8080/api/ligas';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Liga[]> {
    return this.http.get<Liga[]>(this.apiUrl);
  }

  getById(id: number): Observable<Liga> {
    return this.http.get<Liga>(`${this.apiUrl}/${id}`);
  }

  create(liga: Partial<Liga>): Observable<Liga> {
    return this.http.post<Liga>(this.apiUrl, liga);
  }
}

