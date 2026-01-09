import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LigasService, Liga } from '../ligas.service';

@Component({
  selector: 'app-ligas-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Ligas</h2>

    <button (click)="nuevaLiga()">Nueva Liga</button>

    <ul>
      <li *ngFor="let liga of ligas" (click)="verDetalle(liga.id)">
        {{ liga.nombre }} - {{ liga.pais }}
      </li>
    </ul>
  `
})
export class LigasListComponent implements OnInit {

  ligas: Liga[] = [];

  constructor(
    private ligasService: LigasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.ligasService.getAll().subscribe(data => {
      this.ligas = data;
    });
  }

  verDetalle(id: number) {
    this.router.navigate(['/ligas', id]);
  }

  nuevaLiga() {
    this.router.navigate(['/ligas/nueva']);
  }
}

