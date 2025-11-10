/**
 * Componente: ClientFormComponent
 * --------------------------------
 * Descripción:
 *   Formulario autónomo para registrar nuevos clientes en el sistema.
 *   Utiliza la capa de servicio `ClientService` para enviar los datos
 *   al backend mediante una solicitud HTTP POST.
 *
 * Buenas prácticas aplicadas:
 *   - Tipado estricto con interfaz `Client`
 *   - Manejo reactivo de la respuesta (subscribe con next/error)
 *   - Limpieza de formulario tras registro exitoso
 *   - Mensajes de retroalimentación para el usuario
 *   - Inyección de dependencias segura (DI)
 *   - Comentarios JSDoc en cada método
 */

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ClientService } from '../../services/client.service';
import { Client } from '../../services/client';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css'],
})
export class ClientFormComponent {
  /**
   * Objeto modelo que representa el cliente actual del formulario.
   */
  client: Client = {
    name: '',
    email: '',
  };

  /**
   * Mensaje de retroalimentación mostrado al usuario.
   * Puede indicar éxito o error durante el registro.
   */
  mensaje = '';

  /**
   * Constructor que inyecta el servicio de clientes.
   * @param clientService Servicio encargado de comunicarse con el backend.
   */
  constructor(private clientService: ClientService) {}

  /**
   * Envía los datos del cliente al backend.
   * Si la operación es exitosa, limpia el formulario y muestra mensaje de éxito.
   * Si ocurre un error, muestra un mensaje apropiado en consola y en pantalla.
   */
  onSubmit(): void {
    this.clientService.registerClient(this.client).subscribe({
      next: () => {
        this.mensaje = 'Cliente registrado con éxito.';
        this.client = { name: '', email: '' }; // Limpieza del formulario
      },
      error: (err) => {
        this.mensaje = 'Error al registrar el cliente. Intenta nuevamente.';
        console.error('[ClientFormComponent] Error en registro:', err);
      },
    });
  }
}
