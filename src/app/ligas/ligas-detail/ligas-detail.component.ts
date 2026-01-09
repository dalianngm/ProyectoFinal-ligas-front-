import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LigasService, Liga } from '../ligas.service';

@Component({
  selector: 'app-ligas-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="liga">
      <h2>{{ liga.nombre }}</h2>
      <p>País: {{ liga.pais }}</p>

      <button (click)="volver()">Volver</button>
    </div>
  `
})
export class LigasDetailComponent implements OnInit {

  liga?: Liga;

  constructor(
    private route: ActivatedRoute,
    private ligasService: LigasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ligasService.getById(id).subscribe(data => {
      this.liga = data;
    });
  }

  volver() {
    this.router.navigate(['/ligas']);
  }
}

