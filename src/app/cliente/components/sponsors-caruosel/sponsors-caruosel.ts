import { Component, Input, signal, computed, OnInit, OnDestroy } from '@angular/core';

interface Sponsor {
  name: string;
  image: string;
}

@Component({
  imports: [],
  standalone: true,
  selector: 'app-sponsors-caruosel',
  styleUrl: './sponsors-caruosel.scss',
  templateUrl: './sponsors-caruosel.html',
})
export class SponsorsCaruosel implements OnInit, OnDestroy {
  @Input() sponsors: string[] = [];
  @Input() title = 'Nuestros Patrocinadores y Socios';
  @Input() speed = 40; // segundos por vuelta completa (menor = más rápido)

  isPaused = signal<boolean>(false);
  sponsorList = signal<Sponsor[]>([]);

  // Duplica la lista para crear el efecto loop infinito
  extendedList = computed(() => [...this.sponsorList(), ...this.sponsorList()]);

  ngOnInit() {
    this.sponsorList.set(
      this.sponsors.map((name) => ({
        name,
        image: `/images/sponsors/${name.toLowerCase().replace(/ /g, '-')}.png`,
      }))
    );
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = '/images/default.jpg';
  }

  pause() {
    this.isPaused.set(true);
  }

  resume() {
    this.isPaused.set(false);
  }


  ngOnDestroy() {
    // Limpieza por seguridad
    this.sponsorList.set([]);
  }
}
