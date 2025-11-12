/**
 * Validadores con principios de codificación segura
 * Implementa validación de entradas según OWASP
 */

import DOMPurify from 'dompurify';

/**
 * Valida formato de correo electrónico
 * Previene inyecciones y formato inválido
 */
export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: 'El correo electrónico es requerido' };
  }

  // Sanitizar entrada
  const sanitizedEmail = DOMPurify.sanitize(email.trim());

  // Validación de longitud
  if (sanitizedEmail.length > 254) {
    return { valid: false, error: 'El correo electrónico es demasiado largo' };
  }

  // Expresión regular según RFC 5322 (simplificada pero segura)
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(sanitizedEmail)) {
    return { valid: false, error: 'Formato de correo electrónico inválido' };
  }

  return { valid: true };
};

/**
 * Valida fortaleza de contraseña
 * Implementa requisitos de seguridad OWASP
 */
export const validatePassword = (password: string): { valid: boolean; error?: string } => {
  if (!password) {
    return { valid: false, error: 'La contraseña es requerida' };
  }

  // Longitud mínima
  if (password.length < 8) {
    return { valid: false, error: 'La contraseña debe tener al menos 8 caracteres' };
  }

  // Longitud máxima (prevenir ataques DoS)
  if (password.length > 128) {
    return { valid: false, error: 'La contraseña es demasiado larga' };
  }

  // Verificar complejidad
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const complexityCount = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;

  if (complexityCount < 3) {
    return {
      valid: false,
      error: 'La contraseña debe contener al menos 3 de: mayúsculas, minúsculas, números, caracteres especiales',
    };
  }

  // Verificar contraseñas comunes (lista simplificada)
  const commonPasswords = ['password', '12345678', 'qwerty', 'abc123', 'password1'];
  if (commonPasswords.includes(password.toLowerCase())) {
    return { valid: false, error: 'La contraseña es demasiado común' };
  }

  return { valid: true };
};

/**
 * Valida nombre de usuario
 * Previene inyecciones XSS y SQL
 */
export const validateUsername = (username: string): { valid: boolean; error?: string } => {
  if (!username || username.trim().length === 0) {
    return { valid: false, error: 'El nombre de usuario es requerido' };
  }

  // Sanitizar entrada
  const sanitizedUsername = DOMPurify.sanitize(username.trim());

  // Validación de longitud
  if (sanitizedUsername.length < 3) {
    return { valid: false, error: 'El nombre de usuario debe tener al menos 3 caracteres' };
  }

  if (sanitizedUsername.length > 50) {
    return { valid: false, error: 'El nombre de usuario es demasiado largo' };
  }

  // Solo caracteres alfanuméricos, guiones y guiones bajos
  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(sanitizedUsername)) {
    return { valid: false, error: 'El nombre de usuario solo puede contener letras, números, guiones y guiones bajos' };
  }

  return { valid: true };
};

/**
 * Sanitiza texto general
 * Previene inyecciones XSS
 */
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  return DOMPurify.sanitize(input.trim());
};

/**
 * Valida número de teléfono
 */
export const validatePhone = (phone: string): { valid: boolean; error?: string } => {
  if (!phone || phone.trim().length === 0) {
    return { valid: false, error: 'El teléfono es requerido' };
  }

  const sanitizedPhone = phone.trim().replace(/\s/g, '');

  // Formato de teléfono internacional o local
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;

  if (!phoneRegex.test(sanitizedPhone)) {
    return { valid: false, error: 'Formato de teléfono inválido' };
  }

  return { valid: true };
};

/**
 * Valida URL
 * Previene inyecciones de URL maliciosas
 */
export const validateURL = (url: string): { valid: boolean; error?: string } => {
  if (!url || url.trim().length === 0) {
    return { valid: false, error: 'La URL es requerida' };
  }

  try {
    const urlObj = new URL(url);
    
    // Solo permitir HTTPS en producción
    if (import.meta.env.VITE_ENV === 'production' && urlObj.protocol !== 'https:') {
      return { valid: false, error: 'Solo se permiten URLs HTTPS' };
    }

    return { valid: true };
  } catch {
    return { valid: false, error: 'URL inválida' };
  }
};

/**
 * Valida longitud de texto
 */
export const validateTextLength = (
  text: string,
  minLength: number,
  maxLength: number
): { valid: boolean; error?: string } => {
  if (!text) {
    return { valid: false, error: 'El texto es requerido' };
  }

  const sanitizedText = sanitizeInput(text);

  if (sanitizedText.length < minLength) {
    return { valid: false, error: `El texto debe tener al menos ${minLength} caracteres` };
  }

  if (sanitizedText.length > maxLength) {
    return { valid: false, error: `El texto no puede exceder ${maxLength} caracteres` };
  }

  return { valid: true };
};

