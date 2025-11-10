/**
 * Componente: TicketFormComponent
 * --------------------------------
 * Descripción:
 *   Componente responsable de gestionar el formulario de creación de tiquetes.
 *   Envía los datos del tiquete al backend mediante el servicio `TicketService`.
 *   Incluye validaciones básicas de entrada (por ejemplo, ID de sorteo requerido)
 *   y mensajes de retroalimentación según el resultado de la operación.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de tipado estricto con la interfaz `Ticket`.
 *   - Inyección de dependencias para el servicio HTTP.
 *   - Manejo adecuado de observables con `subscribe` y control de errores.
 *   - Separación del HTML y los estilos en archivos externos.
 */

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../services/ticket';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css']
})
export class TicketFormComponent {
  /**
   * Modelo que representa el tiquete actual.
   */
  ticket: Ticket = {
    number: '',
    price: 0,
    status: 'AVAILABLE',
    lotteryId: undefined,
    clientId: undefined
  };

  /**
   * Mensaje mostrado al usuario para indicar el resultado de las operaciones.
   */
  mensaje = '';

  /**
   * Inyección del servicio TicketService.
   * @param ticketService Servicio encargado de la comunicación con el backend.
   */
  constructor(private ticketService: TicketService) {}

  /**
   * Envía la información del tiquete al servidor.
   * Si no se especifica el ID del sorteo, se muestra un mensaje de validación.
   * En caso de éxito, limpia el formulario y muestra un mensaje de confirmación.
   * En caso de error, muestra un mensaje adecuado y registra el error en consola.
   */
  onSubmit() {
    if (!this.ticket.lotteryId) {
      this.mensaje = 'Debes indicar un ID de sorteo.';
      return;
    }

    this.ticketService.createTicket(this.ticket, this.ticket.lotteryId).subscribe({
      next: () => {
        this.mensaje = 'Ticket creado con éxito';
        this.ticket = { number: '', price: 0, status: 'AVAILABLE' };
      },
      error: (err) => {
        console.error(err);
        this.mensaje = 'Error al crear el ticket';
      }
    });
  }
}
