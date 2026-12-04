import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface QuickAccessItem {
  id: number;
  title: string;
  image: string;
  alt: string;
  route: string;
}

@Component({
  selector: 'app-quick-access',
  imports: [RouterLink],
  templateUrl: './quick-access.html',
  styleUrl: './quick-access.scss',
})
export class QuickAccess {
  readonly items = signal<QuickAccessItem[]>([
    {
      id: 1,
      title: 'EMMA Head Judges',
      image: '/images/noticia-1.jpg',
      alt: 'EMMA Head Judges Perú',
      route: '/about',
    },
    {
      id: 2,
      title: 'Rules',
      image: '/images/noticia-2.jpg',
      alt: 'Reglamento Oficial EMMA',
      route: '/competition/rules',
    },
    {
      id: 3,
      title: 'EMMA Spirit',
      image: '/images/hero-2.avif',
      alt: 'Espíritu y Filosofía EMMA',
      route: '/about',
    },
    {
      id: 4,
      title: 'Categories and Classes',
      image: '/images/hero-3.avif',
      alt: 'Categorías y Clases de Competencia EMMA',
      route: '/competition/rules',
    },
  ]);
}
