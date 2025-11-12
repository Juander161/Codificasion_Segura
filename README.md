# PractCodeSegu-app

## 📱 Aplicación Móvil con Integración de Servicios en la Nube y Codificación Segura

Aplicación móvil desarrollada con Ionic/Vue que implementa principios de codificación segura, integración con servicios cloud mediante API REST, y gestión profesional de versionamiento con Git.

**Proyecto desarrollado para la Unidad 2**: Integración de servicios en la Nube

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Principios de Codificación Segura](#principios-de-codificación-segura)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [API y Servicios Cloud](#api-y-servicios-cloud)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Estrategia de Versionamiento](#estrategia-de-versionamiento)
- [Seguridad](#seguridad)
- [Testing](#testing)
- [Contribución](#contribución)
- [Licencia](#licencia)

---

## ✨ Características

### Funcionalidades Principales

- ✅ **Autenticación segura con JWT**
  - Login con validación de credenciales
  - Tokens encriptados en almacenamiento local
  - Refresh tokens para sesiones persistentes
  - Manejo automático de expiración de sesiones

- ✅ **Gestión de Tareas (CRUD completo)**
  - Crear, leer, actualizar y eliminar tareas
  - Marcar tareas como completadas
  - Visualización en tiempo real

- ✅ **Gestión de Notas**
  - Crear y editar notas personales
  - Almacenamiento en la nube
  - Sincronización con API REST

- ✅ **Perfil de Usuario**
  - Visualización de información personal
  - Cambio de contraseña seguro
  - Estadísticas de uso

### Características de Seguridad

- 🔐 Comunicación cifrada (HTTPS obligatorio)
- 🔑 Autenticación con tokens JWT
- 🛡️ Validación de entradas según OWASP
- 🔒 Encriptación de datos sensibles
- 🚫 Protección contra XSS e inyecciones
- ⏱️ Timeout de sesión configurable
- 📝 Manejo seguro de errores

---

## 🏗️ Arquitectura

### Diagrama de Arquitectura

```
┌─────────────────┐
│   App Móvil     │
│  (Ionic/Vue)    │
└────────┬────────┘
         │
         │ HTTPS
         │ JWT Auth
         │
┌────────▼────────┐
│   API REST      │
│  (JSON Server/  │
│ JSONPlaceholder)│
└────────┬────────┘
         │
┌────────▼────────┐
│  Cloud Service  │
│  (Storage/DB)   │
└─────────────────┘
```

### Flujo de Datos

1. **Autenticación**:
   ```
   Usuario → LoginPage → authService → API REST → JWT Token
   Token → secureStorage (encriptado) → sessionStorage
   ```

2. **Operaciones CRUD**:
   ```
   Usuario → HomePage → apiClient → 
   Interceptor (JWT) → API REST → 
   Response → UI Update
   ```

3. **Manejo de Errores**:
   ```
   Error → Interceptor → 
   Error Handler → Usuario (Toast/Alert)
   ```

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Ionic Framework 8.0** - Framework UI para aplicaciones móviles
- **Vue.js 3.3** - Framework JavaScript progresivo
- **TypeScript 5.6** - Superset tipado de JavaScript
- **Vite 5.2** - Build tool y dev server

### Dependencias Principales
```json
{
  "@ionic/vue": "^8.0.0",
  "vue": "^3.3.0",
  "vue-router": "^4.2.0",
  "axios": "^1.12.2",
  "dompurify": "^3.3.0"
}
```

### Backend/API
- **JSONPlaceholder** - API REST de prueba
- Alternativas soportadas:
  - Firebase
  - Supabase
  - AWS API Gateway
  - API REST personalizada

### Herramientas de Desarrollo
- **Git** - Control de versiones
- **GitHub** - Repositorio remoto
- **Cypress** - Testing E2E
- **Vitest** - Testing unitario
- **ESLint** - Linting de código

---

## 🔒 Principios de Codificación Segura

### 1. Validación de Entradas

Implementación de validadores según OWASP Top 10:

```typescript
// src/utils/validators.ts
- validateEmail() - RFC 5322 compliant
- validatePassword() - Complejidad mínima
- validateUsername() - Sanitización XSS
- sanitizeInput() - DOMPurify
```

**Características**:
- ✅ Validación de formato
- ✅ Sanitización contra XSS
- ✅ Límites de longitud (DoS prevention)
- ✅ Prevención de contraseñas comunes

### 2. Autenticación Segura

```typescript
// src/services/authService.ts
- Login con JWT
- Refresh tokens
- Expiración automática
- Logout seguro
```

**Implementación**:
- ✅ Tokens JWT con payload firmado
- ✅ HttpOnly cookies (simulado)
- ✅ Validación de expiración
- ✅ Renovación automática

### 3. Comunicación Cifrada

```typescript
// src/services/apiClients.ts
- HTTPS obligatorio en producción
- Interceptores de autenticación
- Manejo de errores HTTP
```

**Configuración**:
```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
```

### 4. Almacenamiento Seguro

```typescript
// src/storage/secureStorage.ts
- Encriptación XOR + Base64
- Verificación de expiración
- Timeout de sesión
- Limpieza automática
```

**Funcionalidades**:
- ✅ Encriptación de tokens
- ✅ Verificación de integridad
- ✅ Timeout configurable
- ✅ Limpieza al logout

### 5. Manejo de Errores

**Principios aplicados**:
- ❌ No exponer información del sistema
- ✅ Mensajes genéricos para el usuario
- ✅ Logging detallado en consola
- ✅ Catch de todos los errores

```typescript
try {
  await authService.login(credentials);
} catch (error) {
  // Error genérico al usuario
  showError('Error de autenticación');
  // Error detallado en logs
  console.error('Login failed:', error);
}
```

---

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ y npm
- Git
- Ionic CLI (opcional para desarrollo móvil)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/PractCodeSegu-app.git
cd PractCodeSegu-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales
nano .env
```

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

5. **Acceder a la aplicación**
```
http://localhost:5173
```

---

## ⚙️ Configuración

### Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```env
# API Configuration
VITE_API_BASE=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000

# Security
VITE_ENCRYPTION_KEY=tu_clave_super_secreta_aqui
VITE_SESSION_TIMEOUT=3600000

# Environment
VITE_ENV=development
```

### Configuración de Firebase (Opcional)

```env
VITE_FIREBASE_API_KEY=tu_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
```

### Configuración de Supabase (Opcional)

```env
VITE_SUPABASE_URL=https://tu_proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

---

## 🚀 Uso

### Desarrollo

```bash
# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

### Testing

```bash
# Tests unitarios
npm run test:unit

# Tests E2E
npm run test:e2e

# Linting
npm run lint
```

### Aplicación Móvil

```bash
# Agregar plataforma Android
npx ionic cap add android

# Build y sync
npm run build
npx ionic cap sync

# Abrir en Android Studio
npx ionic cap open android
```

---

## 🌐 API y Servicios Cloud

### Endpoints Utilizados

#### Autenticación
```
POST /auth/login
POST /auth/register
POST /auth/logout
POST /auth/refresh
GET  /auth/me
```

#### Tareas
```
GET    /todos
POST   /todos
PATCH  /todos/:id
DELETE /todos/:id
```

#### Notas
```
GET    /posts
POST   /posts
PUT    /posts/:id
DELETE /posts/:id
```

### Estructura de Request/Response

#### Login Request
```json
{
  "email": "usuario@ejemplo.com",
  "password": "MiContraseña123!"
}
```

#### Login Response
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "usuario",
    "email": "usuario@ejemplo.com"
  }
}
```

---

## 📁 Estructura del Proyecto

```
PractCodeSegu-app/
├── src/
│   ├── pages/
│   │   └── LoginPage.vue          # Página de login
│   ├── views/
│   │   └── HomePage.vue            # Página principal
│   ├── services/
│   │   ├── authService.ts          # Servicio de autenticación
│   │   └── apiClients.ts           # Cliente API con interceptores
│   ├── storage/
│   │   └── secureStorage.ts        # Almacenamiento seguro
│   ├── utils/
│   │   └── validators.ts           # Validadores de entrada
│   ├── router/
│   │   └── index.ts                # Configuración de rutas
│   ├── theme/
│   │   └── variables.css           # Variables CSS
│   ├── App.vue                     # Componente raíz
│   └── main.ts                     # Punto de entrada
├── public/                         # Archivos estáticos
├── tests/                          # Tests E2E y unitarios
├── android/                        # Proyecto Android (Capacitor)
├── .env.example                    # Ejemplo de variables de entorno
├── .gitignore                      # Archivos ignorados por Git
├── package.json                    # Dependencias del proyecto
├── vite.config.ts                  # Configuración de Vite
├── tsconfig.json                   # Configuración de TypeScript
├── capacitor.config.ts             # Configuración de Capacitor
└── README.md                       # Este archivo
```

---

## 🔀 Estrategia de Versionamiento

### Git Flow Implementado

```
main (producción)
  └── develop (desarrollo)
      ├── feature/login
      ├── feature/crud-tasks
      ├── feature/security
      └── fix/bug-description
```

### Ramas Principales

- **main**: Código en producción
- **develop**: Código en desarrollo
- **feature/***: Nuevas características
- **fix/***: Corrección de bugs
- **hotfix/***: Correcciones urgentes en producción

### Versionamiento Semántico

Formato: `MAJOR.MINOR.PATCH`

```
v1.0.0 - Versión inicial
v1.1.0 - Nueva característica
v1.1.1 - Corrección de bug
v2.0.0 - Breaking changes
```

### Comandos Git Utilizados

```bash
# Inicializar repositorio
git init
git add .
git commit -m "Initial commit"

# Crear rama de desarrollo
git checkout -b develop

# Crear feature branch
git checkout -b feature/authentication
git add .
git commit -m "feat: implement JWT authentication"

# Merge a develop
git checkout develop
git merge feature/authentication

# Crear tag de versión
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin main --tags
```

### Mensajes de Commit

Siguiendo **Conventional Commits**:

```
feat: nueva característica
fix: corrección de bug
docs: documentación
style: formato de código
refactor: refactorización
test: tests
chore: tareas de mantenimiento
```

Ejemplos:
```bash
git commit -m "feat: add JWT authentication service"
git commit -m "fix: resolve password validation error"
git commit -m "docs: update README with API documentation"
```

---

## 🛡️ Seguridad

### Medidas de Seguridad Implementadas

#### 1. OWASP Top 10

| Vulnerabilidad | Mitigación Implementada |
|----------------|------------------------|
| **A01: Broken Access Control** | Guards de autenticación en rutas |
| **A02: Cryptographic Failures** | Encriptación de tokens y datos sensibles |
| **A03: Injection** | Validación y sanitización de entradas |
| **A04: Insecure Design** | Arquitectura con separación de capas |
| **A05: Security Misconfiguration** | Variables de entorno para configuración |
| **A06: Vulnerable Components** | Dependencias actualizadas regularmente |
| **A07: Authentication Failures** | JWT con expiración y refresh tokens |
| **A08: Software/Data Integrity** | Validación de integridad de datos |
| **A09: Security Logging** | Logging de eventos de seguridad |
| **A10: Server-Side Request Forgery** | Validación de URLs |

#### 2. Headers de Seguridad

```typescript
// Recomendados para el servidor API
{
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Content-Security-Policy": "default-src 'self'"
}
```

#### 3. Rate Limiting

Implementado en interceptores para prevenir ataques de fuerza bruta:

```typescript
// Recomendación: implementar en el servidor
{
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // límite de 100 requests
}
```

### Buenas Prácticas Aplicadas

✅ Nunca almacenar credenciales en el código  
✅ Usar variables de entorno para configuración  
✅ Validar todas las entradas del usuario  
✅ Sanitizar datos antes de mostrar en UI  
✅ Usar HTTPS en producción  
✅ Implementar timeout de sesión  
✅ Logging de eventos de seguridad  
✅ Actualizar dependencias regularmente  

---

## 🧪 Testing

### Tests Unitarios

```bash
npm run test:unit
```

Ubicación: `tests/unit/`

### Tests E2E

```bash
npm run test:e2e
```

Ubicación: `tests/e2e/specs/`

### Cobertura de Tests

```bash
npm run test:unit -- --coverage
```

---

## 📊 Métricas de Seguridad

### Checklist de Seguridad

- [x] Validación de entradas
- [x] Autenticación con JWT
- [x] Comunicación HTTPS
- [x] Encriptación de datos sensibles
- [x] Manejo seguro de errores
- [x] Guards de autenticación en rutas
- [x] Timeout de sesión
- [x] Sanitización contra XSS
- [x] Variables de entorno
- [x] Logging de eventos

### Auditoría de Dependencias

```bash
npm audit
npm audit fix
```

---

## 👥 Contribución

### Cómo Contribuir

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit de cambios (`git commit -m 'feat: add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

### Código de Conducta

Por favor, lee nuestro [Código de Conducta](CODE_OF_CONDUCT.md) antes de contribuir.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 👨‍💻 Autor

**Equipo de Desarrollo**

- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tu-email@ejemplo.com

---

## 🙏 Agradecimientos

- Ionic Framework por el excelente framework
- JSONPlaceholder por la API de prueba
- OWASP por las guías de seguridad
- Comunidad de Vue.js

---

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación
2. Busca en [Issues](https://github.com/tu-usuario/PractCodeSegu-app/issues)
3. Crea un nuevo issue con detalles

---

## 🔄 Changelog

### v1.0.0 (2024-11-12)

#### Agregado
- ✨ Sistema de autenticación con JWT
- ✨ Gestión de tareas (CRUD)
- ✨ Gestión de notas
- ✨ Perfil de usuario
- 🔒 Validadores de seguridad
- 🔒 Encriptación de almacenamiento
- 🔒 Guards de autenticación

#### Seguridad
- 🛡️ Implementación de principios OWASP
- 🛡️ Validación de entradas
- 🛡️ Comunicación HTTPS
- 🛡️ Manejo seguro de errores

---

**Desarrollado con ❤️ para la Unidad 2 de Integración de Servicios en la Nube**

