import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface CompetitionEvent {
  id: string;
  round: string;
  title: string;
  day: string;
  month: string;
  year: string;
  fullDate: string;
  time: string;
  city: string;
  venue: string;
  address: string;
  status: 'open' | 'upcoming' | 'finished';
  statusLabel: string;
  categories: string[];
  description: string;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  selectedStatus = signal<'all' | 'open' | 'upcoming' | 'finished'>('all');
  selectedCity = signal<string>('all');

  events: CompetitionEvent[] = [
    {
      id: 'lima-apertura-2027',
      round: 'FECHA 01 • APERTURA',
      title: 'EMMA Perú Season Opener Lima 2027',
      day: '24',
      month: 'ENE',
      year: '2027',
      fullDate: 'Domingo 24 de Enero, 2027',
      time: '08:30 AM – 06:30 PM',
      city: 'Lima',
      venue: 'Explanada Costa Verde – Magdalena',
      address: 'Circuito de Playas s/n, Magdalena del Mar, Lima',
      status: 'open',
      statusLabel: 'INSCRIPCIONES ABIERTAS',
      categories: ['Sound Quality (SQ)', 'Instalación', 'ESPL / ESQL', 'Multimedia'],
      description:
        'Primera fecha oficial puntuable de la temporada nacional bajo el Reglamento EMMA 2026–2027 con jueces certificados.',
    },
    {
      id: 'arequipa-sur-2027',
      round: 'FECHA 02 • ZONA SUR',
      title: 'EMMA Perú Regional Sur – Arequipa',
      day: '21',
      month: 'FEB',
      year: '2027',
      fullDate: 'Domingo 21 de Febrero, 2027',
      time: '09:00 AM – 06:00 PM',
      city: 'Arequipa',
      venue: 'Centro de Convenciones Cerro Juli',
      address: 'Av. Andrés Avelino Cáceres s/n, José Luis Bustamante y Rivero',
      status: 'upcoming',
      statusLabel: 'PRÓXIMAMENTE',
      categories: ['Sound Quality (SQ)', 'Instalación', 'ESPL / ESQL', 'Tuning'],
      description:
        'Encuentro oficial para competidores y talleres instaladores del sur del país con clasificación directa a la Final Nacional.',
    },
    {
      id: 'trujillo-norte-2027',
      round: 'FECHA 03 • ZONA NORTE',
      title: 'EMMA Perú Regional Norte – Trujillo',
      day: '28',
      month: 'MAR',
      year: '2027',
      fullDate: 'Domingo 28 de Marzo, 2027',
      time: '09:00 AM – 06:00 PM',
      city: 'Trujillo',
      venue: 'Mallplaza Trujillo – Zona Eventos',
      address: 'Av. América Oeste 750, Trujillo, La Libertad',
      status: 'upcoming',
      statusLabel: 'PRÓXIMAMENTE',
      categories: ['Sound Quality (SQ)', 'Instalación', 'ESPL / ESQL', 'Multimedia'],
      description:
        'Tercera parada del campeonato nacional reuniendo a los mejores exponentes de Car Audio del norte peruano.',
    },
    {
      id: 'lima-final-2027',
      round: 'GRAN FINAL NACIONAL',
      title: 'EMMA Perú National Finals 2027',
      day: '25',
      month: 'ABR',
      year: '2027',
      fullDate: 'Domingo 25 de Abril, 2027',
      time: '08:00 AM – 08:00 PM',
      city: 'Lima',
      venue: 'Centro de Exposiciones Jockey',
      address: 'Av. Javier Prado Este 4200, Santiago de Surco, Lima',
      status: 'upcoming',
      statusLabel: 'FINAL NACIONAL',
      categories: ['SQ', 'Instalación', 'ESPL / ESQL', 'Multimedia', 'Tuning'],
      description:
        'Cierre oficial de temporada y coronación de los campeones nacionales EMMA Perú en todas las divisiones oficiales.',
    },
    {
      id: 'lima-exhibicion-2026',
      round: 'EVENTO DE LANZAMIENTO',
      title: 'EMMA Perú Kick-Off & Demo Day 2026',
      day: '15',
      month: 'NOV',
      year: '2026',
      fullDate: 'Domingo 15 de Noviembre, 2026',
      time: '09:00 AM – 05:30 PM',
      city: 'Lima',
      venue: 'Autódromo La Chutana',
      address: 'Panamericana Sur Km 50.5, Chilca, Lima',
      status: 'finished',
      statusLabel: 'FINALIZADO',
      categories: ['Sound Quality (SQ)', 'Instalación', 'ESPL'],
      description:
        'Jornada inaugural de presentación del reglamento 2026, calibración de pista y exhibición de vehículos demo.',
    },
  ];

  cities = computed(() => {
    const unique = new Set(this.events.map((e) => e.city));
    return ['all', ...Array.from(unique)];
  });

  filteredEvents = computed(() => {
    const status = this.selectedStatus();
    const city = this.selectedCity();

    return this.events.filter((event) => {
      const matchesStatus = status === 'all' || event.status === status;
      const matchesCity = city === 'all' || event.city === city;
      return matchesStatus && matchesCity;
    });
  });

  setStatus(status: 'all' | 'open' | 'upcoming' | 'finished') {
    this.selectedStatus.set(status);
  }

  setCity(city: string) {
    this.selectedCity.set(city);
  }
}
