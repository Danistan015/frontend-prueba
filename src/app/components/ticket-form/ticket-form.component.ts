/**
 * Componente: TicketFormComponent
 * --------------------------------
 * Descripción:
 *   Componente encargado de gestionar las operaciones relacionadas con tiquetes:
 *   - Creación de nuevos tiquetes asociados a un sorteo.
 *   - Venta de tiquetes a clientes.
 *   - Consulta de tiquetes por cliente.
 *
 * Buenas prácticas aplicadas:
 *   - Tipado estricto mediante la interfaz `Ticket`.
 *   - Validaciones previas antes de llamadas HTTP.
 *   - Manejo controlado de mensajes de retroalimentación para el usuario.
 *   - Separación de responsabilidades: el servicio `TicketService` gestiona la comunicación con el backend.
 *   - Control de errores robusto con `subscribe` y manejo de estados.
 */

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../services/ticket';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css'],
  host: { ngSkipHydration: 'true' }
})
export class TicketFormComponent {

  /**
   * Modelo del tiquete actual a crear.
   */
  ticket: Ticket = {
    number: '',
    price: 0,
    status: 'AVAILABLE',
    lotteryId: undefined
  };

  /**
   * Arreglo que almacena los tiquetes asociados a un cliente.
   */
  tickets: Ticket[] = [];

  /**
   * Mensaje de retroalimentación mostrado en la interfaz.
   */
  mensaje = '';

  /**
   * ID del cliente actual usado en operaciones de venta o consulta.
   */
  clientId = '';

  /**
   * Inyección del servicio `TicketService` para operaciones HTTP.
   * @param ticketService Servicio responsable de interactuar con el backend.
   */
  constructor(private ticketService: TicketService) {}

  /**
   * Crea un nuevo tiquete en el backend.
   * Valida que el ID del sorteo exista antes de enviar la solicitud.
   * En caso de éxito, limpia el formulario y muestra un mensaje.
   * En caso de error, informa el fallo en consola y en la interfaz.
   */
  onSubmit() {
    if (!this.ticket.lotteryId) {
      this.mensaje = ' Debes ingresar un ID de sorteo válido';
      return;
    }

    this.ticketService.createTicket(this.ticket, this.ticket.lotteryId).subscribe({
      next: () => {
        this.mensaje = ' Tiquete creado con éxito';
        this.ticket = { number: '', price: 0, status: 'AVAILABLE', lotteryId: undefined };
      },
      error: (err) => {
        console.error('Error al crear el tiquete:', err);
        this.mensaje = ' No se pudo crear el tiquete';
      }
    });
  }

  /**
   * Marca un tiquete como vendido a un cliente específico.
   * Realiza validación numérica sobre los IDs de tiquete y cliente antes de enviar la solicitud.
   * @param ticketId ID del tiquete a vender.
   * @param clientId ID del cliente comprador.
   */
  venderTicket(ticketId: string, clientId: string) {
    const idTicket = Number(ticketId);
    const idCliente = Number(clientId);

    if (isNaN(idTicket) || isNaN(idCliente)) {
      this.mensaje = ' IDs inválidos. Ingresa valores numéricos.';
      return;
    }

    this.ticketService.sellTicket(idTicket, idCliente).subscribe({
      next: () => this.mensaje = ` Tiquete #${idTicket} vendido al cliente #${idCliente}`,
      error: (err) => {
        console.error('Error al vender el tiquete:', err);
        this.mensaje = ' No se pudo vender el tiquete';
      }
    });
  }

  /**
   * Carga los tiquetes asociados a un cliente determinado.
   * Valida el ID de cliente antes de realizar la consulta.
   * @param clientId ID del cliente cuyos tiquetes se desean obtener.
   */
  cargarTicketsPorCliente(clientId: string) {
    const idCliente = Number(clientId);
    if (isNaN(idCliente)) {
      this.mensaje = ' Ingresa un ID de cliente válido';
      return;
    }

    this.ticketService.getTicketsByClient(idCliente).subscribe({
      next: (data) => this.tickets = data,
      error: (err) => {
        console.error('Error al cargar tiquetes:', err);
        this.mensaje = ' No se pudieron cargar los tiquetes';
      }
    });
  }
}
