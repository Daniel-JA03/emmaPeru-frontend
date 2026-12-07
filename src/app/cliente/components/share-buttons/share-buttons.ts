import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-share-buttons',
  styleUrl: './share-buttons.scss',
  templateUrl: './share-buttons.html',
})
export class ShareButtons {
  @Input() shareTitle: string = '';
  @Input() shareUrl: string = '';

  // ID de la sección que se desea imprimir
  @Input() printTargetId: string = '';


  printSection() {
    if (typeof window === 'undefined') return;

    // Si no se especifica una sección, conserva la impresión general
    if (!this.printTargetId) {
      window.print();
      return;
    }

    const target = document.getElementById(this.printTargetId);

    if (!target) {
      console.error(
        `No se encontró la sección de impresión: ${this.printTargetId}`
      );
      return;
    }

    // Activamos los estilos exclusivos de impresión
    document.body.classList.add('printing-section');
    target.classList.add('print-target');

    // Restauramos la página al cerrar el diálogo de impresión
    const cleanup = () => {
      document.body.classList.remove('printing-section');
      target.classList.remove('print-target');
    };

    window.addEventListener('afterprint', cleanup, { once: true });

    window.print();
  }

  private openShareWindow(url: string, width = 600, height = 500) {
    // Verificación de seguridad por si window no está disponible
    if (typeof window !== 'undefined') {
      const left = (screen.width - width) / 2;
      const top = (screen.height - height) / 2;
      window.open(url, '_blank', `width=${width},height=${height},top=${top},left=${left}`);
    }
  }

  shareFacebook() {
    this.openShareWindow(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.shareUrl)}`, 600, 400);
  }

  shareLinkedIn() {
    this.openShareWindow(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.shareUrl)}`, 600, 500);
  }

  shareX() {
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(this.shareUrl)}&text=${encodeURIComponent(this.shareTitle)}`;
    this.openShareWindow(url, 600, 400);
  }

}
