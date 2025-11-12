/**
 * Servicio de Autenticación con JWT
 * Implementa principios de codificación segura OWASP:
 * - Autenticación segura con tokens JWT
 * - Manejo de errores apropiado
 * - Comunicación HTTPS
 * - Validación de entradas
 */

import api from './apiClients';
import { secureStorage } from '../storage/secureStorage';
import { validateEmail, validatePassword } from '../utils/validators';

// Interfaces para tipado seguro
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  refreshToken?: string;
  user?: User;
  message?: string;
}

export interface User {
  id: number | string;
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt?: string;
}

/**
 * Servicio de autenticación principal
 */
class AuthService {
  /**
   * Inicia sesión de usuario
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // Validar entradas ANTES de enviar
      const emailValidation = validateEmail(credentials.email);
      if (!emailValidation.valid) {
        return {
          success: false,
          message: emailValidation.error,
        };
      }

      const passwordValidation = validatePassword(credentials.password);
      if (!passwordValidation.valid) {
        return {
          success: false,
          message: passwordValidation.error,
        };
      }

      // Realizar solicitud de login (HTTPS obligatorio en producción)
      const response = await api.post('/auth/login', {
        email: credentials.email,
        password: credentials.password,
      });

      const { token, refreshToken, user } = response.data;

      // Almacenar tokens de forma segura
      if (token) {
        await secureStorage.setToken(token);
      }

      if (refreshToken) {
        await secureStorage.setRefreshToken(refreshToken);
      }

      if (user) {
        await secureStorage.setUser(user);
      }

      return {
        success: true,
        token,
        refreshToken,
        user,
        message: 'Inicio de sesión exitoso',
      };
    } catch (error: any) {
      // Manejo seguro de errores sin exponer información sensible
      const errorMessage = this.handleAuthError(error);
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  /**
   * Registra un nuevo usuario
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      // Validar todas las entradas
      const emailValidation = validateEmail(data.email);
      if (!emailValidation.valid) {
        return {
          success: false,
          message: emailValidation.error,
        };
      }

      const passwordValidation = validatePassword(data.password);
      if (!passwordValidation.valid) {
        return {
          success: false,
          message: passwordValidation.error,
        };
      }

      // Realizar solicitud de registro
      const response = await api.post('/auth/register', data);

      const { token, refreshToken, user } = response.data;

      // Almacenar tokens si el registro fue exitoso
      if (token) {
        await secureStorage.setToken(token);
      }

      if (refreshToken) {
        await secureStorage.setRefreshToken(refreshToken);
      }

      if (user) {
        await secureStorage.setUser(user);
      }

      return {
        success: true,
        token,
        refreshToken,
        user,
        message: 'Registro exitoso',
      };
    } catch (error: any) {
      const errorMessage = this.handleAuthError(error);
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  /**
   * Cierra la sesión del usuario
   */
  async logout(): Promise<void> {
    try {
      // Intentar notificar al servidor (opcional)
      try {
        await api.post('/auth/logout');
      } catch {
        // Ignorar errores del servidor en logout
      }

      // Limpiar almacenamiento local
      await secureStorage.clear();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      // Asegurarse de limpiar aunque haya error
      await secureStorage.clear();
    }
  }

  /**
   * Refresca el token de acceso
   */
  async refreshToken(): Promise<boolean> {
    try {
      const refreshToken = await secureStorage.getRefreshToken();

      if (!refreshToken) {
        return false;
      }

      const response = await api.post('/auth/refresh', {
        refreshToken,
      });

      const { token } = response.data;

      if (token) {
        await secureStorage.setToken(token);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      await secureStorage.clear();
      return false;
    }
  }

  /**
   * Obtiene el usuario actual
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      // Primero intentar obtener de storage
      const cachedUser = await secureStorage.getUser();
      if (cachedUser) {
        return cachedUser;
      }

      // Si no hay cache, obtener del servidor
      const response = await api.get('/auth/me');
      const user = response.data;

      // Guardar en cache
      await secureStorage.setUser(user);

      return user;
    } catch (error) {
      console.error('Error al obtener usuario actual:', error);
      return null;
    }
  }

  /**
   * Verifica si el usuario está autenticado
   */
  async isAuthenticated(): Promise<boolean> {
    return await secureStorage.hasActiveSession();
  }

  /**
   * Cambia la contraseña del usuario
   */
  async changePassword(oldPassword: string, newPassword: string): Promise<AuthResponse> {
    try {
      // Validar nueva contraseña
      const validation = validatePassword(newPassword);
      if (!validation.valid) {
        return {
          success: false,
          message: validation.error,
        };
      }

      // Verificar que la nueva contraseña sea diferente
      if (oldPassword === newPassword) {
        return {
          success: false,
          message: 'La nueva contraseña debe ser diferente a la actual',
        };
      }

      const response = await api.post('/auth/change-password', {
        oldPassword,
        newPassword,
      });

      return {
        success: true,
        message: response.data.message || 'Contraseña cambiada exitosamente',
      };
    } catch (error: any) {
      const errorMessage = this.handleAuthError(error);
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  /**
   * Solicita recuperación de contraseña
   */
  async requestPasswordReset(email: string): Promise<AuthResponse> {
    try {
      const validation = validateEmail(email);
      if (!validation.valid) {
        return {
          success: false,
          message: validation.error,
        };
      }

      const response = await api.post('/auth/forgot-password', { email });

      return {
        success: true,
        message: response.data.message || 'Se ha enviado un correo de recuperación',
      };
    } catch (error: any) {
      const errorMessage = this.handleAuthError(error);
      return {
        success: false,
        message: errorMessage,
      };
    }
  }

  /**
   * Maneja errores de autenticación de forma segura
   * No expone información sensible del sistema
   */
  private handleAuthError(error: any): string {
    if (error.status) {
      switch (error.status) {
        case 400:
          return error.message || 'Datos de entrada inválidos';
        case 401:
          return 'Credenciales incorrectas';
        case 403:
          return 'Acceso denegado';
        case 404:
          return 'Usuario no encontrado';
        case 409:
          return 'El usuario ya existe';
        case 429:
          return 'Demasiados intentos. Intenta más tarde';
        case 500:
        case 502:
        case 503:
          return 'Error del servidor. Intenta más tarde';
        default:
          return 'Error de autenticación';
      }
    }

    if (error.message) {
      return error.message;
    }

    return 'Error de conexión. Verifica tu conexión a internet';
  }
}

// Exportar instancia única (Singleton)
export const authService = new AuthService();
export default authService;

