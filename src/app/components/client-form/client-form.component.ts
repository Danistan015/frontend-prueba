/**
 * Componente: ClientFormComponent
 * --------------------------------
 * Descripción:
 *   Este componente maneja el formulario de registro de clientes.
 *   Envía la información al backend utilizando el servicio ClientService.
 *   Incluye retroalimentación visual mediante el atributo `mensaje`.
 */

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../services/client.service';
import { Client } from '../../services/client';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css']
})
export class ClientFormComponent {
  /**
   * Modelo de datos del cliente capturado desde el formulario.
   */
  client: Client = { name: '', email: '' };

  /**
   * Mensaje de retroalimentación mostrado al usuario.
   */
  mensaje = '';

  /**
   * Inyección del servicio ClientService para la comunicación con el backend.
   * @param clientService Servicio responsable de registrar clientes.
   */
  constructor(private clientService: ClientService) {}

  /**
   * Envía los datos del cliente al servidor a través del servicio.
   * Muestra mensajes de éxito o error según la respuesta.
   */
  onSubmit() {
    this.clientService.registerClient(this.client).subscribe({
      next: () => {
        this.mensaje = 'Cliente registrado con éxito 🎉';
        this.client = { name: '', email: '' };
      },
      error: (err) => {
        this.mensaje = 'Error al registrar el cliente';
        console.error(err);
      }
    });
  }
}
