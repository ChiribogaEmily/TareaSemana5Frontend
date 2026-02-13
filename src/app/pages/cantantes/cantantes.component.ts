import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CantanteService } from '../../services/cantante.service';
import { Cantante } from '../../interfaces/cantante.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cantantes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cantantes.component.html',
  styleUrls: ['./cantantes.component.css']
})
export class CantantesComponent implements OnInit {
  cantantes = signal<Cantante[]>([]);
  loading = signal(true);

  constructor(private cantanteService: CantanteService) {}

  ngOnInit(): void {
    this.loadCantantes();
  }

  loadCantantes(): void {
    this.loading.set(true);
    this.cantanteService.getCantantes().subscribe({
      next: (data) => {
        this.cantantes.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error cargando cantantes:', error);
        this.loading.set(false);
      }
    });
  }

  deleteCantante(id: number): void {
    if (confirm('¿Estás segura de eliminar este cantante?')) {
      this.cantanteService.deleteCantante(id).subscribe({
        next: () => this.loadCantantes(),
        error: (error) => console.error('Error eliminando cantante:', error)
      });
    }
  }
}