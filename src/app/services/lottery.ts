/**
 * Interfaz: Lottery
 * ------------------
 * Descripción:
 *   Define la estructura de datos que representa un sorteo dentro del sistema.
 *   Se utiliza en los componentes y servicios para garantizar tipado estricto
 *   en las operaciones relacionadas con sorteos.
 *
 * Buenas prácticas aplicadas:
 *   - Tipado explícito de todas las propiedades.
 *   - Uso del modificador opcional (`?`) en el identificador, ya que lo asigna el backend.
 *   - Comentario aclaratorio del formato de fecha esperado.
 */

export interface Lottery {
  /**
   * Identificador único del sorteo (asignado por el backend).
   * Es opcional porque no se requiere al momento de crear un nuevo sorteo.
   */
  id?: number;

  /**
   * Nombre del sorteo.
   */
  name: string;

  /**
   * Fecha y hora del sorteo, representada en formato ISO.
   * Ejemplo: "2025-11-10T00:00:00"
   */
  drawDate: string;
}
