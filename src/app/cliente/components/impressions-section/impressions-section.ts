import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface ImpressionItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  event: string;
}

@Component({
  selector: 'app-impressions-section',
  imports: [RouterLink],
  templateUrl: './impressions-section.html',
  styleUrl: './impressions-section.scss',
})
export class ImpressionsSection {
  readonly impressions = signal<ImpressionItem[]>([
    {
      id: 1,
      src: '/images/hero-1.avif',
      alt: 'Instalación Sound Quality EMMA Perú',
      caption: 'Precisión acústica y acabado de competición en categoría Sound Quality.',
      event: 'EMMA Perú 2026',
    },
    {
      id: 2,
      src: '/images/noticia-1.jpg',
      alt: 'Evaluación oficial en pista EMMA',
      caption: 'Jueces certificados evaluando escena sonora y respuesta tonal.',
      event: 'Válida Oficial Lima',
    },
    {
      id: 3,
      src: '/images/hero-2.avif',
      alt: 'Maletero personalizado ESQL',
      caption: 'Integración estética y potencia controlada en categoría ESQL.',
      event: 'EMMA Perú 2026',
    },
    {
      id: 4,
      src: '/images/noticia-2.jpg',
      alt: 'Cableado y protección técnica EMMA',
      caption: 'Estándares de seguridad y orden eléctrico auditados por reglamento.',
      event: 'Inspección Técnica',
    },
    {
      id: 5,
      src: '/images/hero-3.avif',
      alt: 'Sistema multimedia y DSP integrado',
      caption: 'Procesamiento digital de señal y ajuste fino en cabina.',
      event: 'Multimedia & SQ',
    },
    {
      id: 6,
      src: '/images/noticia-3.jpg',
      alt: 'Capacitación técnica para instaladores',
      caption: 'Formación continua para competidores y talleres certificados.',
      event: 'Seminario Técnico',
    },
  ]);

  readonly selectedPhoto = signal<ImpressionItem | null>(null);

  openLightbox(item: ImpressionItem): void {
    this.selectedPhoto.set(item);
  }

  closeLightbox(): void {
    this.selectedPhoto.set(null);
  }
}
