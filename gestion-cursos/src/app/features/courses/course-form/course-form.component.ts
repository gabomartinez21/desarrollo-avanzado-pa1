import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../../core/services/course.service';
import { Course, Modalidad } from '../../../shared/models/course.model';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <h2>{{ isEdit ? 'Editar Curso' : 'Nuevo Curso' }}</h2>

      <form (ngSubmit)="onSubmit()" #courseForm="ngForm" class="course-form">
        <div class="form-grid">
          <div class="form-group">
            <label for="nombre">Nombre del Curso *</label>
            <input type="text" id="nombre" [(ngModel)]="course.nombre" name="nombre" required minlength="3" #nombre="ngModel">
            @if (nombre.invalid && nombre.touched) {
              <span class="error">El nombre debe tener al menos 3 caracteres</span>
            }
          </div>

          <div class="form-group">
            <label for="categoria">Categoría *</label>
            <input type="text" id="categoria" [(ngModel)]="course.categoria" name="categoria" required #categoria="ngModel">
            @if (categoria.invalid && categoria.touched) {
              <span class="error">La categoría es requerida</span>
            }
          </div>

          <div class="form-group">
            <label for="docente">Docente *</label>
            <input type="text" id="docente" [(ngModel)]="course.docente" name="docente" required #docente="ngModel">
            @if (docente.invalid && docente.touched) {
              <span class="error">El docente es requerido</span>
            }
          </div>

          <div class="form-group">
            <label for="modalidad">Modalidad *</label>
            <select id="modalidad" [(ngModel)]="course.modalidad" name="modalidad" required #modalidad="ngModel">
              <option value="">Seleccionar...</option>
              <option value="presencial">Presencial</option>
              <option value="virtual">Virtual</option>
              <option value="hibrido">Híbrido</option>
            </select>
            @if (modalidad.invalid && modalidad.touched) {
              <span class="error">La modalidad es requerida</span>
            }
          </div>

          <div class="form-group">
            <label for="duracionHoras">Duración (horas) *</label>
            <input type="number" id="duracionHoras" [(ngModel)]="course.duracionHoras" name="duracionHoras" required min="1" #duracion="ngModel">
            @if (duracion.invalid && duracion.touched) {
              <span class="error">La duración debe ser mayor a 0</span>
            }
          </div>

          <div class="form-group">
            <label for="vacantes">Vacantes *</label>
            <input type="number" id="vacantes" [(ngModel)]="course.vacantes" name="vacantes" required min="1" #vacantes="ngModel">
            @if (vacantes.invalid && vacantes.touched) {
              <span class="error">Las vacantes deben ser mayor a 0</span>
            }
          </div>

          <div class="form-group">
            <label for="costo">Costo (S/) *</label>
            <input type="number" id="costo" [(ngModel)]="course.costo" name="costo" required min="0" #costo="ngModel">
            @if (costo.invalid && costo.touched) {
              <span class="error">El costo debe ser positivo</span>
            }
          </div>

          <div class="form-group">
            <label for="fechaInicio">Fecha de Inicio *</label>
            <input type="date" id="fechaInicio" [(ngModel)]="course.fechaInicio" name="fechaInicio" required #fecha="ngModel">
            @if (fecha.invalid && fecha.touched) {
              <span class="error">La fecha es requerida</span>
            }
          </div>

          <div class="form-group">
            <label for="activo">Estado</label>
            <select id="activo" [(ngModel)]="course.activo" name="activo">
              <option [ngValue]="true">Activo</option>
              <option [ngValue]="false">Inactivo</option>
            </select>
          </div>

          <div class="form-group full-width">
            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" [(ngModel)]="course.descripcion" name="descripcion" rows="4"></textarea>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="courseForm.invalid">
            {{ isEdit ? 'Actualizar' : 'Crear' }} Curso
          </button>
          <a routerLink="/courses" class="btn btn-secondary">Cancelar</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .container { padding: 2rem; max-width: 900px; margin: 0 auto; }
    h2 { color: #2c3e50; margin-bottom: 1.5rem; }
    .course-form { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
    .form-group { display: flex; flex-direction: column; }
    .form-group.full-width { grid-column: span 2; }
    label { font-weight: 500; margin-bottom: 0.5rem; color: #2c3e50; }
    input, select, textarea { padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: #3498db; }
    .error { color: #e74c3c; font-size: 0.85rem; margin-top: 0.25rem; }
    .form-actions { display: flex; gap: 1rem; margin-top: 1.5rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: 4px; text-decoration: none; border: none; cursor: pointer; font-size: 1rem; }
    .btn-primary { background: #3498db; color: white; }
    .btn-primary:disabled { background: #bdc3c7; cursor: not-allowed; }
    .btn-secondary { background: #95a5a6; color: white; }
  `]
})
export class CourseFormComponent {
  private courseService = inject(CourseService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEdit = false;
  course: Course = this.emptyCourse();

  private emptyCourse(): Course {
    return {
      id: '',
      nombre: '',
      categoria: '',
      docente: '',
      modalidad: 'presencial' as Modalidad,
      duracionHoras: 0,
      vacantes: 0,
      costo: 0,
      fechaInicio: '',
      activo: true,
      descripcion: ''
    };
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      const existing = this.courseService.getCourseById(id);
      if (existing) {
        this.course = { ...existing };
      } else {
        this.router.navigate(['/courses']);
      }
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.courseService.updateCourse(this.course.id, this.course);
    } else {
      this.course.id = Date.now().toString();
      this.courseService.addCourse(this.course);
    }
    this.router.navigate(['/courses']);
  }
}