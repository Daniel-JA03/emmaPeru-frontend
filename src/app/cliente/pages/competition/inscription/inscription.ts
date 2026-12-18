import { Component, signal, computed, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShareButtons } from '../../../components/share-buttons/share-buttons';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../auth/services/auth.service';
import { RegistrationStateService } from '../../../../auth/services/registration-state.service';

interface EventOption {
  id: number;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  country: string;
  image: string;
  basePrice: number;
  available: boolean;
  spotsLeft: number;
}

interface TicketType {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  perks: string[];
}

interface Participant {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  category: string;
  carModel: string;
  documentType: string;
  documentNumber: string;
}

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [FormsModule, ShareButtons, RouterLink],
  styleUrl: './inscription.scss',
  templateUrl: './inscription.html',
})
export class Inscription implements OnInit {
  currentUrl = window.location.href;

  constructor(
    private router: Router,
    private auth: AuthService,
    private state: RegistrationStateService,
  ) {}

  ngOnInit() {
    // 🔁 Restaurar el progreso del wizard si venimos del login
    if (this.state.hasProgress()) {
      const savedStep = this.state.currentStep();
      this.currentStep.set(savedStep);
      this.selectedEventId.set(this.state.selectedEventId());
      this.selectedTicketId.set(this.state.selectedTicketId());
      this.quantity.set(this.state.quantity());

      // ✅ FIX #3: Si el usuario ya está logueado y el paso guardado
      //    requiere auth, saltar directamente al paso guardado
      //    (no re-activar el gate)
      if (this.auth.isLoggedIn() && savedStep >= 3) {
        // Ya está autenticado, continuar normal
      }
    }
  }

  // ===== STEPPER =====
  currentStep = signal<number>(1);
  totalSteps = 5;

  steps = [
    { id: 1, label: 'Evento' },
    { id: 2, label: 'Entrada' },
    { id: 3, label: 'Datos' },
    { id: 4, label: 'Pago' },
    { id: 5, label: 'Confirmación' },
  ];

  // ===== EVENTOS =====
  events = signal<EventOption[]>([
    {
      id: 1,
      title: 'EMMA European Championships 2026',
      date: '2026-08-14',
      endDate: '2026-08-17',
      location: 'Salzburg',
      country: 'Austria',
      image: '/images/default.jpg',
      basePrice: 89,
      available: true,
      spotsLeft: 42,
    },
    {
      id: 2,
      title: 'EMMA Asian Finals 2026',
      date: '2026-11-05',
      endDate: '2026-11-08',
      location: 'Vietnam',
      country: 'Vietnam',
      image: '/images/default.jpg',
      basePrice: 65,
      available: true,
      spotsLeft: 18,
    },
    {
      id: 3,
      title: 'EMMA Perú Open 2026',
      date: '2026-06-20',
      location: 'Trujillo',
      country: 'Perú',
      image: '/images/default.jpg',
      basePrice: 45,
      available: true,
      spotsLeft: 67,
    },
    {
      id: 4,
      title: 'EMMA Israel Championship',
      date: '2026-12-12',
      location: 'Tel Aviv',
      country: 'Israel',
      image: '/images/default.jpg',
      basePrice: 72,
      available: false,
      spotsLeft: 0,
    },
  ]);

  selectedEventId = signal<number | null>(null);

  selectedEvent = computed(
    () => this.events().find((e) => e.id === this.selectedEventId()) ?? null,
  );

  // Actualizar el snapshot cuando cambia evento/entrada/cantidad
  selectEvent(event: EventOption) {
    if (!event.available) return;
    this.selectedEventId.set(event.id);
    this.state.selectedEventId.set(event.id);
  }

  // ===== TIPOS DE ENTRADA =====
  ticketTypes: TicketType[] = [
    {
      id: 'competitor',
      name: 'Competidor',
      description: 'Participa en las categorías de sonido',
      price: 120,
      icon: 'bi-trophy',
      perks: ['Acceso evaluación', 'instalacion', 'acceso general'],
    },
    {
      id: 'spectator',
      name: 'Espectador',
      description: 'Disfruta del evento desde las gradas',
      price: 35,
      icon: 'bi-eye',
      perks: ['Acceso general', 'Zona de food trucks', 'Exhibiciones'],
    },
    {
      id: 'sponsor',
      name: 'Sponsor',
      description: 'Representa tu marca y conecta con la comunidad EMMA',
      price: 0,
      icon: 'bi-briefcase',
      perks: [
        'Espacio de exhibición de marca',
        'Visibilidad y promoción comercial',
        'Acceso a networking',
      ],
    },
  ];

  selectedTicketId = signal<string | null>(null);

  selectedTicket = computed(
    () => this.ticketTypes.find((t) => t.id === this.selectedTicketId()) ?? null,
  );

  quantity = signal<number>(1);

  selectTicket(ticket: TicketType) {
    this.selectedTicketId.set(ticket.id);
    this.state.selectedTicketId.set(ticket.id);
  }

  increaseQty() {
    if (this.quantity() < 10) {
      this.quantity.update((q) => q + 1);
      this.state.quantity.set(this.quantity());
    }
  }

  decreaseQty() {
    if (this.quantity() > 1) {
      this.quantity.update((q) => q - 1);
      this.state.quantity.set(this.quantity());
    }
  }

  // ===== RESUMEN =====
  subtotal = computed(() => (this.selectedTicket()?.price ?? 0) * this.quantity());

  serviceFee = computed(() => Math.round(this.subtotal() * 0.05 * 100) / 100);

  total = computed(() => this.subtotal() + this.serviceFee());

  // =====================================================
  // 🔌 CATEGORÍAS DE COMPETICIÓN
  // =====================================================
  // TODO: Reemplazar este array estático por una llamada al backend.
  //
  // Cuando se implemente el backend (Spring Boot):
  // 1. Crear CategoryService en Angular.
  // 2. Consultar GET /api/categories (o /api/events/{id}/categories).
  // 3. El backend debe retornar las categorías disponibles para el
  //    evento seleccionado, filtrando solo las activas.
  // 4. Reemplazar this.categories por:
  //    this.categoryService.getByEvent(this.selectedEventId()).subscribe(...)
  //
  // Estructura esperada del backend:
  // interface Category {
  //   id: number;
  //   name: string;
  //   description?: string;
  //   price?: number;       // precio adicional por categoría
  //   minPower?: number;    // restricciones técnicas
  //   maxPower?: number;
  // }
  // =====================================================
  categories = [
    { id: 'spl-pro', name: 'SPL Pro' },
    { id: 'spl-amateur', name: 'SPL Amateur' },
    { id: 'sq-pro', name: 'SQ Pro' },
    { id: 'sq-amateur', name: 'SQ Amateur' },
    { id: 'show-shine', name: 'Show & Shine' },
    { id: 'db-pro', name: 'DB Pro' },
    { id: 'db-amateur', name: 'DB Amateur' },
  ];

  // ===== DATOS DEL PARTICIPANTE =====
  participant = signal<Participant>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Perú',
    category: '',
    carModel: '',
    documentType: 'DNI',
    documentNumber: '',
  });

  updateParticipant(field: keyof Participant, value: string) {
    this.participant.update((p) => ({ ...p, [field]: value }));
  }

  // ===== PAGO =====
  cardNumber = signal<string>('');
  cardName = signal<string>('');
  cardExpiry = signal<string>('');
  cardCvc = signal<string>('');

  paymentMethod = signal<'card' | 'yape'>('card');

  // Detecta la red de la tarjeta
  cardBrand = computed(() => {
    const n = this.cardNumber().replace(/\s/g, '');
    if (/^4/.test(n)) return 'visa';
    if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'mastercard';
    if (/^3[47]/.test(n)) return 'amex';
    if (/^(6011|65|64[4-9])/.test(n)) return 'discover';
    return null;
  });

  // Formatea el número con espacios cada 4 dígitos
  onCardNumberInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').slice(0, 16);
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    this.cardNumber.set(value);
  }

  onExpiryInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').slice(0, 4);
    if (value.length >= 3) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    this.cardExpiry.set(value);
  }

  onCvcInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.cardCvc.set(input.value.replace(/\D/g, '').slice(0, 4));
  }

  // ===== ESTADOS =====
  isProcessing = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  registrationCode = signal<string>('');

  // ===== NAVEGACIÓN =====
  canProceed = computed(() => {
    switch (this.currentStep()) {
      case 1:
        return this.selectedEvent() !== null;
      case 2:
        return this.selectedTicket() !== null;
      case 3: {
        const p = this.participant();
        return !!(
          p.firstName &&
          p.lastName &&
          p.email &&
          p.phone &&
          p.documentNumber &&
          p.category
        );
      }
      case 4:
        return this.isValidCard();
      default:
        return false;
    }
  });

  isValidCard(): boolean {
    if (this.paymentMethod() !== 'card') return true;
    const num = this.cardNumber().replace(/\s/g, '');
    return (
      num.length >= 15 &&
      this.cardName().trim().length > 2 &&
      this.cardExpiry().length === 5 &&
      this.cardCvc().length >= 3
    );
  }

  nextStep() {
    this.errorMessage.set('');
    if (!this.canProceed()) {
      this.errorMessage.set('Completa la información requerida para continuar.');
      return;
    }

    // =====================================================
    // 🔐 GATE DE AUTENTICACIÓN (CORREGIDO)
    // =====================================================
    // Solo se activa al pasar del paso 2 → 3 (entradas → datos)
    // Si el usuario ya está logueado, NO se activa.
    // =====================================================
    const goingToStep3 = this.currentStep() === 2; // está en entradas, quiere ir a datos
    if (goingToStep3 && !this.auth.isLoggedIn()) {
      // Guardar snapshot para no perder el wizard
      this.state.save(
        3, // paso al que quiere ir
        this.selectedEventId(),
        this.selectedTicketId(),
        this.quantity(),
      );
      this.router.navigate(['/login'], {
        queryParams: { from: 'checkout', redirect: '/competition/inscription' },
      });
      return;
    }

    if (this.currentStep() < this.totalSteps) {
      this.currentStep.update((s) => s + 1);
      this.state.currentStep.set(this.currentStep());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  backStep() {
    this.errorMessage.set('');
    if (this.currentStep() > 1) {
      this.currentStep.update((s) => s - 1);
      this.state.currentStep.set(this.currentStep());
    }
  }

  goToStep(step: number) {
    if (step < this.currentStep()) {
      this.currentStep.set(step);
      this.state.currentStep.set(step);
    }
  }

  // ===== PROCESAR PAGO =====
  processPayment() {
    if (!this.canProceed()) {
      this.errorMessage.set('Revisa los datos de tu tarjeta.');
      return;
    }

    this.isProcessing.set(true);
    this.errorMessage.set('');

    // TODO: Aquí llamas a tu backend que procesa el pago con Stripe / Mercado Pago / Culqi
    // Ejemplo: this.paymentService.createCheckout(payload).subscribe(...)

    setTimeout(() => {
      this.isProcessing.set(false);

      // Simular éxito
      const code = 'EMMA-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      this.registrationCode.set(code);
      this.currentStep.set(5);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2200);
  }

  // ===== FORMATO =====
  formatPrice(value: number): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('es-PE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  

  resetForm() {
    this.currentStep.set(1);

    this.selectedEventId.set(null);
    this.selectedTicketId.set(null);
    this.quantity.set(1);

    this.participant.set({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      country: 'Perú',
      category: '',
      carModel: '',
      documentType: 'DNI',
      documentNumber: '',
    });

    this.cardNumber.set('');
    this.cardName.set('');
    this.cardExpiry.set('');
    this.cardCvc.set('');

    this.paymentMethod.set('card');

    this.registrationCode.set('');
    this.errorMessage.set('');
    this.successMessage.set('');
  }
}
