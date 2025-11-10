/**
 * Pruebas unitarias para el componente LotteryFormComponent
 * ----------------------------------------------------------
 * Objetivo:
 *   Validar el comportamiento del formulario de sorteos, incluyendo:
 *   - Creación correcta del componente.
 *   - Carga de sorteos mediante el servicio LotteryService.
 *   - Manejo de éxito y error al crear un sorteo.
 *
 * Buenas prácticas aplicadas:
 *   - Uso de `jasmine.createSpyObj` para simular dependencias (mock del servicio).
 *   - TestBed modular para componentes standalone.
 *   - Verificación de flujos con observables (of / throwError).
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { LotteryFormComponent } from './lottery-form.component';
import { LotteryService } from '../../services/lottery.service';
import { of, throwError } from 'rxjs';

describe('LotteryFormComponent', () => {
  let component: LotteryFormComponent;
  let fixture: ComponentFixture<LotteryFormComponent>;
  let lotteryService: jasmine.SpyObj<LotteryService>;

  /**
   * Configuración inicial del entorno de pruebas:
   * - Se crea un mock del servicio LotteryService.
   * - Se configura el módulo de pruebas con los imports necesarios.
   * - Se instancia el componente y su fixture antes de cada test.
   */
  beforeEach(async () => {
    const spy = jasmine.createSpyObj('LotteryService', ['createLottery', 'getLotteries']);

    await TestBed.configureTestingModule({
      imports: [FormsModule, HttpClientTestingModule, LotteryFormComponent],
      providers: [{ provide: LotteryService, useValue: spy }]
    }).compileComponents();

    fixture = TestBed.createComponent(LotteryFormComponent);
    component = fixture.componentInstance;
    lotteryService = TestBed.inject(LotteryService) as jasmine.SpyObj<LotteryService>;
  });

  /**
   * Verifica que el componente se cree correctamente.
   */
  it('debería crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  /**
   * Verifica que al ejecutar ngOnInit() se carguen los sorteos
   * desde el servicio y se asignen correctamente al arreglo interno.
   */
  it('debería cargar los sorteos en ngOnInit()', () => {
    const mockLotteries = [
      { id: 1, name: 'Sorteo GEN 1', drawDate: '2025-11-10T18:00:00' },
      { id: 2, name: 'Sorteo GEN 2', drawDate: '2025-12-01T20:00:00' }
    ];
    lotteryService.getLotteries.and.returnValue(of(mockLotteries));

    component.ngOnInit();

    expect(lotteryService.getLotteries).toHaveBeenCalled();
    expect(component.lotteries.length).toBe(2);
  });

  /**
   * Verifica que al crear un sorteo exitosamente se muestre un mensaje
   * de confirmación y se actualicen los sorteos.
   */
  it('debería mostrar mensaje de éxito al crear un sorteo', () => {
    lotteryService.createLottery.and.returnValue(of({ id: 1, name: 'Nuevo', drawDate: '2025-11-10T18:00:00' }));
    lotteryService.getLotteries.and.returnValue(of([]));

    component.lottery = { name: 'Nuevo', drawDate: '2025-11-10T18:00:00' };
    component.onSubmit();

    expect(component.mensaje).toContain('Sorteo creado con éxito');
  });

  /**
   * Verifica el manejo de errores en caso de que el servicio
   * falle al crear un sorteo.
   */
  it('debería manejar error al crear un sorteo', () => {
    lotteryService.createLottery.and.returnValue(throwError(() => new Error('Error de red')));

    component.lottery = { name: 'Fallido', drawDate: '2025-11-10T18:00:00' };
    component.onSubmit();

    expect(component.mensaje).toContain('Error al crear el sorteo');
  });
});
