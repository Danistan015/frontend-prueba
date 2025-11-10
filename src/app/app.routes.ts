/**
 * Configuración de Rutas: routes
 * -------------------------------
 * Descripción:
 *   Define la configuración principal de enrutamiento para la aplicación Angular.
 *   Establece el componente `NavbarComponent` como contenedor principal (layout),
 *   y define las rutas hijas que corresponden a cada formulario del sistema:
 *   - Clientes
 *   - Sorteos
 *   - Tiquetes
 *
 * Buenas prácticas aplicadas:
 *   - Organización jerárquica de rutas con `children` para mantener una navegación coherente.
 *   - Uso de `redirectTo` y `pathMatch: 'full'` para establecer una ruta por defecto.
 *   - Separación clara de responsabilidades por componente.
 */

import { Routes } from '@angular/router';
import { ClientFormComponent } from './components/client-form/client-form.component';
import { LotteryFormComponent } from './components/lottery-form/lottery-form.component';
import { TicketFormComponent } from './components/ticket-form/ticket-form.component';
import { NavbarComponent } from './components/navbar/navbar.component';

export const routes: Routes = [
  {
    /**
     * Ruta base de la aplicación. Renderiza el componente de navegación principal (Navbar)
     * y carga las rutas hijas correspondientes a cada módulo funcional.
     */
    path: '',
    component: NavbarComponent,
    children: [
      /**
       * Ruta para la gestión de clientes.
       * Carga el componente `ClientFormComponent`.
       */
      { path: 'clientes', component: ClientFormComponent },

      /**
       * Ruta para la gestión de sorteos.
       * Carga el componente `LotteryFormComponent`.
       */
      { path: 'sorteos', component: LotteryFormComponent },

      /**
       * Ruta para la gestión de tiquetes.
       * Carga el componente `TicketFormComponent`.
       */
      { path: 'tiquetes', component: TicketFormComponent },

      /**
       * Redirección por defecto:
       * Si el usuario accede a la raíz (`/`), se redirige automáticamente a `/clientes`.
       */
      { path: '', redirectTo: 'clientes', pathMatch: 'full' }
    ]
  }
];
