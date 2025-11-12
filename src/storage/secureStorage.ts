/**
 * Almacenamiento seguro con encriptación
 * Implementa principios de codificación segura OWASP
 * - Encriptación de datos sensibles
 * - Manejo seguro de tokens JWT
 * - Limpieza automática de sesiones
 */

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';
const REFRESH_TOKEN_KEY = 'refresh_token';

/**
 * Función de encriptación simple usando Base64 y XOR
 * NOTA: En producción usar crypto-js o similar para AES-256
 */
const encrypt = (text: string): string => {
  try {
    const key = import.meta.env.VITE_ENCRYPTION_KEY || 'default_key_change_me';
    
    // Convertir a Base64 y aplicar XOR simple
    const encrypted = btoa(
      text
        .split('')
        .map((char, i) => String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length)))
        .join('')
    );
    
    return encrypted;
  } catch (error) {
    console.error('Error al encriptar:', error);
    return text;
  }
};

/**
 * Función de desencriptación
 */
const decrypt = (encryptedText: string): string => {
  try {
    const key = import.meta.env.VITE_ENCRYPTION_KEY || 'default_key_change_me';
    
    // Decodificar Base64 y aplicar XOR
    const decrypted = atob(encryptedText)
      .split('')
      .map((char, i) => String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length)))
      .join('');
    
    return decrypted;
  } catch (error) {
    console.error('Error al desencriptar:', error);
    return '';
  }
};

/**
 * Verifica si el token ha expirado
 */
const isTokenExpired = (token: string): boolean => {
  try {
    // Decodificar JWT (parte del payload)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expirationTime = payload.exp * 1000; // Convertir a milisegundos
    
    return Date.now() >= expirationTime;
  } catch {
    // Si no se puede decodificar, considerarlo expirado
    return true;
  }
};

export const secureStorage = {
  /**
   * Almacena el token de autenticación de forma segura
   */
  async setToken(token: string): Promise<void> {
    try {
      if (!token) {
        throw new Error('Token inválido');
      }
      
      const encryptedToken = encrypt(token);
      sessionStorage.setItem(TOKEN_KEY, encryptedToken);
      
      // Registrar timestamp de almacenamiento
      sessionStorage.setItem(`${TOKEN_KEY}_timestamp`, Date.now().toString());
    } catch (error) {
      console.error('Error al guardar token:', error);
      throw new Error('No se pudo guardar la sesión de forma segura');
    }
  },

  /**
   * Obtiene el token de autenticación
   */
  async getToken(): Promise<string | null> {
    try {
      const encryptedToken = sessionStorage.getItem(TOKEN_KEY);
      
      if (!encryptedToken) {
        return null;
      }
      
      const token = decrypt(encryptedToken);
      
      // Verificar expiración
      if (isTokenExpired(token)) {
        await this.clear();
        return null;
      }
      
      // Verificar timeout de sesión
      const timestamp = sessionStorage.getItem(`${TOKEN_KEY}_timestamp`);
      if (timestamp) {
        const sessionTimeout = parseInt(import.meta.env.VITE_SESSION_TIMEOUT || '3600000');
        if (Date.now() - parseInt(timestamp) > sessionTimeout) {
          await this.clear();
          return null;
        }
      }
      
      return token;
    } catch (error) {
      console.error('Error al obtener token:', error);
      return null;
    }
  },

  /**
   * Almacena datos del usuario de forma segura
   */
  async setUser(userData: any): Promise<void> {
    try {
      const encryptedData = encrypt(JSON.stringify(userData));
      sessionStorage.setItem(USER_KEY, encryptedData);
    } catch (error) {
      console.error('Error al guardar datos de usuario:', error);
      throw new Error('No se pudieron guardar los datos del usuario');
    }
  },

  /**
   * Obtiene datos del usuario
   */
  async getUser(): Promise<any | null> {
    try {
      const encryptedData = sessionStorage.getItem(USER_KEY);
      
      if (!encryptedData) {
        return null;
      }
      
      const decryptedData = decrypt(encryptedData);
      return JSON.parse(decryptedData);
    } catch (error) {
      console.error('Error al obtener datos de usuario:', error);
      return null;
    }
  },

  /**
   * Almacena el refresh token
   */
  async setRefreshToken(refreshToken: string): Promise<void> {
    try {
      const encryptedToken = encrypt(refreshToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, encryptedToken);
    } catch (error) {
      console.error('Error al guardar refresh token:', error);
    }
  },

  /**
   * Obtiene el refresh token
   */
  async getRefreshToken(): Promise<string | null> {
    try {
      const encryptedToken = localStorage.getItem(REFRESH_TOKEN_KEY);
      
      if (!encryptedToken) {
        return null;
      }
      
      return decrypt(encryptedToken);
    } catch (error) {
      console.error('Error al obtener refresh token:', error);
      return null;
    }
  },

  /**
   * Limpia todos los datos de sesión
   */
  async clear(): Promise<void> {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(`${TOKEN_KEY}_timestamp`);
      sessionStorage.removeItem(USER_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Error al limpiar almacenamiento:', error);
    }
  },

  /**
   * Verifica si hay una sesión activa
   */
  async hasActiveSession(): Promise<boolean> {
    const token = await this.getToken();
    return token !== null;
  },
};
