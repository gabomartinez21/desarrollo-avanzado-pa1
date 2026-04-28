import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home">
      <div class="hero">
        <h1>Bienvenido al Sistema de Gestión de Cursos</h1>
        <p>Administra el catálogo de cursos de extensión académica</p>
        <div class="actions">
          <a routerLink="/courses" class="btn btn-primary">Ver Cursos</a>
          <a routerLink="/courses/new" class="btn btn-secondary">Crear Nuevo Curso</a>
        </div>
      </div>
      <div class="features">
        <div class="feature-card">
          <h3>📋 Listado de Cursos</h3>
          <p>Visualiza todos los cursos disponibles con su información detallada</p>
        </div>
        <div class="feature-card">
          <h3>➕ Registrar Cursos</h3>
          <p>Crea nuevos cursos completando el formulario de registro</p>
        </div>
        <div class="feature-card">
          <h3>✏️ Editar Información</h3>
          <p>Modifica los datos de cursos existentes</p>
        </div>
        <div class="feature-card">
          <h3>🔍 Ver Detalle</h3>
          <p>Consulta información completa de cada curso</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .hero { text-align: center; padding: 3rem 1rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px; margin-bottom: 2rem; }
    .hero h1 { font-size: 2rem; margin-bottom: 0.5rem; }
    .hero p { font-size: 1.2rem; opacity: 0.9; }
    .actions { display: flex; gap: 1rem; justify-content: center; margin-top: 1.5rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: 4px; text-decoration: none; font-weight: 500; transition: transform 0.2s; }
    .btn-primary { background: white; color: #667eea; }
    .btn-secondary { background: rgba(255,255,255,0.2); color: white; border: 2px solid white; }
    .btn:hover { transform: translateY(-2px); }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
    .feature-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .feature-card h3 { margin-top: 0; color: #2c3e50; }
    .feature-card p { color: #666; margin-bottom: 0; }
  `]
})
export class HomeComponent {}