import { Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';

export interface LoginResponse {
  token: string;
  usuarioId: number;
  username: string;
  email: string;
  roles: string[];
  expirateAt: number;
}


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // =====================================================
  // 🔌 BACKEND FUTURO
  // =====================================================
  // TODO: Inyectar HttpClient y crear:
  //   login(data) → POST /api/auth/login
  //   register(data) → POST /api/auth/register
  //   logout() → POST /api/auth/logout (si el backend invalida el token)
  //
  // MIENTRAS TANTO: la sesión se lee de localStorage,
  // que es lo que guarda el componente Login.
  // =====================================================

  private readonly TOKEN_KEY = 'token';
  private readonly USUARIO_ID_KEY = 'usuarioId';
  private readonly USERNAME_KEY = 'username';
  private readonly EMAIL_KEY = 'email';
  private readonly ROLES_KEY = 'roles';
  private readonly EXPIRE_KEY = 'expirateAt';

  // Signal global → el navbar puede suscribirse para reaccionar
  isLoggedIn = signal<boolean>(this.checkSession());

  // Subject para notificar logout a otros componentes (navbar, carrito, etc.)
  private logoutSubject = new Subject<void>();
  logout$ = this.logoutSubject.asObservable();

  /** ¿Hay una sesión válida (token + sin expirar)? */
  private checkSession(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const exp = Number(localStorage.getItem(this.EXPIRE_KEY) ?? 0);
    if (!token) return false;
    if (exp && Date.now() > exp) {
      this.clearSession(); // token vencido → limpiar
      return false;
    }
    return true;
  }

  /** Actualiza el estado tras un login exitoso */
  onLogin(): void {
    this.isLoggedIn.set(true);
  }

  /** Limpia todo y actualiza el estado */
  logout(): void {
    this.clearSession();
    this.isLoggedIn.set(false);
    this.logoutSubject.next(); // notifica al navbar/carrito
  }

  private clearSession(): void {
    [
      this.TOKEN_KEY,
      this.USUARIO_ID_KEY,
      this.USERNAME_KEY,
      this.EMAIL_KEY,
      this.ROLES_KEY,
      this.EXPIRE_KEY,
    ].forEach((k) => localStorage.removeItem(k));
  }

  // =====================================================
  // * 👤 GETTERS (los que faltaban y usa el navbar)
  // =====================================================

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUserId(): string | null {
    return localStorage.getItem(this.USUARIO_ID_KEY);
  }

  getUsername(): string | null {
    return localStorage.getItem(this.USERNAME_KEY);
  }

  getEmail(): string | null {
    return localStorage.getItem(this.EMAIL_KEY);
  }

  getRoles(): string[] {
    try {
      return JSON.parse(localStorage.getItem(this.ROLES_KEY) ?? '[]');
    } catch {
      return [];
    }
  }

  /** ¿Tiene un rol específico? */
  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  /** ¿Es administrador? */
  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  /** ¿Es usuario normal? */
  isUser(): boolean {
    return this.hasRole('USER');
  }

  /** Alias para usar en templates (más descriptivo) */
  isAuthenticated(): boolean {
    return this.checkSession();
  }

}
