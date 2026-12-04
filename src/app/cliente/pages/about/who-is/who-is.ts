import { Component } from '@angular/core';
import { ShareButtons } from '../../../components/share-buttons/share-buttons';

interface TeamMember {
  name: string;
  role: string;
  photo: string;
  responsibilities: string;
  phone?: string;
  mobile?: string;
  email: string;
}

@Component({
  standalone: true,
  imports: [ShareButtons],
  selector: 'app-who-is',
  styleUrl: './who-is.scss',
  templateUrl: './who-is.html',
})
export class WhoIs {
  currentUrl = window.location.href;

  introTitle = 'Nuestro Equipo';
  introText =
    'EMMA Perú está liderado por un equipo comprometido con el crecimiento de la cultura ' +
    'del audio automotriz. Conoce a las personas que hacen posible cada competencia, ' +
    'evento y proyecto de nuestra asociación.';

  // 👇 Reemplaza estos datos por tu equipo real de EMMA Perú
  team: TeamMember[] = [
    {
      name: 'Alexander Valverde',
      role: 'Subdirector EMMA Perú',
      photo: '/images/subdirectorEmmaPeru.jpeg',
      responsibilities:
        'International Network, Logistics, Exhibitions and Events, Media Contacts',
      phone: '+49 9209 9188681',
      mobile: '+49 172 8155145',
      email: 'klett@emmanet.com',
    },
    {
      name: 'Norbert Tyka',
      role: 'Germany',
      photo: '/images/team/norbert-tyka.jpg',
      responsibilities:
        'Event Management, Competition Rules, General Organisation, Coordinator of the ' +
        'International Judge Team and Head Judge Instructor',
      phone: '+49 160 3768818',
      email: 'tyka@emmanet.com',
    },
    {
      name: 'David Smiejezak',
      role: 'Technical Director',
      photo: '/images/team/david-smiejezak.jpg',
      responsibilities: 'Booth Building, Trade Fair Organization',
      phone: '+49 163 2379500',
      email: 'david@emmanet.com',
    },
  ];

  // Fallback si la foto no existe (como en sponsors)
  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = '/images/default.jpg';
  }
}