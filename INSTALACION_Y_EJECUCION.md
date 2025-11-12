# Guía de Instalación y Ejecución
## PractCodeSegu-app

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

| Software | Versión Mínima | Verificación | Instalación |
|----------|----------------|--------------|-------------|
| **Node.js** | 18.0.0 | `node --version` | https://nodejs.org |
| **npm** | 9.0.0 | `npm --version` | Incluido con Node.js |
| **Git** | 2.30.0 | `git --version` | https://git-scm.com |
| **Ionic CLI** | 7.0.0 (opcional) | `ionic --version` | `npm install -g @ionic/cli` |

### Verificar Instalaciones

```bash
# Verificar Node.js
node --version
# Debe mostrar: v18.x.x o superior

# Verificar npm
npm --version
# Debe mostrar: 9.x.x o superior

# Verificar Git
git --version
# Debe mostrar: git version 2.x.x o superior
```

---

## 🚀 Instalación del Proyecto

### Opción 1: Clonar desde GitHub (Recomendado)

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU-USUARIO/PractCodeSegu-app.git

# 2. Entrar al directorio
cd PractCodeSegu-app

# 3. Instalar dependencias
npm install

# 4. Crear archivo .env
cp .env.example .env
```

### Opción 2: Usar proyecto local existente

```bash
# 1. Navegar al directorio del proyecto
cd C:\Users\naugs\Desktop\DMI\cli\PractCodeSegu-app

# 2. Instalar/actualizar dependencias
npm install

# 3. Crear archivo .env (si no existe)
# Crear manualmente o copiar desde .env.example
```

---

## ⚙️ Configuración

### 1. Configurar Variables de Entorno

Edita el archivo `.env` en la raíz del proyecto:

```env
# Configuración de API (obligatorio)
VITE_API_BASE=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000

# Configuración de Seguridad (obligatorio)
VITE_ENCRYPTION_KEY=mi_clave_super_secreta_2024_cambiar_en_produccion
VITE_SESSION_TIMEOUT=3600000

# Entorno
VITE_ENV=development
```

**⚠️ IMPORTANTE**: 
- Cambia `VITE_ENCRYPTION_KEY` por una clave única y segura
- Nunca subas el archivo `.env` a Git (ya está en .gitignore)
- En producción, usa variables de entorno del servidor

### 2. Configuración Alternativa con Firebase (Opcional)

Si deseas usar Firebase en lugar de JSONPlaceholder:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=tu_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## 🏃 Ejecutar el Proyecto

### Modo Desarrollo (Navegador Web)

```bash
# Iniciar servidor de desarrollo
npm run dev
```

La aplicación se abrirá automáticamente en:
```
http://localhost:5173
```

### Características del Modo Desarrollo

- 🔄 **Hot Reload**: Los cambios se reflejan automáticamente
- 🐛 **DevTools**: Acceso completo a herramientas de desarrollo
- 📱 **Responsive**: Simula diferentes dispositivos desde el navegador
- ⚡ **Rápido**: Vite proporciona inicio instantáneo

### Detener el Servidor

Presiona `Ctrl + C` en la terminal donde está corriendo el servidor

---

## 📦 Build para Producción

### 1. Crear Build

```bash
# Build optimizado para producción
npm run build
```

Este comando:
1. Compila TypeScript
2. Optimiza y minifica código
3. Genera archivos en carpeta `dist/`

### 2. Preview del Build

```bash
# Ver preview del build de producción
npm run preview
```

Se abrirá en:
```
http://localhost:4173
```

### 3. Archivos Generados

```
dist/
├── assets/              # JavaScript y CSS optimizados
│   ├── index-*.js
│   └── index-*.css
├── index.html           # HTML principal
└── favicon.png          # Icono
```

---

## 📱 Ejecutar en Dispositivo Móvil

### Preparación Android

#### 1. Instalar Android Studio

Descarga e instala desde: https://developer.android.com/studio

#### 2. Configurar Variables de Entorno

Agrega a las variables de entorno del sistema:

```
ANDROID_HOME=C:\Users\TU_USUARIO\AppData\Local\Android\Sdk
Path=%Path%;%ANDROID_HOME%\platform-tools
```

#### 3. Verificar Instalación

```bash
# Verificar adb (Android Debug Bridge)
adb --version
```

### Build y Ejecutar en Android

```bash
# 1. Agregar plataforma Android (solo la primera vez)
npx ionic cap add android

# 2. Build del proyecto
npm run build

# 3. Sincronizar con Capacitor
npx ionic cap sync android

# 4. Abrir en Android Studio
npx ionic cap open android
```

### En Android Studio

1. Espera a que Gradle sincronice
2. Conecta un dispositivo físico (con depuración USB) o usa emulador
3. Click en el botón ▶️ Run
4. Selecciona dispositivo
5. La app se instalará y ejecutará

### Crear APK de Producción

En Android Studio:
1. `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
2. El APK se generará en: `android/app/build/outputs/apk/debug/`

---

## 🧪 Testing

### Tests Unitarios

```bash
# Ejecutar tests unitarios
npm run test:unit

# Tests con coverage
npm run test:unit -- --coverage

# Tests en modo watch
npm run test:unit -- --watch
```

### Tests E2E

```bash
# Ejecutar tests E2E
npm run test:e2e

# Abrir Cypress UI
npx cypress open
```

---

## 🔍 Linting y Formato

### Linting

```bash
# Verificar errores de linting
npm run lint

# Auto-fix errores de linting (si es posible)
npm run lint -- --fix
```

---

## 🎯 Comandos Útiles

### Scripts NPM Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Build para producción |
| `npm run preview` | Preview del build |
| `npm run test:unit` | Tests unitarios |
| `npm run test:e2e` | Tests E2E |
| `npm run lint` | Verificar linting |
| `npm run version:patch` | Incrementar versión PATCH |
| `npm run version:minor` | Incrementar versión MINOR |
| `npm run version:major` | Incrementar versión MAJOR |
| `npm run git:status` | Ver estado de Git |
| `npm run git:log` | Ver historial de Git |
| `npm run release` | Build + versión + push |

---

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module"

**Causa**: Dependencias no instaladas

**Solución**:
```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 5173 is already in use"

**Causa**: Puerto ocupado por otro proceso

**Solución**:
```bash
# Opción 1: Cerrar proceso que usa el puerto
# Opción 2: Usar puerto diferente
npm run dev -- --port 3000
```

### Error: "EACCES: permission denied"

**Causa**: Permisos insuficientes (más común en Mac/Linux)

**Solución**:
```bash
# NO usar sudo npm install
# Mejor: Cambiar dueño de carpeta npm
sudo chown -R $USER ~/.npm
```

### Error en Build: "TypeScript errors"

**Causa**: Errores de tipo en el código

**Solución**:
```bash
# Ver errores específicos
npm run build

# Solucionar errores mostrados
# O temporalmente, comentar línea en tsconfig.json:
# "noEmitOnError": false
```

### Error: "CORS blocked"

**Causa**: Política CORS del servidor API

**Solución**:
- JSONPlaceholder tiene CORS habilitado por defecto
- Si usas tu propia API, habilita CORS:
```javascript
// En tu servidor Express:
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

### App no carga en Android

**Causas y Soluciones**:

1. **Build no sincronizado**:
   ```bash
   npm run build
   npx ionic cap sync
   ```

2. **Permisos de Internet**:
   Verifica `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <uses-permission android:name="android.permission.INTERNET" />
   ```

3. **URL incorrecta**:
   En `.env`, asegúrate que `VITE_API_BASE` sea accesible desde el dispositivo

---

## 📊 Verificación de Funcionamiento

### Checklist de Verificación

Después de la instalación, verifica:

- [ ] Servidor de desarrollo inicia sin errores
- [ ] Aplicación se abre en navegador
- [ ] Página de Login se muestra correctamente
- [ ] Validación de formularios funciona
- [ ] No hay errores en consola del navegador
- [ ] Peticiones HTTP se realizan correctamente (ver Network tab)

### Pruebas Funcionales

1. **Login**:
   - Ingresar email inválido → Debe mostrar error
   - Ingresar password débil → Debe mostrar error
   - Toggle de visibilidad de password funciona

2. **Home**:
   - Tabs cambian correctamente
   - Crear tarea funciona
   - Editar tarea funciona
   - Eliminar tarea funciona (con confirmación)

3. **Red**:
   - Abrir DevTools → Network tab
   - Verificar peticiones a `https://jsonplaceholder.typicode.com`
   - Verificar que incluyen header `Authorization` (después de login simulado)

---

## 🔄 Actualizar Dependencias

### Verificar Dependencias Obsoletas

```bash
# Ver dependencias desactualizadas
npm outdated

# Ver vulnerabilidades de seguridad
npm audit
```

### Actualizar Dependencias

```bash
# Actualizar dependencias menores (patch y minor)
npm update

# Actualizar dependencias mayores (con cuidado)
npx npm-check-updates -u
npm install

# Corregir vulnerabilidades de seguridad
npm audit fix
```

⚠️ **Nota**: Después de actualizar dependencias mayores, verifica que todo funcione:
```bash
npm run build
npm run test:unit
```

---

## 📚 Recursos Adicionales

### Documentación Oficial

- **Ionic Framework**: https://ionicframework.com/docs
- **Vue.js**: https://vuejs.org/guide/introduction.html
- **Vite**: https://vitejs.dev/guide/
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Capacitor**: https://capacitorjs.com/docs

### Tutoriales Recomendados

- **Ionic + Vue**: https://ionicframework.com/docs/vue/your-first-app
- **Vue Composition API**: https://vuejs.org/guide/extras/composition-api-faq.html
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/handbook/intro.html

### Comunidad

- **Ionic Forum**: https://forum.ionicframework.com/
- **Vue Discord**: https://discord.com/invite/vue
- **Stack Overflow**: Tag `ionic-framework` + `vue.js`

---

## 💡 Tips de Desarrollo

### 1. Hot Reload más Rápido

Edita solo archivos `.vue`, `.ts`, `.css` mientras el servidor corre

### 2. DevTools del Navegador

- **F12** para abrir DevTools
- **Console**: Ver logs y errores
- **Network**: Ver peticiones HTTP
- **Application**: Ver sessionStorage y localStorage

### 3. Vue DevTools

Instala extensión de navegador:
- Chrome: https://chrome.google.com/webstore (buscar "Vue DevTools")
- Firefox: https://addons.mozilla.org (buscar "Vue DevTools")

### 4. Ionic Lab (Opcional)

```bash
npm install -g @ionic/cli
ionic serve --lab
```

Muestra iOS y Android side-by-side

### 5. Variables de Desarrollo

Para desarrollo local, puedes usar `.env.development`:

```env
VITE_API_BASE=http://localhost:3000
VITE_ENCRYPTION_KEY=dev_key_not_for_production
```

---

## 📞 Soporte

Si encuentras problemas:

1. **Revisa esta guía** completa
2. **Busca en Issues** del repositorio
3. **Crea un Issue** con:
   - Descripción del problema
   - Pasos para reproducir
   - Sistema operativo
   - Versiones de Node, npm, etc.
   - Captura de pantalla (si aplica)

---

## ✅ Checklist Final

Antes de entregar/presentar el proyecto:

- [ ] Dependencias instaladas (`npm install`)
- [ ] Archivo `.env` configurado
- [ ] Servidor de desarrollo funciona (`npm run dev`)
- [ ] Build de producción exitoso (`npm run build`)
- [ ] Tests pasan (`npm run test:unit`)
- [ ] Linting sin errores (`npm run lint`)
- [ ] Git configurado y commits realizados
- [ ] README.md completo
- [ ] Documentación generada
- [ ] APK generado (si aplica)

---

**Última actualización**: 12 de noviembre de 2024

**Versión del proyecto**: 1.0.0

