import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface CompetitorResult {
  position: number;
  competitor: string;
  vehicle: string;
  team: string;
  category: 'SQ' | 'Instalación' | 'ESPL / ESQL' | 'Multimedia';
  division: string;
  soundScore: number;
  installScore: number;
  totalScore: number;
}

export interface EventResultSheet {
  id: string;
  eventTitle: string;
  date: string;
  city: string;
  venue: string;
  status: 'published' | 'pending';
  results: CompetitorResult[];
}

@Component({
  selector: 'app-resultlists',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './resultlists.html',
  styleUrl: './resultlists.scss',
})
export class Resultlists {
  selectedEventId = signal<string>('lima-kickoff-2026');
  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');

  eventSheets: EventResultSheet[] = [
    {
      id: 'lima-kickoff-2026',
      eventTitle: 'EMMA Perú Kick-Off & Demo Day 2026',
      date: '15 de Noviembre, 2026',
      city: 'Lima',
      venue: 'Autódromo La Chutana',
      status: 'published',
      results: [
        {
          position: 1,
          competitor: 'Carlos Mendoza Ríos',
          vehicle: 'Mazda 3 Hatchback',
          team: 'SoundLab Lima',
          category: 'SQ',
          division: 'SQ Master Unlimited',
          soundScore: 248.5,
          installScore: 142.0,
          totalScore: 390.5,
        },
        {
          position: 2,
          competitor: 'Diego Paredes Salazar',
          vehicle: 'Subaru WRX',
          team: 'Acústica Pro Perú',
          category: 'SQ',
          division: 'SQ Master Unlimited',
          soundScore: 241.0,
          installScore: 138.5,
          totalScore: 379.5,
        },
        {
          position: 3,
          competitor: 'Jorge Luis Huamán',
          vehicle: 'Toyota Corolla Cross',
          team: 'Independiente',
          category: 'SQ',
          division: 'SQ Skilled 4000',
          soundScore: 229.5,
          installScore: 131.0,
          totalScore: 360.5,
        },
        {
          position: 1,
          competitor: 'Renato Vargas Castro',
          vehicle: 'Honda Civic Si',
          team: 'Custom Audio Garage',
          category: 'Instalación',
          division: 'Best of Sound & Install',
          soundScore: 235.0,
          installScore: 146.5,
          totalScore: 381.5,
        },
        {
          position: 2,
          competitor: 'Luis Fernando Torres',
          vehicle: 'Kia Forte GT',
          team: 'SoundLab Lima',
          category: 'Instalación',
          division: 'Best of Sound & Install',
          soundScore: 226.0,
          installScore: 141.0,
          totalScore: 367.0,
        },
        {
          position: 1,
          competitor: 'Miguel Ángel Quispe',
          vehicle: 'Hyundai Veloster',
          team: 'BassTeam Perú',
          category: 'ESPL / ESQL',
          division: 'ESPL Master 4 Woofer',
          soundScore: 148.4,
          installScore: 128.0,
          totalScore: 276.4,
        },
        {
          position: 2,
          competitor: 'Andrés Chávez León',
          vehicle: 'Volkswagen Golf GTI',
          team: 'DB Force Lima',
          category: 'ESPL / ESQL',
          division: 'ESPL Master 4 Woofer',
          soundScore: 145.9,
          installScore: 124.5,
          totalScore: 270.4,
        },
        {
          position: 1,
          competitor: 'Sebastián Rojas Díaz',
          vehicle: 'Toyota Fortuner',
          team: 'Acústica Pro Perú',
          category: 'Multimedia',
          division: 'MM 2.1 Experience',
          soundScore: 218.0,
          installScore: 135.0,
          totalScore: 353.0,
        },
      ],
    },
    {
      id: 'lima-apertura-2027',
      eventTitle: 'EMMA Perú Season Opener Lima 2027',
      date: '24 de Enero, 2027',
      city: 'Lima',
      venue: 'Explanada Costa Verde – Magdalena',
      status: 'pending',
      results: [],
    },
  ];

  categories = ['all', 'SQ', 'Instalación', 'ESPL / ESQL', 'Multimedia'];

  currentEvent = computed(() => {
    return (
      this.eventSheets.find((ev) => ev.id === this.selectedEventId()) ??
      this.eventSheets[0]
    );
  });

  filteredResults = computed(() => {
    const event = this.currentEvent();
    const cat = this.selectedCategory();
    const term = this.searchQuery().trim().toLowerCase();

    return event.results.filter((row) => {
      const matchesCat = cat === 'all' || row.category === cat;
      const matchesSearch =
        !term ||
        row.competitor.toLowerCase().includes(term) ||
        row.vehicle.toLowerCase().includes(term) ||
        row.team.toLowerCase().includes(term) ||
        row.division.toLowerCase().includes(term);

      return matchesCat && matchesSearch;
    });
  });

  selectEvent(eventId: string) {
    this.selectedEventId.set(eventId);
    this.selectedCategory.set('all');
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  onSearch(value: string) {
    this.searchQuery.set(value);
  }

  printResults() {
    document.body.classList.add('printing-section');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-section');
    }, 300);
  }
}
