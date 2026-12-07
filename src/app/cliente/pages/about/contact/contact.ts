import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShareButtons } from '../../../components/share-buttons/share-buttons';

interface Office {
  name: string;
  type: string;
  contactPerson: string;
  address: string;
  city: string;
  workPhone?: string;
  cellPhone?: string;
  email: string;
}

@Component({
  standalone: true,
  imports: [ShareButtons, FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  currentUrl = window.location.href;

  // ========== OFICINA ÚNICA: EMMA PERÚ ==========
  offices: Office[] = [
    {
      name: 'EMMA Perú',
      type: 'Oficina Central',
      contactPerson: 'Wilmer Flores Avilez',
      address: 'Prol. Sánchez Carrión Mz B Lote 12 Urb. Los Portales',
      city: 'Trujillo, La Libertad, Perú',
      workPhone: '+51 937 006 907',
      cellPhone: '+51 992 710 604',
      email: 'cris2293@gmail.com',
    },
  ];

  // ========== FORMULARIO ==========
  formData = signal({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  isSubmitting = signal<boolean>(false);
  successMessage = signal<string>('');
  errorMessage = signal<string>('');

  onFormSubmit() {
    const { name, email, message } = this.formData();

    if (!name || !email || !message) {
      this.errorMessage.set('Por favor, completa todos los campos obligatorios.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.errorMessage.set('Por favor, ingresa un email válido.');
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    // TODO: Aquí conectar con el backend
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.successMessage.set('¡Mensaje enviado con éxito! Te contactaremos pronto.');
      this.formData.set({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => this.successMessage.set(''), 5000);
    }, 1500);
  }

  generalEmail = 'cris2293@gmail.com';
  generalPhone = '+51 992 710 604';
}