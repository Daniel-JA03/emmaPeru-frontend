import { Component, computed, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
import Swal from 'sweetalert2';
import { AuthService } from '../services/auth.service';
import { Inscription } from '../../cliente/pages/competition/inscription/inscription';
import { RegistrationStateService } from '../services/registration-state.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login implements OnInit, OnDestroy {
  // =====================================================
  // * 🔌 BACKEND FUTURO (Spring Boot)
  // =====================================================
  // TODO: Crear AuthService en src/app/services/auth.service.ts

  // TODO: Implementar login mediante:
  // this.authService.login({ email, password, rememberMe })
  // * Endpoint: POST /api/auth/login

  // * Respuesta esperada del backend:
  // {
  //   token: string,
  //   usuarioId: number,
  //   username: string,
  //   email: string,
  //   roles: string[],       // ['ADMIN'] | ['USER']
  //   expiresAt: number     // timestamp
  // }

  // TODO: Guardar la sesión (ver saveSession).
  // TODO: Adaptar el navbar para consultar el estado de sesión.

  // ! TEMPORAL: Actualmente se utiliza DEMO_USERS para simular el login.
  // TODO: Eliminar DEMO_USERS al conectar el backend.

  // =====================================================

  // =====================================================
  // ! CREDENCIALES DEMO (SOLO DESARROLLO)
  // =====================================================
  private readonly DEMO_USERS = [
    { email: 'admin@emmanet.com', password: '123456', username: 'Admin', roles: ['ADMIN'] },
    { email: 'demo@emmanet.com', password: '123456', username: 'Wilmer', roles: ['USER'] },
  ];

  // ===== CAMPOS =====
  email = signal<string>('');
  password = signal<string>('');
  showPassword = signal<boolean>(false);
  rememberMe = signal<boolean>(false);

  // ===== ESTADOS =====
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');
  touched = signal<boolean>(false);

  //* ===== INTENTOS / BLOQUEO (como tu login anterior) =====
  readonly maxAttempts = 3;
  attemptsLeft = signal<number>(this.maxAttempts);
  isLocked = signal<boolean>(false);
  lockSeconds = signal<number>(0);
  private lockTimer: ReturnType<typeof setInterval> | null = null;

  //* ===== MODO CONTEXUAL =====
  // true  → viene del wizard de inscripción (muestra "Volver a la selección")
  // false → login normal (navbar / URL directa)
  fromCheckout = signal<boolean>(false);
  returnUrl = signal<string>('/');

  // ===== VALIDACIÓN =====
  emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email()));
  passwordValid = computed(() => this.password().length >= 6);
  formValid = computed(() => this.emailValid() && this.passwordValid());

  //* Banner de intentos: aparece tras el primer fallo
  showAttemptsBanner = computed(() => this.attemptsLeft() < this.maxAttempts && !this.isLocked());
  //* Si queda 1 intento → alerta especial
  isLastAttempt = computed(() => this.attemptsLeft() === 1);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private auth: AuthService,
    private state: RegistrationStateService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.fromCheckout.set(params['from'] === 'checkout');
      this.returnUrl.set(params['redirect'] || (this.fromCheckout() ? '/competition/inscription' : '/'));
    });
  }

  ngOnDestroy(): void {
    if (this.lockTimer) clearInterval(this.lockTimer);
  }

  togglePassword() {
    this.showPassword.update((v) => !v);
  }

  login() {
    //* No permitir si está bloqueado o ya procesando
    if (this.isLoading() || this.isLocked()) return;

    this.touched.set(true);
    this.errorMessage.set('');

    // Validación de formulario
    if (!this.formValid()) {
      this.errorMessage.set(
        !this.emailValid()
          ? 'Ingresa un correo electrónico válido.'
          : 'La contraseña debe tener al menos 6 caracteres.',
      );
      return;
    }

    this.isLoading.set(true);

    // =====================================================
    // TODO: 🔌 CON BACKEND REAL (descomentar y borrar la simulación)
    // =====================================================
    // const credentials = {
    //   email: this.email(),
    //   password: this.password(),
    //   rememberMe: this.rememberMe(),
    // };
    //
    // this.authService.login(credentials).subscribe({
    //   next: (response) => this.handleSuccess(response),
    //   error: (err) => this.handleError(err),
    // });
    // =====================================================

    // ! ----- SIMULACIÓN (solo para que funcione la idea) -----
    setTimeout(() => {
      this.isLoading.set(false);

      const user = this.DEMO_USERS.find(
        (u) => u.email === this.email().toLowerCase() && u.password === this.password(),
      );

      if (user) {
        this.handleSuccess({
          token: 'demo-jwt-' + Date.now(),
          usuarioId: user.roles.includes('ADMIN') ? 1 : 2,
          username: user.username,
          email: user.email,
          roles: user.roles,
          expirateAt: Date.now() + 1000 * 60 * 60, // 1h
        });
      } else {
        // Simulamos el 401/423 del backend con mensaje de intentos
        const remaining = this.attemptsLeft() - 1;
        this.handleError({
          status: remaining <= 0 ? 423 : 401,
          error:
            remaining > 0
              ? `Credenciales incorrectas. Le quedan ${remaining} intento(s).`
              : 'Cuenta bloqueada por demasiados intentos fallidos.',
        });
      }
    }, 1200);
  }

  // ===== ÉXITO =====
  private handleSuccess(response: any) {
    this.attemptsLeft.set(this.maxAttempts); // limpiar intentos
    this.errorMessage.set('');
    this.saveSession(response);

    // !👈 AVISAR al AuthService global (para el navbar y el gate del wizard)
    this.auth.onLogin();

    // 🔌 Si tuvieras un servicio de estado (ej. UsuarioService / CarritoService):
    // this.usuarioService.onLogin(response);

    const roles: string[] = response.roles || [];

    if (roles.includes('ADMIN')) {
      this.toastr.success('Bienvenido Administrador', 'Éxito');
      this.router.navigate(['/']);
    } else if (roles.includes('USER')) {
      this.toastr.success(`Bienvenido ${response.username}`, 'Éxito');

      // ✅ FIX #1: Si vino del wizard, forzar navegación a /inscription
      //    (sin depender del signal returnUrl que puede llegar vacío)
      if (this.fromCheckout()) {
        this.router.navigate(['/competition/inscription']);
      } else {
        this.router.navigate([this.returnUrl() || '/']);
      }
    } else {
      this.toastr.warning('Rol no reconocido');
    }
  }

  // ===== ERROR =====
  private handleError(error: any) {
    console.error('Error al iniciar sesión', error);

    let mensaje = 'Credenciales incorrectas';
    let icon: 'error' | 'warning' = 'error';

    // 🔥 BLOQUEO (status 423 del backend)
    if (error.status === 423) {
      icon = 'warning';
      // LIMPIAR intentos porque ya está bloqueado
      this.attemptsLeft.set(0);
    }

    if (error.status === 401) {
      icon = 'error';
    }

    // MENSAJE DEL BACKEND
    if (error?.error) {
      if (typeof error.error === 'string') {
        mensaje = error.error;
      } else if (error.error.message) {
        mensaje = error.error.message;
      }
    }

    // EXTRAER INTENTOS (regex igual que tu login anterior)
    const match = mensaje.match(/\d+/);
    if (match) {
      this.attemptsLeft.set(Number(match[0]));

      // ALERTA SI QUEDA 1 INTENTO
      if (this.attemptsLeft() === 1) {
        this.toastr.error('Último intento antes del bloqueo', '⚠️ Atención');
      }
    }

    // Si no hay bloqueo, mostrar Swal
    if (error.status !== 423) {
      Swal.fire({
        title: 'ERROR AL INICIAR SESIÓN',
        text: mensaje,
        icon: icon,
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#0067a5',
      });
    } else {
      // 423 → activar bloqueo con countdown
      this.startLock(30);
    }
  }

  // ===== BLOQUEO CON COUNTDOWN =====
  private startLock(seconds: number) {
    this.isLocked.set(true);
    this.lockSeconds.set(seconds);
    this.errorMessage.set('');

    this.lockTimer = setInterval(() => {
      this.lockSeconds.update((s) => {
        if (s <= 1) {
          if (this.lockTimer) clearInterval(this.lockTimer);
          this.lockTimer = null;
          this.isLocked.set(false);
          this.attemptsLeft.set(this.maxAttempts); // reset al desbloquear
          this.toastr.info('Cuenta desbloqueada. Puedes intentar de nuevo.', 'Desbloqueo');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  }

  // ===== GUARDAR SESIÓN (localStorage) =====
  private saveSession(r: any) {
    localStorage.setItem('token', r.token);
    localStorage.setItem('usuarioId', String(r.usuarioId));
    localStorage.setItem('username', r.username);
    localStorage.setItem('email', r.email);
    localStorage.setItem('roles', JSON.stringify(r.roles));
    localStorage.setItem('expirateAt', String(r.expirateAt));
  }

  // ===== NAVEGACIÓN =====
  goBack() {
    // ✅ FIX #2: Limpiar el estado guardado para que el wizard
    //    vuelva limpio al paso 2 (entrada seleccionada)
    this.state.reset();
    this.router.navigate(['/competition/inscription']);
  }

  goToRegister() {
    const params = this.fromCheckout() ? { from: 'checkout' } : {};
    this.router.navigate(['/register'], { queryParams: params });
  }

  forgotPassword() {
    // TODO: modal de recuperación o ruta /forgot-password
    this.toastr.info('Función en desarrollo', 'Recuperar contraseña');
  }
}
