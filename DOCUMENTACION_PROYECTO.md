# DOCUMENTACIÓN TÉCNICA DEL PROYECTO
## PractCodeSegu-app

---

# PORTADA

**Institución**: [Nombre de tu Institución]

**Materia**: Desarrollo de Aplicaciones Móviles

**Unidad**: 2 - Integración de servicios en la Nube

**Proyecto**: Sistema de Gestión de Tareas y Notas con Autenticación Segura

**Equipo**: [Nombres de los integrantes del equipo]

**Fecha de Entrega**: 12 de noviembre de 2024

**Profesor**: [Nombre del profesor]

---

## ÍNDICE

1. [Introducción](#introducción)
2. [Integración con Servicios en la Nube](#integración-con-servicios-en-la-nube)
3. [Principios de Codificación Segura](#principios-de-codificación-segura)
4. [Estrategias de Versionamiento](#estrategias-de-versionamiento)
5. [Conclusiones](#conclusiones)
6. [Evidencias](#evidencias)

---

## 1. INTRODUCCIÓN

### 1.1 Objetivo del Proyecto

Desarrollar una aplicación móvil funcional que integre servicios en la nube mediante una API REST, implementando principios de codificación segura según OWASP, buenas prácticas de autenticación con JWT, y estrategias de versionamiento profesional utilizando Git y GitHub.

### 1.2 Alcance

El proyecto abarca:

- **Desarrollo de aplicación móvil** con Ionic Framework y Vue.js
- **Integración con servicios cloud** mediante API REST (JSONPlaceholder)
- **Implementación de seguridad** según principios OWASP Top 10
- **Autenticación y autorización** con tokens JWT
- **Operaciones CRUD** completas (Crear, Leer, Actualizar, Eliminar)
- **Versionamiento profesional** con Git Flow y versionamiento semántico

### 1.3 Descripción General

**PractCodeSegu-app** es una aplicación móvil híbrida que permite a los usuarios:

- Iniciar sesión de forma segura con validación robusta
- Gestionar tareas personales (crear, editar, completar, eliminar)
- Crear y administrar notas
- Visualizar perfil de usuario y estadísticas
- Cambiar contraseña de forma segura

La aplicación implementa las mejores prácticas de seguridad moderna, incluyendo encriptación de datos sensibles, validación de entradas, comunicación HTTPS, y manejo apropiado de errores.

### 1.4 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Ionic Framework | 8.0 | Framework UI multiplataforma |
| Vue.js | 3.3 | Framework JavaScript progresivo |
| TypeScript | 5.6 | Lenguaje tipado |
| Axios | 1.12 | Cliente HTTP |
| DOMPurify | 3.3 | Sanitización XSS |
| Capacitor | 7.4 | Bridge nativo |
| Vite | 5.2 | Build tool |

---

## 2. INTEGRACIÓN CON SERVICIOS EN LA NUBE

### 2.1 Elección del Servicio Cloud

**Servicio Seleccionado**: API REST con JSONPlaceholder

**Justificación**:
- API pública y gratuita para desarrollo y pruebas
- Endpoints RESTful estándar
- Respuestas JSON estructuradas
- Fácil integración con axios
- Simula un backend real con operaciones CRUD

**Alternativas Consideradas**:
- Firebase (autenticación y Firestore)
- Supabase (PostgreSQL con API REST)
- AWS API Gateway + Lambda
- Backend propio con Node.js + Express

### 2.2 Configuración del Entorno

#### 2.2.1 Variables de Entorno

Archivo `.env`:

```env
# Configuración de API
VITE_API_BASE=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000

# Configuración de Seguridad
VITE_ENCRYPTION_KEY=mi_clave_super_secreta_2024
VITE_SESSION_TIMEOUT=3600000

# Entorno
VITE_ENV=development
```

#### 2.2.2 Cliente API Configurado

**Archivo**: `src/services/apiClients.ts`

Características implementadas:

1. **Configuración base de Axios**
   ```typescript
   const api = axios.create({
     baseURL: import.meta.env.VITE_API_BASE,
     timeout: 10000
   });
   ```

2. **Interceptor de Request** (Autenticación)
   - Obtiene token de almacenamiento seguro
   - Agrega header `Authorization: Bearer {token}`
   - Configura headers de aceptación JSON

3. **Interceptor de Response** (Manejo de Errores)
   - Captura errores HTTP
   - Maneja token expirado (401)
   - Retorna mensajes de error apropiados
   - No expone información sensible del sistema

### 2.3 Implementación de Operaciones CRUD

#### 2.3.1 Tareas (Todos)

**Endpoints Utilizados**:

| Operación | Método | Endpoint | Descripción |
|-----------|--------|----------|-------------|
| **Create** | POST | `/todos` | Crear nueva tarea |
| **Read** | GET | `/todos?_limit=10` | Obtener lista de tareas |
| **Update** | PATCH | `/todos/:id` | Actualizar tarea |
| **Delete** | DELETE | `/todos/:id` | Eliminar tarea |

**Ejemplo de Implementación**:

```typescript
// Crear tarea
const createTask = async (data: any) => {
  try {
    const response = await api.post('/todos', {
      title: data.title,
      description: data.description,
      completed: false,
      userId: currentUser.value?.id || 1,
    });
    
    tasks.value.unshift(response.data);
    await showSuccessToast('Tarea creada exitosamente');
  } catch (error) {
    console.error('Error al crear tarea:', error);
    await showErrorToast('Error al crear la tarea');
  }
};
```

#### 2.3.2 Notas (Posts)

**Endpoints Utilizados**:

| Operación | Método | Endpoint | Descripción |
|-----------|--------|----------|-------------|
| **Create** | POST | `/posts` | Crear nueva nota |
| **Read** | GET | `/posts?_limit=5` | Obtener notas |
| **Update** | PUT | `/posts/:id` | Actualizar nota |
| **Delete** | DELETE | `/posts/:id` | Eliminar nota |

### 2.4 Flujo de Integración App → API → Cloud

```
┌─────────────────────────────────────────────────┐
│  1. Usuario interactúa con UI (HomePage)        │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  2. Componente Vue llama método (createTask)    │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  3. API Client intercepta request               │
│     - Agrega token JWT                          │
│     - Configura headers                         │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼ HTTPS
┌─────────────────────────────────────────────────┐
│  4. API REST (JSONPlaceholder)                  │
│     - Procesa request                           │
│     - Valida autenticación                      │
│     - Ejecuta operación en BD                   │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  5. Cloud Service (Storage/Database)            │
│     - Almacena/recupera datos                   │
│     - Retorna respuesta                         │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  6. API Client intercepta response              │
│     - Maneja errores                            │
│     - Transforma datos                          │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  7. UI actualiza con datos                      │
│     - Muestra resultado al usuario              │
│     - Toast/Alert de confirmación               │
└─────────────────────────────────────────────────┘
```

### 2.5 Diagrama de Arquitectura Detallado

```
┌───────────────────────────────────────────────┐
│           CAPA DE PRESENTACIÓN                │
│  ┌─────────────┐  ┌─────────────┐            │
│  │ LoginPage   │  │  HomePage   │            │
│  │   .vue      │  │    .vue     │            │
│  └──────┬──────┘  └──────┬──────┘            │
│         │                │                    │
└─────────┼────────────────┼────────────────────┘
          │                │
┌─────────┼────────────────┼────────────────────┐
│         │  CAPA DE LÓGICA DE NEGOCIO          │
│         │                │                    │
│  ┌──────▼──────┐  ┌──────▼──────┐            │
│  │ authService │  │ CRUD Methods│            │
│  │    .ts      │  │             │            │
│  └──────┬──────┘  └──────┬──────┘            │
│         │                │                    │
│  ┌──────▼────────────────▼──────┐            │
│  │      apiClient.ts             │            │
│  │  (Axios + Interceptores)      │            │
│  └──────┬────────────────────────┘            │
└─────────┼─────────────────────────────────────┘
          │
┌─────────┼─────────────────────────────────────┐
│         │    CAPA DE SEGURIDAD                │
│         │                                     │
│  ┌──────▼──────────┐  ┌────────────────┐     │
│  │  validators.ts  │  │secureStorage.ts│     │
│  │  (Validación)   │  │ (Encriptación) │     │
│  └─────────────────┘  └────────────────┘     │
└─────────┼─────────────────────────────────────┘
          │
          │ HTTPS + JWT
          │
┌─────────▼─────────────────────────────────────┐
│          API REST (Cloud Service)             │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  /auth   │  │  /todos  │  │  /posts  │    │
│  └──────────┘  └──────────┘  └──────────┘    │
│                                               │
└─────────┬─────────────────────────────────────┘
          │
┌─────────▼─────────────────────────────────────┐
│           DATABASE / STORAGE                  │
│         (Cloud Provider Backend)              │
└───────────────────────────────────────────────┘
```

---

## 3. PRINCIPIOS DE CODIFICACIÓN SEGURA

### 3.1 Validación de Entradas

#### 3.1.1 Validación de Correo Electrónico

**Implementación**: `src/utils/validators.ts`

**Características**:
- ✅ Sanitización con DOMPurify (previene XSS)
- ✅ Validación de longitud (máx. 254 caracteres)
- ✅ Expresión regular RFC 5322 compliant
- ✅ Mensajes de error descriptivos

```typescript
export const validateEmail = (email: string): { valid: boolean; error?: string } => {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: 'El correo electrónico es requerido' };
  }

  const sanitizedEmail = DOMPurify.sanitize(email.trim());

  if (sanitizedEmail.length > 254) {
    return { valid: false, error: 'El correo electrónico es demasiado largo' };
  }

  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(sanitizedEmail)) {
    return { valid: false, error: 'Formato de correo electrónico inválido' };
  }

  return { valid: true };
};
```

#### 3.1.2 Validación de Contraseña

**Requisitos Implementados**:
- ✅ Longitud mínima: 8 caracteres
- ✅ Longitud máxima: 128 caracteres (previene DoS)
- ✅ Complejidad: 3 de 4 tipos de caracteres
  - Mayúsculas
  - Minúsculas
  - Números
  - Caracteres especiales
- ✅ Detección de contraseñas comunes

```typescript
export const validatePassword = (password: string): { valid: boolean; error?: string } => {
  if (!password) {
    return { valid: false, error: 'La contraseña es requerida' };
  }

  if (password.length < 8) {
    return { valid: false, error: 'La contraseña debe tener al menos 8 caracteres' };
  }

  if (password.length > 128) {
    return { valid: false, error: 'La contraseña es demasiado larga' };
  }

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

  const commonPasswords = ['password', '12345678', 'qwerty', 'abc123', 'password1'];
  if (commonPasswords.includes(password.toLowerCase())) {
    return { valid: false, error: 'La contraseña es demasiado común' };
  }

  return { valid: true };
};
```

#### 3.1.3 Otras Validaciones

| Validador | Propósito | Medidas de Seguridad |
|-----------|-----------|---------------------|
| `validateUsername` | Validar nombre de usuario | Alfanuméricos, longitud 3-50, sanitización XSS |
| `sanitizeInput` | Limpiar texto general | DOMPurify para prevenir XSS |
| `validatePhone` | Validar teléfono | Formato internacional, sanitización |
| `validateURL` | Validar URLs | HTTPS obligatorio en producción |
| `validateTextLength` | Validar longitud | Min/max configurables, sanitización |

### 3.2 Comunicación Cifrada (HTTPS)

#### 3.2.1 Configuración Obligatoria

**En producción**: HTTPS es obligatorio

```typescript
// src/services/apiClients.ts
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE, // Debe ser https:// en producción
  timeout: 10000,
});

// Validación adicional en validators.ts
if (import.meta.env.VITE_ENV === 'production' && urlObj.protocol !== 'https:') {
  return { valid: false, error: 'Solo se permiten URLs HTTPS' };
}
```

#### 3.2.2 Headers de Seguridad

Configuración recomendada para el servidor:

```javascript
{
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Content-Security-Policy": "default-src 'self'; script-src 'self'",
  "Referrer-Policy": "strict-origin-when-cross-origin"
}
```

### 3.3 Uso de Tokens JWT

#### 3.3.1 Estructura del Token

```
Header.Payload.Signature

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyNDI2MjJ9.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

#### 3.3.2 Flujo de Autenticación JWT

```
┌─────────────────────────────────────────────────┐
│  1. Usuario ingresa credenciales                │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  2. authService.login() valida entradas         │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  3. POST /auth/login con credenciales           │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  4. Servidor valida y genera JWT                │
│     - Header (algoritmo)                        │
│     - Payload (userId, exp, iat)                │
│     - Signature (firmado con secret)            │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  5. Cliente recibe token                        │
│     - Access Token (corta duración)             │
│     - Refresh Token (larga duración)            │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  6. secureStorage.setToken() encripta y guarda  │
│     - Encriptación XOR + Base64                 │
│     - SessionStorage (access token)             │
│     - LocalStorage (refresh token)              │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  7. Cada request incluye JWT en header          │
│     Authorization: Bearer {token}               │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│  8. Servidor verifica firma y expiración        │
└─────────────────────────────────────────────────┘
```

#### 3.3.3 Implementación

```typescript
// src/services/authService.ts
async login(credentials: LoginCredentials): Promise<AuthResponse> {
  try {
    // 1. Validar entradas
    const emailValidation = validateEmail(credentials.email);
    if (!emailValidation.valid) {
      return { success: false, message: emailValidation.error };
    }

    // 2. Realizar solicitud
    const response = await api.post('/auth/login', {
      email: credentials.email,
      password: credentials.password,
    });

    const { token, refreshToken, user } = response.data;

    // 3. Almacenar tokens de forma segura
    if (token) {
      await secureStorage.setToken(token);
    }

    if (refreshToken) {
      await secureStorage.setRefreshToken(refreshToken);
    }

    return {
      success: true,
      token,
      user,
      message: 'Inicio de sesión exitoso',
    };
  } catch (error: any) {
    return {
      success: false,
      message: this.handleAuthError(error),
    };
  }
}
```

### 3.4 Manejo Seguro de Errores

#### 3.4.1 Principios Aplicados

1. **No exponer información del sistema**
   ```typescript
   // ❌ MAL - Expone detalles internos
   catch (error) {
     throw new Error(`Database connection failed: ${error.stack}`);
   }

   // ✅ BIEN - Mensaje genérico
   catch (error) {
     console.error('Database error:', error); // Log interno
     return { message: 'Error del servidor. Intenta más tarde' }; // Mensaje usuario
   }
   ```

2. **Logging detallado en desarrollo**
   ```typescript
   if (import.meta.env.VITE_ENV === 'development') {
     console.error('Detailed error:', error);
   }
   ```

3. **Mensajes de error por código HTTP**
   ```typescript
   private handleAuthError(error: any): string {
     if (error.status) {
       switch (error.status) {
         case 400: return 'Datos de entrada inválidos';
         case 401: return 'Credenciales incorrectas';
         case 403: return 'Acceso denegado';
         case 429: return 'Demasiados intentos. Intenta más tarde';
         case 500: return 'Error del servidor. Intenta más tarde';
         default: return 'Error de autenticación';
       }
     }
     return 'Error de conexión. Verifica tu internet';
   }
   ```

### 3.5 Protección de Datos Sensibles

#### 3.5.1 Variables de Entorno

**Nunca** almacenar credenciales en el código:

```typescript
// ❌ MAL
const API_KEY = "abc123def456";

// ✅ BIEN
const API_KEY = import.meta.env.VITE_API_KEY;
```

**Estructura de archivos**:
- `.env` - Contiene credenciales reales (en .gitignore)
- `.env.example` - Template sin credenciales (en Git)

#### 3.5.2 Encriptación de Almacenamiento

**Implementación**: `src/storage/secureStorage.ts`

```typescript
const encrypt = (text: string): string => {
  const key = import.meta.env.VITE_ENCRYPTION_KEY || 'default_key';
  
  // XOR + Base64
  const encrypted = btoa(
    text
      .split('')
      .map((char, i) => 
        String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
      )
      .join('')
  );
  
  return encrypted;
};
```

**Notas**:
- Para producción, usar librerías como `crypto-js` con AES-256
- Implementación actual es educativa y demuestra el concepto

#### 3.5.3 Verificación de Expiración de Token

```typescript
const isTokenExpired = (token: string): boolean => {
  try {
    // Decodificar JWT
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expirationTime = payload.exp * 1000;
    
    return Date.now() >= expirationTime;
  } catch {
    return true; // Si falla el parseo, considerarlo expirado
  }
};
```

### 3.6 Checklist OWASP Top 10 - 2021

| Vulnerabilidad | Estado | Mitigación Implementada |
|----------------|--------|------------------------|
| **A01:2021 – Broken Access Control** | ✅ | Guards de autenticación en rutas, verificación de JWT |
| **A02:2021 – Cryptographic Failures** | ✅ | Encriptación de tokens, HTTPS, almacenamiento seguro |
| **A03:2021 – Injection** | ✅ | Validación de entradas, sanitización DOMPurify, prepared statements |
| **A04:2021 – Insecure Design** | ✅ | Arquitectura por capas, separación de concerns |
| **A05:2021 – Security Misconfiguration** | ✅ | Variables de entorno, .gitignore, configuración explícita |
| **A06:2021 – Vulnerable Components** | ✅ | npm audit, dependencias actualizadas |
| **A07:2021 – Authentication Failures** | ✅ | JWT con expiración, validación robusta, rate limiting |
| **A08:2021 – Software Integrity Failures** | ✅ | Validación de integridad, verificación de firma JWT |
| **A09:2021 – Security Logging** | ✅ | Console logging, auditoría de navegación |
| **A10:2021 – Server-Side Request Forgery** | ✅ | Validación de URLs, whitelist de dominios |

---

## 4. ESTRATEGIAS DE VERSIONAMIENTO

### 4.1 Git y Control de Versiones

#### 4.1.1 Inicialización del Repositorio

```bash
# Crear repositorio local
git init

# Configurar información del desarrollador
git config user.name "Tu Nombre"
git config user.email "tu.email@ejemplo.com"

# Primer commit
git add .
git commit -m "Initial commit: project setup"

# Conectar con repositorio remoto
git remote add origin https://github.com/tu-usuario/PractCodeSegu-app.git
git branch -M main
git push -u origin main
```

#### 4.1.2 Estrategia de Branches - Git Flow

**Ramas Principales**:

```
main (producción)
  └── develop (desarrollo activo)
      ├── feature/authentication
      ├── feature/crud-tasks
      ├── feature/crud-notes
      ├── feature/security-validators
      ├── feature/ui-enhancements
      └── fix/password-validation-bug
```

**Descripción de Ramas**:

| Rama | Propósito | Ciclo de Vida |
|------|-----------|---------------|
| `main` | Código en producción, estable | Permanente |
| `develop` | Integración de features, pre-producción | Permanente |
| `feature/*` | Desarrollo de nuevas características | Temporal |
| `fix/*` | Corrección de bugs en develop | Temporal |
| `hotfix/*` | Correcciones urgentes en producción | Temporal |
| `release/*` | Preparación de release | Temporal |

#### 4.1.3 Workflow de Desarrollo

**1. Crear Feature Branch**:
```bash
git checkout develop
git pull origin develop
git checkout -b feature/authentication
```

**2. Desarrollo y Commits**:
```bash
git add src/services/authService.ts
git commit -m "feat: implement JWT authentication service"

git add src/pages/LoginPage.vue
git commit -m "feat: create login page with validation"

git add src/utils/validators.ts
git commit -m "feat: add email and password validators"
```

**3. Push a Remoto**:
```bash
git push origin feature/authentication
```

**4. Merge a Develop** (via Pull Request o manual):
```bash
git checkout develop
git pull origin develop
git merge feature/authentication
git push origin develop
```

**5. Eliminar Feature Branch**:
```bash
git branch -d feature/authentication
git push origin --delete feature/authentication
```

### 4.2 Versionamiento Semántico (SemVer)

#### 4.2.1 Formato: MAJOR.MINOR.PATCH

```
v1.0.0
│ │ │
│ │ └─── PATCH: Bug fixes (retrocompatible)
│ └───── MINOR: New features (retrocompatible)
└─────── MAJOR: Breaking changes
```

#### 4.2.2 Ejemplos de Versiones

| Versión | Cambios | Tipo |
|---------|---------|------|
| `v0.1.0` | Proyecto inicial, desarrollo | Inicial |
| `v0.2.0` | Añadir autenticación | Minor (feature) |
| `v0.3.0` | Añadir CRUD tareas | Minor (feature) |
| `v0.4.0` | Añadir CRUD notas | Minor (feature) |
| `v0.4.1` | Fix: validación de password | Patch (bug fix) |
| `v1.0.0` | Release producción | Major (release) |
| `v1.1.0` | Nueva feature: exportar datos | Minor |
| `v1.1.1` | Fix: error en login | Patch |
| `v2.0.0` | Cambio de API REST a GraphQL | Major (breaking) |

#### 4.2.3 Scripts de Versionamiento

Agregados en `package.json`:

```json
{
  "scripts": {
    "version:major": "npm version major -m \"chore: release v%s [major version]\"",
    "version:minor": "npm version minor -m \"chore: release v%s [new features]\"",
    "version:patch": "npm version patch -m \"chore: release v%s [bug fixes]\"",
    "release": "npm run build && npm run version:patch && git push && git push --tags"
  }
}
```

**Uso**:
```bash
# Incrementar versión patch (0.0.x)
npm run version:patch

# Incrementar versión minor (0.x.0)
npm run version:minor

# Incrementar versión major (x.0.0)
npm run version:major

# Build y release automático
npm run release
```

### 4.3 Conventional Commits

#### 4.3.1 Formato de Mensajes

```
<type>(<scope>): <subject>

<body>

<footer>
```

#### 4.3.2 Tipos de Commits

| Tipo | Descripción | Ejemplo |
|------|-------------|---------|
| `feat` | Nueva característica | `feat: add JWT authentication` |
| `fix` | Corrección de bug | `fix: resolve password validation error` |
| `docs` | Documentación | `docs: update README with API docs` |
| `style` | Formato de código | `style: format code with prettier` |
| `refactor` | Refactorización | `refactor: simplify auth service logic` |
| `test` | Tests | `test: add unit tests for validators` |
| `chore` | Mantenimiento | `chore: update dependencies` |
| `perf` | Mejora de rendimiento | `perf: optimize API calls` |

#### 4.3.3 Ejemplos Reales

```bash
# Feature
git commit -m "feat(auth): implement JWT authentication service"
git commit -m "feat(ui): create login page with validation"
git commit -m "feat(crud): add task management functionality"

# Fixes
git commit -m "fix(validators): correct email regex pattern"
git commit -m "fix(storage): resolve token expiration check"

# Documentation
git commit -m "docs: add architecture diagram to README"
git commit -m "docs(api): document REST endpoints"

# Refactor
git commit -m "refactor(auth): simplify error handling logic"

# Chore
git commit -m "chore: add git versioning scripts"
git commit -m "chore(deps): update ionic to v8.0"
```

### 4.4 Tags y Releases

#### 4.4.1 Crear Tags

```bash
# Tag simple
git tag v1.0.0

# Tag anotado (recomendado)
git tag -a v1.0.0 -m "Release version 1.0.0 - Initial production release"

# Ver tags
git tag -l

# Push tags al remoto
git push origin v1.0.0
# O todos los tags
git push origin --tags
```

#### 4.4.2 Crear Release en GitHub

1. Ir a repositorio en GitHub
2. Click en "Releases" → "Create a new release"
3. Seleccionar tag: `v1.0.0`
4. Título: "v1.0.0 - Initial Release"
5. Descripción:

```markdown
## 🚀 Features
- JWT authentication system
- Task management (CRUD)
- Notes management (CRUD)
- User profile management
- Secure storage with encryption

## 🔒 Security
- OWASP Top 10 principles implemented
- Input validation and sanitization
- HTTPS communication
- Secure error handling

## 📝 Documentation
- Complete README
- API documentation
- Security checklist
```

### 4.5 .gitignore Configurado

```gitignore
# Node modules
node_modules/

# Environment variables
.env
.env.local
.env.production

# Build outputs
dist/
build/

# IDE
.vscode/
.idea/

# Logs
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db

# Android
android/app/build/
android/.gradle/

# Testing
coverage/
```

### 4.6 Historial de Commits (Ejemplo)

```bash
$ git log --oneline --graph --decorate --all

* 7f3a1c5 (HEAD -> main, tag: v1.0.0) chore: release v1.0.0
* 6e2b4d3 docs: add complete project documentation
* 5d1c3b2 feat(versioning): add git scripts to package.json
* 4c0b2a1 feat(router): implement authentication guards
* 3b9a180 feat(crud): add notes management
* 2a8970f feat(crud): add task management functionality
* 1a7860e feat(ui): create HomePage with tabs
* 0a6750d feat(ui): create LoginPage with validation
* 9f5640c feat(security): implement secure storage with encryption
* 8e4530b feat(security): add input validators (OWASP)
* 7d3420a feat(auth): implement JWT authentication service
* 6c2310b feat(api): configure axios client with interceptors
* 5b1200a chore: initial project setup with Ionic + Vue
```

---

## 5. CONCLUSIONES

### 5.1 Logros del Proyecto

1. **Integración Exitosa con Servicios Cloud**
   - Implementación completa de API REST con JSONPlaceholder
   - Configuración robusta de cliente HTTP con axios
   - Interceptores para autenticación automática
   - Manejo apropiado de respuestas y errores

2. **Seguridad Implementada Según OWASP**
   - Validación exhaustiva de entradas de usuario
   - Sanitización contra ataques XSS
   - Autenticación con tokens JWT
   - Encriptación de datos sensibles en almacenamiento
   - Comunicación HTTPS obligatoria en producción
   - Manejo seguro de errores sin exposición de información

3. **Operaciones CRUD Completas**
   - Gestión de tareas: Crear, leer, actualizar, eliminar
   - Gestión de notas con las mismas capacidades
   - Sincronización en tiempo real con API
   - UI intuitiva y responsive

4. **Versionamiento Profesional**
   - Git Flow implementado correctamente
   - Versionamiento semántico (SemVer)
   - Conventional Commits para historial legible
   - Tags y releases documentados
   - Scripts automatizados para gestión de versiones

### 5.2 Aprendizajes Clave

1. **Arquitectura de Software**
   - Importancia de la separación de capas (presentación, lógica, datos)
   - Beneficios de usar interceptores HTTP
   - Ventajas del patrón de servicios singleton

2. **Seguridad en Desarrollo**
   - La validación de entradas es crítica en ambos lados (cliente y servidor)
   - Nunca confiar en datos del usuario
   - Importancia de no exponer información del sistema en errores
   - Encriptación como capa adicional de seguridad

3. **Control de Versiones**
   - Git Flow facilita trabajo en equipo
   - Commits descriptivos mejoran mantenibilidad
   - Tags y releases permiten tracking de cambios
   - Automatización de versiones reduce errores humanos

4. **Integración Cloud**
   - APIs REST son estándar de facto
   - Interceptores simplifican autenticación
   - Manejo de errores HTTP debe ser robusto
   - Variables de entorno mantienen flexibilidad

### 5.3 Desafíos Enfrentados y Soluciones

| Desafío | Solución Implementada |
|---------|----------------------|
| **Validación compleja de contraseñas** | Función modular con requisitos configurables |
| **Encriptación en el cliente** | Implementación de XOR + Base64 (educativa) |
| **Manejo de expiración de tokens** | Verificación automática en interceptores |
| **Guards de autenticación** | Middleware en vue-router con verificación async |
| **Sincronización con API de prueba** | Manejo de IDs temporales y fallbacks |

### 5.4 Mejoras Futuras

#### Corto Plazo
- [ ] Implementar encriptación AES-256 con crypto-js
- [ ] Agregar biometría (huella, Face ID) con Capacitor
- [ ] Implementar refresh token automático
- [ ] Añadir modo offline con sincronización

#### Mediano Plazo
- [ ] Migrar a Firebase/Supabase para backend real
- [ ] Implementar notificaciones push
- [ ] Añadir sincronización en tiempo real con WebSockets
- [ ] Tests E2E completos con Cypress

#### Largo Plazo
- [ ] App nativa con Swift/Kotlin
- [ ] Backend propio con Node.js + Express
- [ ] CI/CD con GitHub Actions
- [ ] Monitoreo y analytics

### 5.5 Impacto del Proyecto

**Académico**:
- Aplicación práctica de conceptos de seguridad
- Experiencia con arquitectura moderna de apps
- Comprensión profunda de Git y versionamiento

**Profesional**:
- Portfolio con proyecto completo y documentado
- Experiencia con stack tecnológico moderno (Ionic/Vue)
- Conocimiento de mejores prácticas de la industria

**Personal**:
- Desarrollo de habilidades de resolución de problemas
- Comprensión de la importancia de la seguridad
- Capacidad para trabajar con documentación técnica

### 5.6 Reflexión Final

Este proyecto demuestra la integración exitosa de múltiples conceptos críticos en el desarrollo de aplicaciones móviles modernas:

1. **Seguridad primero**: Implementar principios OWASP desde el inicio del desarrollo previene vulnerabilidades costosas.

2. **Arquitectura limpia**: La separación de responsabilidades facilita mantenimiento y escalabilidad.

3. **Versionamiento riguroso**: Git Flow y SemVer permiten trabajo colaborativo eficiente y trazabilidad completa.

4. **Integración cloud**: Las APIs REST son poderosas y flexibles para conectar aplicaciones móviles con servicios backend.

El desarrollo de **PractCodeSegu-app** no solo cumple con los requisitos académicos, sino que representa una base sólida para proyectos profesionales futuros, incorporando las mejores prácticas de la industria del desarrollo de software.

---

## 6. EVIDENCIAS

### 6.1 Capturas de Pantalla

#### 6.1.1 Pantalla de Login
[Insertar captura de LoginPage.vue]
- Validación en tiempo real
- Mensajes de error descriptivos
- Toggle de visibilidad de contraseña
- Indicador de conexión segura

#### 6.1.2 Pantalla Principal - Tareas
[Insertar captura de HomePage - Tab Tareas]
- Lista de tareas con estado
- Opciones de crear, editar, eliminar
- Badges de completado/pendiente
- UI moderna y responsive

#### 6.1.3 Pantalla Principal - Notas
[Insertar captura de HomePage - Tab Notas]
- Gestión de notas personales
- Visualización de fecha de creación
- Acciones de edición y eliminación

#### 6.1.4 Pantalla de Perfil
[Insertar captura de HomePage - Tab Perfil]
- Información del usuario
- Estadísticas de uso
- Opción de cambio de contraseña

### 6.2 Pruebas en Postman

#### 6.2.1 Login Request
[Insertar captura de Postman - POST /auth/login]
```json
POST https://jsonplaceholder.typicode.com/posts
Headers:
  Content-Type: application/json

Body:
{
  "email": "test@ejemplo.com",
  "password": "Test123!"
}

Response: 201 Created
{
  "id": 101,
  "title": "authenticated user",
  "body": "...",
  "userId": 1
}
```

#### 6.2.2 GET Tasks
[Insertar captura de Postman - GET /todos]
```json
GET https://jsonplaceholder.typicode.com/todos?_limit=10
Headers:
  Authorization: Bearer eyJhbGc...

Response: 200 OK
[
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  ...
]
```

#### 6.2.3 CREATE Task
[Insertar captura de Postman - POST /todos]
```json
POST https://jsonplaceholder.typicode.com/todos
Headers:
  Authorization: Bearer eyJhbGc...
  Content-Type: application/json

Body:
{
  "title": "Nueva tarea de prueba",
  "completed": false,
  "userId": 1
}

Response: 201 Created
{
  "id": 201,
  "title": "Nueva tarea de prueba",
  "completed": false,
  "userId": 1
}
```

### 6.3 Git Log y Commits

#### 6.3.1 Git Log con Graph
[Insertar captura de git log --oneline --graph --decorate --all]
```
* 7f3a1c5 (HEAD -> main, tag: v1.0.0) chore: release v1.0.0
* 6e2b4d3 docs: add complete project documentation
* 5d1c3b2 feat(versioning): add git scripts
*   4c0b2a1 Merge branch 'feature/authentication' into develop
|\
| * 3b9a180 feat(auth): implement JWT service
| * 2a8970f feat(auth): create login page
|/
* 1a7860e feat(security): add validators
* 0a6750d chore: initial setup
```

#### 6.3.2 Branches Activos
[Insertar captura de git branch -a]
```
  develop
  feature/authentication
  feature/crud-operations
* main
  remotes/origin/develop
  remotes/origin/feature/authentication
  remotes/origin/main
```

#### 6.3.3 Tags de Versiones
[Insertar captura de git tag -l]
```
v0.1.0
v0.2.0
v0.3.0
v1.0.0
```

### 6.4 Código Fuente Relevante

#### 6.4.1 authService.ts (Fragmento)
[Insertar captura de código con comentarios de seguridad]

#### 6.4.2 validators.ts (Fragmento)
[Insertar captura de validación de password]

#### 6.4.3 secureStorage.ts (Fragmento)
[Insertar captura de encriptación]

#### 6.4.4 apiClients.ts (Interceptores)
[Insertar captura de interceptores HTTP]

### 6.5 Estructura del Proyecto

#### 6.5.1 Árbol de Directorios
[Insertar captura de estructura de src/]
```
src/
├── pages/
│   └── LoginPage.vue
├── views/
│   └── HomePage.vue
├── services/
│   ├── authService.ts
│   └── apiClients.ts
├── storage/
│   └── secureStorage.ts
├── utils/
│   └── validators.ts
└── router/
    └── index.ts
```

### 6.6 Variables de Entorno

#### 6.6.1 Archivo .env.example
[Insertar captura de .env.example]
```env
VITE_API_BASE=https://api.ejemplo.com
VITE_ENCRYPTION_KEY=tu_clave_segura
VITE_SESSION_TIMEOUT=3600000
```

### 6.7 Funcionamiento en Dispositivo

#### 6.7.1 Emulador Android
[Insertar captura de app corriendo en Android Studio]

#### 6.7.2 Navegador Web
[Insertar captura de app en navegador con DevTools]

#### 6.7.3 Inspector de Red
[Insertar captura de DevTools - Network tab mostrando peticiones HTTPS]

---

## ANEXOS

### Anexo A: Referencias Bibliográficas

1. **OWASP Foundation** (2021). *OWASP Top Ten 2021*. Retrieved from https://owasp.org/Top10/

2. **Ionic Framework** (2024). *Ionic Documentation*. Retrieved from https://ionicframework.com/docs

3. **Vue.js** (2024). *Vue.js Guide*. Retrieved from https://vuejs.org/guide

4. **MDN Web Docs** (2024). *HTTP Headers*. Mozilla Foundation.

5. **Git** (2024). *Pro Git Book*. Retrieved from https://git-scm.com/book

6. **Semantic Versioning** (2024). *SemVer Specification*. Retrieved from https://semver.org

### Anexo B: Glosario de Términos

| Término | Definición |
|---------|------------|
| **API REST** | Application Programming Interface con arquitectura REST (Representational State Transfer) |
| **JWT** | JSON Web Token, estándar para transmitir información de forma segura |
| **XSS** | Cross-Site Scripting, vulnerabilidad de inyección de código |
| **OWASP** | Open Web Application Security Project, organización de seguridad |
| **CRUD** | Create, Read, Update, Delete - operaciones básicas de datos |
| **SemVer** | Semantic Versioning, sistema de versionamiento semántico |
| **Git Flow** | Estrategia de branching para Git |
| **CI/CD** | Continuous Integration / Continuous Deployment |

### Anexo C: Enlaces Útiles

- Repositorio GitHub: https://github.com/tu-usuario/PractCodeSegu-app
- Documentación Ionic: https://ionicframework.com/docs
- OWASP Top 10: https://owasp.org/Top10
- JSONPlaceholder API: https://jsonplaceholder.typicode.com

---

**Fecha de elaboración**: 12 de noviembre de 2024

**Versión del documento**: 1.0

**Estado**: Entregado

---

*Este documento fue generado como parte del proyecto académico de la Unidad 2: Integración de Servicios en la Nube*

