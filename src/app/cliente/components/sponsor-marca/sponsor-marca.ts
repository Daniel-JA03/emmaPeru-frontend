import { Component, signal } from '@angular/core';

export interface PartnerMarca {
  id: 'arcaudio' | 'steg' | 'esbaudio';
  name: string;
  websiteUrl: string;
  logoUrl?: string;
}

@Component({
  selector: 'app-sponsor-marca',
  standalone: true,
  templateUrl: './sponsor-marca.html',
  styleUrl: './sponsor-marca.scss'
})
export class SponsorMarca {
  readonly partners = signal<PartnerMarca[]>([
    {
      id: 'arcaudio',
      name: 'ARC Audio',
      websiteUrl: 'https://arcaudio.com'
    },
    {
      id: 'steg',
      name: 'STEG Italy',
      websiteUrl: 'https://stegaudio.it'
    },
    {
      id: 'esbaudio',
      name: 'ESB Audio',
      websiteUrl: 'https://esbaudio.com'
    }
  ]);
}
