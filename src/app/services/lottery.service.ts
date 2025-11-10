/**
 * Servicio: LotteryService
 * -------------------------
 * Descripción:
 *   Gestiona las operaciones relacionadas con los sorteos (lotteries).
 *   Proporciona métodos para crear nuevos sorteos y obtener la lista
 *   de sorteos existentes desde el backend.
 *
 * Buenas prácticas aplicadas:
 *   - Uso del decorador `@Injectable` con `providedIn: 'root'` para inyección global.
 *   - Centralización de la URL base (`apiUrl`) para fácil mantenimiento.
 *   - Tipado estricto mediante la interfaz `Lottery`.
 *   - Uso de observables (`Observable<T>`) para manejo asíncrono de datos.
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lottery } from './lottery';

@Injectable({
  providedIn: 'root',
})
export class LotteryService {
  /**
   * URL base de la API que gestiona los sorteos.
   * Se recomienda parametrizarla en un archivo de entorno (`environment.ts`).
   */
  private apiUrl = 'http://localhost:9090/api/lotteries';

  /**
   * Inyección del cliente HTTP de Angular.
   * @param http Cliente HTTP utilizado para realizar las peticiones al backend.
   */
  constructor(private http: HttpClient) {}

  /**
   * Envía una solicitud POST al backend para crear un nuevo sorteo.
   * @param lottery Objeto con los datos del sorteo a registrar.
   * @returns Observable que emite el sorteo creado por el servidor.
   */
  createLottery(lottery: Lottery): Observable<Lottery> {
    return this.http.post<Lottery>(this.apiUrl, lottery);
  }

  /**
   * Obtiene la lista completa de sorteos registrados en el backend.
   * @returns Observable que emite un arreglo de objetos `Lottery`.
   */
  getLotteries(): Observable<Lottery[]> {
    return this.http.get<Lottery[]>(this.apiUrl);
  }
}
