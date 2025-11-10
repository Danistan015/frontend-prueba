/**
 * Componente: NavbarComponent
 * ----------------------------
 * Descripción:
 *   Componente de navegación principal de la aplicación.
 *   Define la barra superior (navbar) que permite moverse entre
 *   las distintas rutas declaradas en el RouterModule.
 *
 * Buenas prácticas aplicadas:
 *   - Uso del decorador `standalone` para evitar módulos innecesarios.
 *   - Importación explícita de `RouterModule` y `CommonModule`.
 *   - Separación de la plantilla y los estilos en archivos externos.
 */

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {}
