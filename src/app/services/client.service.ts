/**
 * Servicio: ClientService
 * ------------------------
 * Descripción:
 *   Servicio encargado de gestionar las operaciones relacionadas con clientes.
 *   Actúa como capa de comunicación entre los componentes y el backend,
 *   enviando peticiones HTTP al API REST correspondiente.
 *
 * Buenas prácticas aplicadas:
 *   - Inyección de dependencias (HttpClient) para manejar peticiones HTTP.
 *   - Tipado estricto con la interfaz `Client`.
 *   - Uso de observables (`Observable<Client>`) para operaciones asíncronas.
 *   - Definición centralizada de la URL base (`apiUrl`) para facilitar mantenimiento.
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Client } from './client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  /**
   * URL base de la API que gestiona los clientes.
   * Se puede externalizar en un archivo de configuración si es necesario.
   */
  private apiUrl = 'http://localhost:9090/api/clients';

  /**
   * Inyección del servicio HttpClient para realizar peticiones HTTP.
   * @param http Cliente HTTP proporcionado por Angular.
   */
  constructor(private http: HttpClient) {}

  /**
   * Envía una solicitud HTTP POST al backend para registrar un nuevo cliente.
   * @param client Objeto que contiene la información del cliente a registrar.
   * @returns Observable con el cliente registrado devuelto por el servidor.
   */
  registerClient(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }
}
