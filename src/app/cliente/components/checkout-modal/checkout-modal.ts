import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventData } from '../event-card/event-card';
import { CommonModule } from '@angular/common';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  dni: string;
  category: string;
  acceptTerms: boolean;
}

type PaymentMethod = 'card' | 'yape' | 'plin';

@Component({
  selector: 'app-checkout-modal',
  standalone: true,
  imports: [FormsModule, CommonModule],
  styleUrl: './checkout-modal.scss',
  templateUrl: './checkout-modal.html',
})
export class CheckoutModal {
  @Input({ required: true }) event!: EventData;
  @Output() close = new EventEmitter<void>();
  @Output() paymentSuccess = new EventEmitter<CheckoutForm>();

  // Pasos del checkout
  step = signal<'form' | 'payment' | 'success'>('form');

  // Método de pago
  paymentMethod = signal<PaymentMethod>('card');

  // Formulario
  form = signal<CheckoutForm>({
    fullName: '',
    email: '',
    phone: '',
    dni: '',
    category: 'General',
    acceptTerms: false,
  });

  isProcessing = signal<boolean>(false);
  errorMessage = signal<string>('');

  get formattedPrice(): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: this.event.currency,
      minimumFractionDigits: 0,
    }).format(this.event.price);
  }

  get igv(): number {
    return this.event.price * 0.18;
  }

  get total(): number {
    return this.event.price + this.igv;
  }

  get formattedTotal(): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: this.event.currency,
      minimumFractionDigits: 2,
    }).format(this.total);
  }

  selectPayment(method: PaymentMethod) {
    this.paymentMethod.set(method);
  }

  goToPayment() {
    const f = this.form();
    if (!f.fullName || !f.email || !f.phone || !f.dni) {
      this.errorMessage.set('Por favor, completa todos los campos obligatorios.');
      return;
    }
    if (!f.acceptTerms) {
      this.errorMessage.set('Debes aceptar los términos y condiciones.');
      return;
    }
    this.errorMessage.set('');
    this.step.set('payment');
  }

  goBack() {
    this.step.set('form');
    this.errorMessage.set('');
  }

  async processPayment() {
    this.isProcessing.set(true);
    this.errorMessage.set('');

    // =====================================================
    // 🔌 INTEGRACIÓN CON PASARELA DE PAGO
    // =====================================================
    // Aquí conectas con tu pasarela real. Ejemplos:
    //
    // 1. STRIPE:
    //    const stripe = await loadStripe('pk_test_...');
    //    const { error } = await stripe.redirectToCheckout({ sessionId });
    //
    // 2. CULQI (Perú):
    //    Culqi.createToken(); // genera token de tarjeta
    //    this.http.post('/api/charges', { token, amount: this.total }).subscribe(...)
    //
    // 3. MERCADO PAGO:
    //    const preference = await this.mpService.createPreference({...});
    //    window.location.href = preference.init_point;
    //
    // 4. NIUBIZ / IZIPAY:
    //    Formulario embebido con tokenización de tarjeta
    // =====================================================

    // Simulación de pago (2 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simular éxito (en producción, esto viene del callback de la pasarela)
    const success = Math.random() > 0.1; // 90% éxito simulado

    this.isProcessing.set(false);

    if (success) {
      this.step.set('success');
      this.paymentSuccess.emit(this.form());
    } else {
      this.errorMessage.set('Pago rechazado. Verifica los datos de tu tarjeta e intenta de nuevo.');
    }
  }

  closeModal() {
    this.close.emit();
  }
}
