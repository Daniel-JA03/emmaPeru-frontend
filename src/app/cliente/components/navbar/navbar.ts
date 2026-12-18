import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { ToastrService } from '@openng/ngx-toastr';
import Swal from 'sweetalert2';

interface MenuItem {
  label: string;
  route?: string;
  children?: { label: string; route: string }[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  mobileMenuOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  menuItems: MenuItem[] = [
    {
      label: 'Acerca de EMMAPERU',
      children: [
        { label: 'Sobre nosotros', route: '/about/sobre-nosotros' },
        { label: 'Quién es', route: '/about/quien-es' },
        { label: 'Contacto', route: '/about/contacto' },
      ],
    },
    {
      label: 'Competencia',
      children: [
        { label: 'Reglamento de la competición 2026', route: '/competition/rules' },
        { label: 'Calendario de eventos', route: '/competition/calendar' },
        { label: 'Listas de resultados', route: '/competition/resultlists' },
        { label: 'Informes de eventos', route: '/competition/eventreports' },
        { label: 'Inscripción', route: '/competition/inscription' },
      ],
    },
    { label: 'Noticias', route: '/news' },
    { label: 'Patrocinadores', route: '/sponsors' },
    { label: 'Sección de miembros', route: '/members' },
  ];

  constructor(
    public auth: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}


  toggleMobileMenu() {
    this.mobileMenuOpen.update((val) => !val);
  }

  toggleDropdown(label: string) {
    this.activeDropdown.update((current) => (current === label ? null : label));
  }

  closeMenus() {
    this.mobileMenuOpen.set(false);
    this.activeDropdown.set(null);
  }

  logout() {
    Swal.fire({
      title: '¿Cerrar sesión?',
      text: 'Tendrás que iniciar sesión nuevamente para acceder a tu cuenta.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#0067a5',
      cancelButtonColor: '#71717a',
    }).then((result) => {
      if (result.isConfirmed) {
        this.auth.logout();
        this.toastr.info('Sesión cerrada correctamente', 'Hasta pronto');
        this.router.navigate(['/']);
        this.closeMenus();
      }
    });
  }
}
