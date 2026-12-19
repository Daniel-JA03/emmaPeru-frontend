import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface MemberProfile {
  id: string;
  name: string;
  role: 'Taller Certificado' | 'Juez Oficial' | 'Competidor';
  city: string;
  specialty: string;
  memberSince: string;
  badgeCode: string;
  verified: boolean;
}

export interface MembershipTier {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  benefits: string[];
}

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members {
  selectedRole = signal<string>('all');
  selectedCity = signal<string>('all');
  searchQuery = signal<string>('');

  roles = ['all', 'Taller Certificado', 'Juez Oficial', 'Competidor'];

  tiers: MembershipTier[] = [
    {
      id: 'competitor',
      code: 'MEMBRESÍA ACTIVA',
      title: 'Competidor Oficial EMMA Perú',
      subtitle: 'Ideal para entusiastas y dueños de vehículos que participan en el campeonato nacional.',
      benefits: [
        'Ranking oficial acumulado en la temporada 2026–2027.',
        'Acceso anticipado a cupos en fechas regionales y Gran Final.',
        'Credencial digital oficial de competidor sancionado.',
        'Historial verificado de hojas de puntuación y actas técnicas.',
      ],
    },
    {
      id: 'workshop',
      code: 'RECOMENDADO • EMPRESAS',
      title: 'Taller / Instalador Certificado',
      subtitle: 'Respaldo técnico y visibilidad oficial para tiendas y talleres especializados en Car Audio.',
      featured: true,
      benefits: [
        'Inclusión destacada en el Directorio Oficial de EMMA Perú.',
        'Certificación técnica anual bajo el Install Judgebook 2026.',
        'Cupos preferenciales en seminarios de calibración y acústica.',
        'Uso autorizado del sello "Taller Miembro Oficial EMMA Perú".',
      ],
    },
    {
      id: 'judge',
      code: 'CUERPO TÉCNICO',
      title: 'Juez Oficial Acreditado',
      subtitle: 'Especialistas capacitados y evaluados bajo los estándares internacionales de EMMA GmbH.',
      benefits: [
        'Acreditación oficial para juzgamiento en SQ, Instalación, ESPL o Multimedia.',
        'Actualización continua con material oficial de Alemania.',
        'Participación en paneles técnicos nacionales e internacionales.',
        'Identificación oficial de pista y uniforme reglamentario.',
      ],
    },
  ];

  membersList: MemberProfile[] = [
    {
      id: 'soundlab-lima',
      name: 'SoundLab Car Audio Lima',
      role: 'Taller Certificado',
      city: 'Lima',
      specialty: 'Sound Quality (SQ) & Procesamiento DSP',
      memberSince: '2025',
      badgeCode: 'EMMA-PE-W01',
      verified: true,
    },
    {
      id: 'acustica-pro',
      name: 'Acústica Pro Perú',
      role: 'Taller Certificado',
      city: 'Lima',
      specialty: 'Instalación OEM, Insonorización & Multimedia',
      memberSince: '2025',
      badgeCode: 'EMMA-PE-W02',
      verified: true,
    },
    {
      id: 'custom-audio-aqp',
      name: 'Custom Audio Garage Sur',
      role: 'Taller Certificado',
      city: 'Arequipa',
      specialty: 'Fabricación a medida, Fibra & SQ',
      memberSince: '2026',
      badgeCode: 'EMMA-PE-W03',
      verified: true,
    },
    {
      id: 'norte-sound-tru',
      name: 'Norte Sound Lab Trujillo',
      role: 'Taller Certificado',
      city: 'Trujillo',
      specialty: 'ESPL / ESQL & Sistemas de Alta Potencia',
      memberSince: '2026',
      badgeCode: 'EMMA-PE-W04',
      verified: true,
    },
    {
      id: 'juez-ricardo-salas',
      name: 'Ricardo Salas Montoya',
      role: 'Juez Oficial',
      city: 'Lima',
      specialty: 'Head Judge • Sound Quality & Instalación',
      memberSince: '2025',
      badgeCode: 'EMMA-PE-J01',
      verified: true,
    },
    {
      id: 'juez-fernando-vega',
      name: 'Fernando Vega Castillo',
      role: 'Juez Oficial',
      city: 'Lima',
      specialty: 'Juez Certificado • ESPL / ESQL & Seguridad',
      memberSince: '2025',
      badgeCode: 'EMMA-PE-J02',
      verified: true,
    },
    {
      id: 'comp-carlos-mendoza',
      name: 'Carlos Mendoza Ríos',
      role: 'Competidor',
      city: 'Lima',
      specialty: 'División SQ Master Unlimited • Mazda 3',
      memberSince: '2026',
      badgeCode: 'EMMA-PE-C14',
      verified: true,
    },
    {
      id: 'comp-miguel-quispe',
      name: 'Miguel Ángel Quispe',
      role: 'Competidor',
      city: 'Arequipa',
      specialty: 'División ESPL Master 4 Woofer • Hyundai Veloster',
      memberSince: '2026',
      badgeCode: 'EMMA-PE-C21',
      verified: true,
    },
  ];

  cities = computed(() => {
    const unique = new Set(this.membersList.map((m) => m.city));
    return ['all', ...Array.from(unique)];
  });

  filteredMembers = computed(() => {
    const role = this.selectedRole();
    const city = this.selectedCity();
    const query = this.searchQuery().trim().toLowerCase();

    return this.membersList.filter((member) => {
      const matchesRole = role === 'all' || member.role === role;
      const matchesCity = city === 'all' || member.city === city;
      const matchesQuery =
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.specialty.toLowerCase().includes(query) ||
        member.badgeCode.toLowerCase().includes(query);

      return matchesRole && matchesCity && matchesQuery;
    });
  });

  setRole(role: string) {
    this.selectedRole.set(role);
  }

  setCity(city: string) {
    this.selectedCity.set(city);
  }

  onSearch(value: string) {
    this.searchQuery.set(value);
  }
}
