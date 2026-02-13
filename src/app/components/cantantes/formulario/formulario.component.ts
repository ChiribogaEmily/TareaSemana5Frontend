import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CantanteService } from '../../../services/cantante.service';
import { Cantante } from '../../../interfaces/cantante.interface';

@Component({
  selector: 'app-cantante-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class CantanteFormComponent implements OnInit {
  cantante = signal<Cantante>({
    id: 0,
    nombre: '',
    genero: '',
    edad: 0,
    nacionalidad: ''
  });
  
  isEditMode = signal(false);
  loading = signal(false);
  errorMessage = signal('');

  constructor(
    private cantanteService: CantanteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode.set(true);
      this.loadCantante(id);
    }
  }

  loadCantante(id: number): void {
    this.loading.set(true);
    this.cantanteService.getCantante(id).subscribe({
      next: (data) => {
        this.cantante.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error cargando cantante:', error);
        this.errorMessage.set('Error al cargar el cantante');
        this.loading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    if (this.isEditMode()) {
      this.cantanteService.updateCantante(this.cantante().id, this.cantante()).subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error actualizando cantante:', error);
          this.errorMessage.set('Error al actualizar el cantante');
          this.loading.set(false);
        }
      });
    } else {
      this.cantanteService.createCantante(this.cantante()).subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error creando cantante:', error);
          this.errorMessage.set('Error al crear el cantante');
          this.loading.set(false);
        }
      });
    }
  }

  validateForm(): boolean {
    const c = this.cantante();
    if (!c.nombre.trim()) {
      this.errorMessage.set('El nombre es requerido');
      return false;
    }
    if (!c.genero.trim()) {
      this.errorMessage.set('El género es requerido');
      return false;
    }
    if (!c.nacionalidad.trim()) {
      this.errorMessage.set('La nacionalidad es requerida');
      return false;
    }
    if (c.edad < 1 || c.edad > 120) {
      this.errorMessage.set('La edad debe estar entre 1 y 120 años');
      return false;
    }
    return true;
  }

  updateField(field: keyof Cantante, value: any): void {
    this.cantante.update(current => ({
      ...current,
      [field]: value
    }));
  }

  cancel(): void {
    this.router.navigate(['/cantantes']);
  }
}