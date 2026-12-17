import { Routes } from '@angular/router';

// Layout Principal
import { ClienteLayout } from './cliente/layout/cliente-layout/cliente-layout';

// Páginas Principales
import { Home } from './cliente/pages/home/home';
import { Sponsors } from './cliente/pages/sponsors/sponsors';

// Sección: Acerca de EMMA Perú
import { AboutUs } from './cliente/pages/about/about-us/about-us';
import { WhoIs } from './cliente/pages/about/who-is/who-is';
import { Contact } from './cliente/pages/about/contact/contact';

// Sección: Competencia
import { Rules } from './cliente/pages/competition/rules/rules';
import { Calendar } from './cliente/pages/competition/calendar/calendar';
import { Resultlists } from './cliente/pages/competition/resultlists/resultlists';
import { Eventreports } from './cliente/pages/competition/eventreports/eventreports';
import { Inscription } from './cliente/pages/competition/inscription/inscription';

export const routes: Routes = [
  {
    path: '',
    component: ClienteLayout,
    children: [
      // ==========================================
      // INICIO
      // ==========================================
      { path: '', component: Home },

      // ==========================================
      // ACERCA DE EMMAPERU
      // ==========================================
      {
        path: 'about',
        children: [
          { path: 'sobre-nosotros', component: AboutUs },
          { path: 'quien-es', component: WhoIs },
          { path: 'contacto', component: Contact },
        ],
      },

      // ==========================================
      // COMPETENCIA (Orden lógico del competidor)
      // ==========================================
      {
        path: 'competition',
        children: [
          { path: 'rules', component: Rules },
          { path: 'calendar', component: Calendar },
          { path: 'resultlists', component: Resultlists },
          { path: 'eventreports', component: Eventreports },
          { path: 'inscription', component: Inscription },
        ],
      },

      // ==========================================
      // PATROCINADORES
      // ==========================================
      { path: 'sponsors', component: Sponsors },

      // ==========================================
      // PENDIENTES POR REGISTRAR (Noticias / Miembros)
      // ==========================================
      // { path: 'news', ... },
      // { path: 'members', ... },
      {
        path: 'competition',
        children: [
          { path: 'inscription', component: Inscription }
        ]
      },

      { path: 'sponsors', component: Sponsors }
      
    ],
  },
];
