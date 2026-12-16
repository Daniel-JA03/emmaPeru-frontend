import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface RuleDocument {
  id: string;
  code: string;
  title: string;
  edition: string;
  description: string;
  fileUrl: string;
  fileName: string;
  badge: string;
}

interface RuleCategory {
  id: string;
  name: string;
  summary: string;
  highlights: { title: string; detail: string }[];
}

@Component({
  selector: 'app-rules',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './rules.html',
  styleUrl: './rules.scss',
})
export class Rules {
  selectedCategory = signal<string>('all');

  documents: RuleDocument[] = [
    {
      id: 'rulebook',
      code: 'EMMA RULEBOOK 2026',
      title: 'Reglamento General de Competición EMMA 2026',
      edition: 'Edición Oficial 2026–2027 (Español)',
      description:
        'Normativa maestra que define divisiones de clases, elegibilidad de vehículos, normas de seguridad eléctrica y criterios generales de puntuación.',
      fileUrl: '/docs/EMMARulebook2026.pdf',
      fileName: 'EMMA-Rulebook-2026-ES.pdf',
      badge: 'PRINCIPAL',
    },
    {
      id: 'sq',
      code: 'SQ JUDGEBOOK 2026',
      title: 'Libro de Jueces: Sound Quality (SQ)',
      edition: 'Manual de Juzgamiento 2026',
      description:
        'Procedimiento oficial de escucha crítica, escena sonora, imagen estéreo, balance tonal, linealidad y pistas oficiales EMMA 2026.',
      fileUrl: '/docs/EMMA-SQ-Judgebook26.pdf',
      fileName: 'EMMA-SQ-Judgebook-2026-ES.pdf',
      badge: 'SONIDO',
    },
    {
      id: 'install',
      code: 'INSTALL JUDGEBOOK 2026',
      title: 'Libro de Jueces: Instalación y Seguridad',
      edition: 'Manual de Juzgamiento 2026',
      description:
        'Criterios de cableado, protección por fusibles, sujeción mecánica, integración estética, ergonomía y documentación técnica del vehículo.',
      fileUrl: '/docs/EMMA-Install-Judgebook26.pdf',
      fileName: 'EMMA-Install-Judgebook-2026-ES.pdf',
      badge: 'INSTALACIÓN',
    },
    {
      id: 'espl-esql',
      code: 'ESPL / ESQL JUDGEBOOK 2026',
      title: 'Libro de Jueces: ESPL y ESQL',
      edition: 'Manual de Juzgamiento 2026',
      description:
        'Protocolo exacto de medición de presión sonora (SPL) a puertas abiertas/cerradas y calidad de sonido exterior en espectáculo.',
      fileUrl: '/docs/EMMA-ESPL-ESQL-Judgebook26.pdf',
      fileName: 'EMMA-ESPL-ESQL-Judgebook-2026-ES.pdf',
      badge: 'POTENCIA & SHOW',
    },
    {
      id: 'mm',
      code: 'MULTIMEDIA JUDGEBOOK 2026',
      title: 'Libro de Jueces: Multimedia (MM)',
      edition: 'Manual de Juzgamiento 2026',
      description:
        'Evaluación de sistemas audiovisuales automotrices, calibración de pantallas, sonido envolvente, resolución y experiencia de cabina.',
      fileUrl: '/docs/EMMA-MM-Judgebook26.pdf',
      fileName: 'EMMA-MM-Judgebook-2026-ES.pdf',
      badge: 'MULTIMEDIA',
    },
    {
      id: 'tuning',
      code: 'TUNING JUDGEBOOK 2026',
      title: 'Libro de Jueces: EMMA Tuning',
      edition: 'Manual de Juzgamiento 2026',
      description:
        'Reglas de evaluación estética exterior, interior, motor, acabados personalizados y conservación de sensores originales del fabricante.',
      fileUrl: '/docs/EMMA-Tuning-Judgebook26.pdf',
      fileName: 'EMMA-Tuning-Judgebook-2026-ES.pdf',
      badge: 'TUNING',
    },
  ];

  categories: RuleCategory[] = [
    {
      id: 'sq',
      name: 'Sound Quality (SQ)',
      summary: 'Categorías Entry, Skilled, Master y Expert enfocadas en fidelidad acústica.',
      highlights: [
        {
          title: 'Clases por experiencia y presupuesto',
          detail: 'Entry, Skilled, Master y Expert sin alterar la estructura internacional vigente.',
        },
        {
          title: 'Pistas Oficiales EMMA 2026',
          detail: 'Evaluación con el nuevo repertorio oficial 2026 para escena, timbre y dinámica.',
        },
        {
          title: 'Bonificación Expert',
          detail: 'Aplicación de la lista oficial Expert Bonus List para sistemas avanzados.',
        },
      ],
    },
    {
      id: 'install',
      name: 'Instalación & Seguridad',
      summary: 'Inspección obligatoria para garantizar seguridad eléctrica y calidad de montaje.',
      highlights: [
        {
          title: 'Protección eléctrica obligatoria',
          detail: 'Fusibles dimensionados según sección de cable a máximo 40 cm de la batería.',
        },
        {
          title: 'Fijación estructural',
          detail: 'Amplificadores, procesadores y cajas acústicas anclados contra desaceleraciones.',
        },
        {
          title: 'Presentación del vehículo',
          detail: 'Libro de instalación o dossier digital con esquema eléctrico y fotos del proceso.',
        },
      ],
    },
    {
      id: 'espl',
      name: 'ESPL & ESQL',
      summary: 'Mediciones acústicas de alto rendimiento y calidad sonora exterior.',
      highlights: [
        {
          title: 'Medición estandarizada',
          detail: 'Sensor oficial ubicado según protocolo EMMA con pistas musicales oficiales.',
        },
        {
          title: 'Control de seguridad en cabina',
          detail: 'Verificación de cableado, baterías auxiliares y ausencia de riesgos eléctricos.',
        },
        {
          title: 'Calidad en ESQL',
          detail: 'Equilibrio tonal y claridad a distancia manteniendo control de distorsión.',
        },
      ],
    },
    {
      id: 'mm-tuning',
      name: 'Multimedia & Tuning',
      summary: 'Integración audiovisual y personalización integral del vehículo.',
      highlights: [
        {
          title: 'Integración OEM y sensores',
          detail: 'Conservación funcional de sensores de fábrica (como IBS) y seguridad vial.',
        },
        {
          title: 'Calibración audiovisual',
          detail: 'Contraste, geometría de imagen, sincronía labial y campo sonoro multicanal.',
        },
        {
          title: 'Acabados y armonía',
          detail: 'Evaluación de carrocería, tapicería, iluminación y limpieza general del proyecto.',
        },
      ],
    },
  ];

  filteredCategories = computed(() => {
    const selected = this.selectedCategory();
    if (selected === 'all') {
      return this.categories;
    }
    return this.categories.filter((cat) => cat.id === selected);
  });

  selectCategory(categoryId: string) {
    this.selectedCategory.set(categoryId);
  }
}
