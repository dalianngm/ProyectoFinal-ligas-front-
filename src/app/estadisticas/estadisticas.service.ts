import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EstadisticasService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getLigas() {
    return this.http.get<any[]>(`${this.apiUrl}/ligas`);
  }

  getEquiposPorLiga(ligaId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/ligas/${ligaId}/equipos`);
  }

  getEquiposMasGanadores() {
    return this.http.get<any[]>(`${this.apiUrl}/estadisticas/ganadores`);
  }
}



