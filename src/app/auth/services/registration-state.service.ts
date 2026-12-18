// src/app/services/registration-state.service.ts
import { Injectable, signal } from '@angular/core';

/**
 * Estado del wizard de inscripción.
 * Vive en memoria (singleton) → sobrevive a la navegación
 * al login y vuelve intacto cuando el usuario regresa.
 */
@Injectable({ providedIn: 'root' })
export class RegistrationStateService {
  currentStep = signal<number>(1);
  selectedEventId = signal<number | null>(null);
  selectedTicketId = signal<string | null>(null);
  quantity = signal<number>(1);

  save(step: number, eventId: number | null, ticketId: string | null, qty: number) {
    this.currentStep.set(step);
    this.selectedEventId.set(eventId);
    this.selectedTicketId.set(ticketId);
    this.quantity.set(qty);
  }

  hasProgress(): boolean {
    return this.selectedEventId() !== null || this.currentStep() > 1;
  }

  reset() {
    this.currentStep.set(1);
    this.selectedEventId.set(null);
    this.selectedTicketId.set(null);
    this.quantity.set(1);
  }
}
