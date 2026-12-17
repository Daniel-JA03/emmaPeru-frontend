import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface EventReportItem {
  id: string;
  tag: string;
  city: string;
  date: string;
  title: string;
  venue: string;
  image: string;
  featured?: boolean;
  stats: {
    cars: number;
    categories: number;
    judges: number;
  };
  summary: string;
  fullReport: string[];
  highlights: string[];
  hasResults: boolean;
}

@Component({
  selector: 'app-eventreports',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './eventreports.html',
  styleUrl: './eventreports.scss',
})
export class Eventreports {
  selectedFilter = signal<string>('all');
  activeReport = signal<EventReportItem | null>(null);

  reports: EventReportItem[] = [
    {
      id: 'lima-kickoff-report-2026',
      tag: 'CRÓNICA OFICIAL • LIMA',
      city: 'Lima',
      date: '15 de Noviembre, 2026',
      title: 'EMMA Perú Kick-Off & Demo Day 2026: Gran apertura en La Chutana',
      venue: 'Autódromo La Chutana – Lima',
      image: '/images/noticia-1.jpg',
      featured: true,
      stats: {
        cars: 38,
        categories: 4,
        judges: 6,
      },
      summary:
        'Con 38 vehículos en pista y la participación de los principales talleres instaladores de Lima, se celebró con éxito la jornada inaugural de la temporada 2026–2027.',
      fullReport: [
        'La jornada arrancó a las 08:30 AM con la verificación técnica y revisión de seguridad eléctrica bajo los nuevos lineamientos del Reglamento EMMA 2026. Los jueces principales inspeccionaron fusibles, fijaciones estructurales y cableado antes de habilitar las pistas de escucha.',
        'En Sound Quality (SQ), las divisiones Master Unlimited y Skilled 4000 destacaron por su nivel de escena sonora y estabilidad tonal utilizando el nuevo repertorio oficial EMMA 2026. Por la tarde, las mediciones de ESPL congregaron al público alrededor de la zona de demostración.',
        'El cierre contó con la ceremonia oficial de premiación y la entrega de actas técnicas a cada competidor, dejando todo listo para el arranque puntuable de enero en la Costa Verde.',
      ],
      highlights: [
        'Mayor puntaje general del día: 390.5 pts en SQ Master Unlimited (SoundLab Lima).',
        '100% de los vehículos aprobaron la inspección inicial de seguridad eléctrica.',
        'Exhibición abierta de vehículos demo con marcas oficiales.',
      ],
      hasResults: true,
    },
    {
      id: 'capacitacion-jueces-2026',
      tag: 'FORMACIÓN TÉCNICA',
      city: 'Capacitaciones',
      date: '02 de Noviembre, 2026',
      title: 'Seminario Oficial de Jueces e Instaladores EMMA Perú 2026',
      venue: 'Centro Técnico Automotriz – Lima',
      image: '/images/noticia-3.jpg',
      stats: {
        cars: 12,
        categories: 5,
        judges: 14,
      },
      summary:
        'Instaladores, competidores y aspirantes a jueces completaron la certificación teórica y práctica sobre los 5 Libros de Jueces EMMA 2026.',
      fullReport: [
        'Durante dos días intensivos se revisaron los cambios clave del EMMA Rulebook 2026, poniendo especial énfasis en la conservación de sensores OEM de fábrica, criterios de instalación limpia y calibración de escena sonora.',
        'Los participantes realizaron prácticas reales de evaluación a ciegas sobre vehículos de referencia en las modalidades de Sound Quality, Instalación, ESPL/ESQL y Multimedia.',
      ],
      highlights: [
        'Revisión integral de los 5 Judgebooks oficiales traducidos al español.',
        'Prácticas de escucha crítica con pistas oficiales de referencia 2026.',
      ],
      hasResults: false,
    },
    {
      id: 'presentacion-reglamento-2026',
      tag: 'TEMPORADA 2026',
      city: 'Lima',
      date: '20 de Octubre, 2026',
      title: 'Lanzamiento Oficial de la Temporada y Hoja de Ruta Nacional',
      venue: 'Auditorio Empresarial – San Isidro, Lima',
      image: '/images/noticia-2.jpg',
      stats: {
        cars: 16,
        categories: 5,
        judges: 5,
      },
      summary:
        'EMMA Perú presentó ante marcas auspiciadoras, talleres y clubes el calendario nacional descentralizado con fechas en Lima, Arequipa y Trujillo.',
      fullReport: [
        'La organización oficial de EMMA Perú detalló el cronograma competitivo que llevará el juzgamiento profesional tanto a la capital como a las regiones norte y sur del país.',
        'Asimismo, se anunció el sistema digital de inscripción por categorías y la publicación transparente de actas de puntuación tras cada fecha.',
      ],
      highlights: [
        'Confirmación de 4 fechas nacionales rumbo a la Gran Final Nacional.',
        'Alianza técnica con distribuidores oficiales de Car Audio en Perú.',
      ],
      hasResults: false,
    },
  ];

  filters = ['all', 'Lima', 'Capacitaciones'];

  filteredReports = computed(() => {
    const filter = this.selectedFilter();
    if (filter === 'all') {
      return this.reports;
    }
    return this.reports.filter((r) => r.city === filter);
  });

  setFilter(filter: string) {
    this.selectedFilter.set(filter);
  }

  openReport(report: EventReportItem) {
    this.activeReport.set(report);
    document.body.style.overflow = 'hidden';
  }

  closeReport() {
    this.activeReport.set(null);
    document.body.style.overflow = '';
  }
}
