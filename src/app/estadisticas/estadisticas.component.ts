import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstadisticasService } from './estadisticas.service';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.css']
})
export class EstadisticasComponent implements OnInit, AfterViewInit {

  ligas: any[] = [];
  ligaSeleccionadaId: number | null = null;
  equiposPorLiga: any[] = [];
  equiposMasGanadores: any[] = [];

  constructor(private estadisticasService: EstadisticasService) {}

  ngOnInit(): void {
    this.estadisticasService.getLigas().subscribe(data => {
      this.ligas = data;
    });

    this.estadisticasService.getEquiposMasGanadores().subscribe(data => {
      this.equiposMasGanadores = data;
      this.crearGrafica();
    });
  }

  ngAfterViewInit(): void {}

  cargarEquiposPorLiga(): void {
    if (!this.ligaSeleccionadaId) {
      this.equiposPorLiga = [];
      return;
    }

    this.estadisticasService
      .getEquiposPorLiga(this.ligaSeleccionadaId)
      .subscribe((data: any[]) => {
        this.equiposPorLiga = data;
        this.crearGraficaLiga();
      });
  }


  crearGrafica(): void {
    Chart.getChart('rankingChart')?.destroy();

    const labels = this.equiposMasGanadores.map(e => e.nombre);
    const data = this.equiposMasGanadores.map(e => e.victorias);

    new Chart('rankingChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Victorias',
            data
          }
        ]
      }
    });
  }

  crearGraficaLiga(): void {
    Chart.getChart('ligaChart')?.destroy();

    const labels = this.equiposPorLiga.map(e => e.nombre);
    const data = this.equiposPorLiga.map(e => e.victorias);

    new Chart('ligaChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Victorias por equipo',
            data
          }
        ]
      }
    });
  }


}



