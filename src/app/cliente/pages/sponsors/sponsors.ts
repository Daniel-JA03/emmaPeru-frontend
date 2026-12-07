import { Component, computed, signal } from '@angular/core';
import { ShareButtons } from '../../components/share-buttons/share-buttons';
import { SponsorCard } from '../../components/sponsor-card/sponsor-card';

interface Sponsor {
  id: number;
  name: string;
  logo: string;
  category: string;
  country: string;
  address?: string;
  phone?: string;
  email?: string;
  social: {
    website?: string;
    instagram?: string;
    facebook?: string;
  };
}

@Component({
  selector: 'app-sponsors',
  standalone: true,
  imports: [ShareButtons, SponsorCard],
  styleUrl: './sponsors.scss',
  templateUrl: './sponsors.html',
})
export class Sponsors {
  currentUrl = window.location.href;

  // ===== CATEGORÍAS FIJAS =====
  categories = ['Todos', 'PATROCINADORES OFICIALES 2026', 'COLABORADORES OFICIALES 2026'];

  selectedCategory = signal<string>('Todos');

  // ===== DATOS (reemplaza por tu API) =====
  sponsors = signal<Sponsor[]>([
    {
      id: 1,
      name: 'LYCKA IMPORT, SL',
      logo: '/images/sponsors/alpine.png',
      category: 'PATROCINADORES OFICIALES 2026',
      country: 'España',
      email: 'lykaimport@lykaimport.com',
      social: {
        website: 'https://lykaimport.com',
        instagram: 'https://instagram.com/lykaimport',
        facebook: 'https://facebook.com/lykaimport',
      },
    },
    {
      id: 2,
      name: 'EVUS',
      logo: '/images/sponsors/evus.png',
      category: 'PATROCINADORES OFICIALES 2026',
      country: 'España',
      address: 'Cadaques 30, La Llagosta, Spain, 08120',
      phone: '935 60 05 99',
      email: 'info@acsysl.com',
      social: {
        website: 'https://evus.es',
        instagram: 'https://instagram.com/evus',
        facebook: 'https://facebook.com/evus',
      },
    },
    {
      id: 3,
      name: 'STEG',
      logo: '/images/sponsors/steg.png',
      category: 'PATROCINADORES OFICIALES 2026',
      country: 'España',
      address: 'C/ Convento, 56 Beniparrell 46469 Valencia',
      phone: '963 308 574',
      email: 'info@sounddepot.net',
      social: {
        website: 'https://steg.es',
        instagram: 'https://instagram.com/steg',
        facebook: 'https://facebook.com/steg',
      },
    },
    {
      id: 4,
      name: 'KICKER',
      logo: '/images/sponsors/kicker.png',
      category: 'COLABORADORES OFICIALES 2026',
      country: 'Estados Unidos',
      email: 'info@kicker.com',
      social: {
        website: 'https://kicker.com',
        instagram: 'https://instagram.com/kicker',
        facebook: 'https://facebook.com/kicker',
      },
    },
    {
      id: 5,
      name: 'ALPHASONIC',
      logo: '/images/sponsors/alphasonic.png',
      category: 'COLABORADORES OFICIALES 2026',
      country: 'Italia',
      email: 'info@alphasonic.com',
      social: {
        website: 'https://alphasonic.com',
        instagram: 'https://instagram.com/alphasonic',
      },
    },
  ]);

  // ===== FILTRO =====
  filteredSponsors = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'Todos') return this.sponsors();
    return this.sponsors().filter((s) => s.category === cat);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}