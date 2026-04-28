import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../../core/services/course.service';
import { Course } from '../../../shared/models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="header-row">
        <h2>Listado de Cursos</h2>
        <a routerLink="/courses/new" class="btn btn-primary">Nuevo Curso</a>
      </div>

      @if (courses.length === 0) {
        <div class="empty-state">
          <p>No hay cursos registrados</p>
        </div>
      } @else {
        <div class="table-responsive">
          <table class="course-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Docente</th>
                <th>Modalidad</th>
                <th>Duración</th>
                <th>Vacantes</th>
                <th>Costo</th>
                <th>Fecha Inicio</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (course of courses; track course.id) {
                <tr>
                  <td><strong>{{ course.nombre }}</strong></td>
                  <td>{{ course.categoria }}</td>
                  <td>{{ course.docente }}</td>
                  <td>
                    <span class="badge badge-{{ course.modalidad }}">{{ course.modalidad }}</span>
                  </td>
                  <td>{{ course.duracionHoras }} hrs</td>
                  <td>{{ course.vacantes }}</td>
                  <td>S/ {{ course.costo }}</td>
                  <td>{{ course.fechaInicio | date:'dd/MM/yyyy' }}</td>
                  <td>
                    <span class="badge" [class.badge-active]="course.activo" [class.badge-inactive]="!course.activo">
                      {{ course.activo ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td class="actions">
                    <a [routerLink]="['/courses', course.id]" class="btn btn-sm btn-view">Ver</a>
                    <a [routerLink]="['/courses/edit', course.id]" class="btn btn-sm btn-edit">Editar</a>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styles: [`
    .container { padding: 2rem; max-width: 1400px; margin: 0 auto; }
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    h2 { margin: 0; color: #2c3e50; }
    .btn { padding: 0.5rem 1rem; border-radius: 4px; text-decoration: none; font-size: 0.9rem; }
    .btn-primary { background: #3498db; color: white; }
    .btn-sm { padding: 0.25rem 0.5rem; font-size: 0.85rem; }
    .btn-view { background: #9b59b6; color: white; margin-right: 0.5rem; }
    .btn-edit { background: #f39c12; color: white; }
    .table-responsive { overflow-x: auto; }
    .course-table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .course-table th, .course-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #ecf0f1; }
    .course-table th { background: #2c3e50; color: white; font-weight: 600; }
    .course-table tr:hover { background: #f8f9fa; }
    .badge { padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.8rem; font-weight: 500; }
    .badge-presencial { background: #e8f5e9; color: #2e7d32; }
    .badge-virtual { background: #e3f2fd; color: #1565c0; }
    .badge-hibrido { background: #fff3e0; color: #e65100; }
    .badge-active { background: #e8f5e9; color: #2e7d32; }
    .badge-inactive { background: #ffebee; color: #c62828; }
    .actions { white-space: nowrap; }
    .empty-state { text-align: center; padding: 3rem; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
  `]
})
export class CourseListComponent {
  private courseService = inject(CourseService);
  courses: Course[] = [];

  ngOnInit() {
    this.courses = this.courseService.getCourses();
  }
}