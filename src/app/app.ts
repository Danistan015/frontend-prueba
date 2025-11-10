/**
 * Componente raíz: App
 * ---------------------
 * Descripción:
 *   Este componente actúa como el punto de entrada principal de la aplicación Angular.
 *   Su función es renderizar la estructura base del proyecto y gestionar la carga
 *   dinámica de los módulos a través del enrutador (`RouterOutlet`).
 *
 * Buenas prácticas aplicadas:
 *   - Uso del decorador `standalone` para simplificar la arquitectura y evitar módulos adicionales.
 *   - Inclusión de `CommonModule` y `RouterOutlet` para soporte de directivas comunes y navegación.
 *   - Separación de la lógica, la plantilla (`app.html`) y los estilos (`app.css`).
 */

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
