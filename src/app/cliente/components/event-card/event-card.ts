import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface EventData {
  id: number;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  country: string;
  description: string;
  price: number;
  currency: 'PEN' | 'USD' | 'EUR';
  spots: number;
  totalSpots: number;
  category: 'Competencia' | 'Workshop' | 'Campeonato' | 'Exhibición';
  image: string;
  status: 'available' | 'limited' | 'soldout' | 'upcoming';
}

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-card.html',
  styleUrl: './event-card.scss',
})
export class EventCard {
  @Input({ required: true }) event!: EventData;
  @Output() register = new EventEmitter<EventData>();

  get statusLabel(): string {
    switch (this.event.status) {
      case 'available': return 'Disponible';
      case 'limited': return 'Últimos lugares';
      case 'soldout': return 'Agotado';
      case 'upcoming': return 'Próximamente';
    }
  }

  get statusClass(): string {
    return `status--${this.event.status}`;
  }

  get categoryClass(): string {
    return `category--${this.event.category.toLowerCase()}`;
  }

  get spotsPercentage(): number {
    if (!this.event.totalSpots) return 0;

    return (this.event.spots / this.event.totalSpots) * 100;
  }

  get formattedPrice(): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: this.event.currency,
      minimumFractionDigits: 0,
    }).format(this.event.price);
  }

  get formattedDate(): { day: string; month: string; year: string } {
    const date = new Date(this.event.date + 'T00:00:00');

    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('es-PE', {
        month: 'short',
      }).toUpperCase(),
      year: date.getFullYear().toString(),
    };
  }

  onRegister(): void {
    if (
      this.event.status !== 'soldout' &&
      this.event.status !== 'upcoming'
    ) {
      this.register.emit(this.event);
    }
  }
}