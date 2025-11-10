/**
 * Servicio: TicketService
 * ------------------------
 * Descripción:
 *   Gestiona todas las operaciones relacionadas con los tiquetes del sistema.
 *   Permite crear tiquetes asociados a un sorteo, marcarlos como vendidos
 *   y consultar los tiquetes pertenecientes a un cliente específico.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de `@Injectable({ providedIn: 'root' })` para inyección global.
 *   - Tipado estricto mediante la interfaz `Ticket`.
 *   - Centralización de la URL base de la API (`apiUrl`).
 *   - Uso de observables (`Observable<T>`) para operaciones asíncronas.
 *   - Métodos semánticos y descriptivos alineados con las rutas REST.
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from './ticket';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  /**
   * URL base de la API que gestiona las operaciones de tiquetes.
   * Puede configurarse en `environment.ts` para entornos de desarrollo o producción.
   */
  private apiUrl = 'http://localhost:9090/api/tickets';

  /**
   * Inyección del cliente HTTP de Angular para comunicación con el backend.
   * @param http Cliente HTTP proporcionado por Angular.
   */
  constructor(private http: HttpClient) {}

  /**
   * Crea un nuevo tiquete asociado a un sorteo específico.
   * @param ticket Objeto con la información del tiquete.
   * @param lotteryId Identificador del sorteo al que pertenece el tiquete.
   * @returns Observable que emite el tiquete creado.
   */
  createTicket(ticket: Ticket, lotteryId: number): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.apiUrl}/lottery/${lotteryId}`, ticket);
  }

  /**
   * Marca un tiquete como vendido a un cliente determinado.
   * @param ticketId Identificador del tiquete que se va a vender.
   * @param clientId Identificador del cliente que compra el tiquete.
   * @returns Observable que emite el tiquete actualizado tras la venta.
   */
  sellTicket(ticketId: number, clientId: number): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/sell/${ticketId}?clientId=${clientId}`, {});
  }

  /**
   * Obtiene todos los tiquetes asociados a un cliente específico.
   * @param clientId Identificador del cliente del cual se desean obtener los tiquetes.
   * @returns Observable que emite una lista de tiquetes pertenecientes al cliente.
   */
  getTicketsByClient(clientId: number): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.apiUrl}/client/${clientId}`);
  }
}
