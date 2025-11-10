/**
 * Interfaz: Ticket
 * -----------------
 * Descripción:
 *   Define la estructura de datos que representa un tiquete dentro del sistema.
 *   Esta interfaz se utiliza en los servicios y componentes para garantizar
 *   el tipado estricto y la coherencia con las operaciones del backend.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de tipos literales (`'AVAILABLE' | 'SOLD'`) para representar el estado.
 *   - Campos opcionales (`?`) para identificadores generados o relacionales.
 *   - Nombres descriptivos y consistentes con las rutas de la API REST.
 */

export interface Ticket {
  /**
   * Identificador único del tiquete (asignado por el backend).
   * Es opcional porque puede no existir al momento de la creación.
   */
  id?: number;

  /**
   * Número de tiquete (usualmente visible para el cliente).
   */
  number: string;

  /**
   * Precio asignado al tiquete.
   */
  price: number;

  /**
   * Estado actual del tiquete:
   * - 'AVAILABLE': disponible para la venta.
   * - 'SOLD': ya vendido a un cliente.
   */
  status: 'AVAILABLE' | 'SOLD';

  /**
   * Identificador del sorteo al que pertenece el tiquete.
   */
  lotteryId?: number;

  /**
   * Identificador del cliente que compró el tiquete.
   * Solo se define cuando el tiquete ha sido vendido.
   */
  clientId?: number;
}
