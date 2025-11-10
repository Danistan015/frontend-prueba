/**
 * Componente: LotteryFormComponent
 * --------------------------------
 * Descripción:
 *   Componente encargado de gestionar el formulario de creación de sorteos.
 *   Permite registrar nuevos sorteos y listar los existentes utilizando
 *   el servicio `LotteryService` para la comunicación con el backend.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de inyección de dependencias (DI) para el servicio.
 *   - Separación de responsabilidades: el servicio gestiona las peticiones HTTP.
 *   - Inicialización controlada en ngOnInit.
 *   - Tipado estricto mediante la interfaz `Lottery`.
 *   - Manejo de observables con suscripción segura (next/error).
 */

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';
import { LotteryService } from '../../services/lottery.service';
import { Lottery } from '../../services/lottery';

@Component({
  selector: 'app-lottery-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, DatePipe],
  templateUrl: './lottery-form.component.html',
  styleUrls: ['./lottery-form.component.css'],
  host: { ngSkipHydration: 'true' }
})
export class LotteryFormComponent {
  /**
   * Modelo que representa el sorteo actual a registrar.
   */
  lottery: Lottery = {
    name: '',
    drawDate: ''
  };

  /**
   * Mensaje de retroalimentación para el usuario.
   * Puede representar un mensaje de éxito o de error.
   */
  mensaje = '';

  /**
   * Arreglo de sorteos cargados desde el backend.
   */
  lotteries: Lottery[] = [];

  /**
   * Inyección del servicio de sorteos para interactuar con la API.
   * @param lotteryService Servicio que gestiona operaciones CRUD de sorteos.
   */
  constructor(private lotteryService: LotteryService) {}

  /**
   * Hook del ciclo de vida Angular.
   * Carga los sorteos existentes al inicializar el componente.
   */
  ngOnInit() {
    this.loadLotteries();
  }

  /**
   * Obtiene los sorteos existentes desde el backend.
   * Actualiza la lista `lotteries` y maneja errores de comunicación.
   */
  loadLotteries() {
    this.lotteryService.getLotteries().subscribe({
      next: (data) => (this.lotteries = data),
      error: (err) => console.error('Error al cargar sorteos', err),
    });
  }

  /**
   * Envía los datos del nuevo sorteo al backend.
   * Si la operación es exitosa, limpia el formulario y recarga la lista.
   * Si falla, muestra un mensaje de error en consola y en la interfaz.
   */
  onSubmit() {
    this.lotteryService.createLottery(this.lottery).subscribe({
      next: () => {
        this.mensaje = 'Sorteo creado con éxito 🎉';
        this.lottery = { name: '', drawDate: '' };
        this.loadLotteries();
      },
      error: (err) => {
        this.mensaje = 'Error al crear el sorteo';
        console.error(err);
      }
    });
  }
}
