import { Component, Input, signal } from '@angular/core';

interface SponsorSocial {
  website?: string;
  instagram?: string;
  facebook?: string;
}

interface Sponsor {
  id: number;
  name: string;
  logo: string;
  category: string; // 'Patrocinador Oficial' | 'Partner' | 'Proveedor'
  country: string;
  address?: string;
  phone?: string;
  email?: string;
  social: SponsorSocial;
}

@Component({
  imports: [],
  standalone: true,
  selector: 'app-sponsor-card',
  styleUrl: './sponsor-card.scss',
  templateUrl: './sponsor-card.html',
})
export class SponsorCard {
  @Input({ required: true }) sponsor!: Sponsor;

  isHovered = signal<boolean>(false);

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = '/images/default.jpg';
  }

  // Formatea el teléfono para mostrar solo el número visible
  formatPhone(phone: string): string {
    return phone;
  }

  // Devuelve el color del badge según categoría
  getCategoryClass(category: string): string {
    switch (category) {
      case 'PATROCINADORES OFICIALES 2026':
        return 'badge--patrocinadores-oficiales-2026';
      case 'COLABORADORES OFICIALES 2026':
        return 'badge--colaboradores-oficiales-2026';
      default:
        return 'badge--default';
    }
  }
}
