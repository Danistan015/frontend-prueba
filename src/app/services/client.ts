/**
 * Interfaz: Client
 * -----------------
 * Descripción:
 *   Define la estructura de datos que representa a un cliente dentro del sistema.
 *   Esta interfaz se utiliza para garantizar el tipado estricto en las operaciones
 *   de registro, consulta y comunicación con el backend.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de tipos explícitos para cada propiedad.
 *   - Marcado opcional (`?`) en el identificador, ya que puede ser generado por el servidor.
 *   - Nombres de propiedades claros y consistentes con la API REST.
 */

export interface Client {
  /**
   * Identificador único del cliente (asignado por el backend).
   * Es opcional porque no se requiere al momento de crear un nuevo registro.
   */
  id?: number;

  /**
   * Nombre completo del cliente.
   */
  name: string;

  /**
   * Correo electrónico del cliente.
   */
  email: string;
}
