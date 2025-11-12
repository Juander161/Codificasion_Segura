# 🚀 GUÍA DE INICIO RÁPIDO

## 3 Pasos para Ejecutar el Proyecto

### 1️⃣ Crear archivo `.env`

Crea un archivo llamado `.env` en la raíz del proyecto con:

```env
VITE_API_BASE=https://jsonplaceholder.typicode.com
VITE_API_TIMEOUT=10000
VITE_ENCRYPTION_KEY=mi_clave_super_secreta_2024
VITE_SESSION_TIMEOUT=3600000
VITE_ENV=development
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

### 3️⃣ Ejecutar

```bash
npm run dev
```

Abre tu navegador en: http://localhost:5173

---

## 📱 Usar la Aplicación

### Login
- Email: `test@ejemplo.com` (cualquier email válido)
- Password: `Test123!` (debe cumplir requisitos de seguridad)

### Funciones Disponibles
- ✅ Crear tareas
- ✅ Editar tareas
- ✅ Marcar como completadas
- ✅ Eliminar tareas
- ✅ Crear notas
- ✅ Ver perfil

---

## 📚 Documentación Completa

- **README.md** - Documentación general del proyecto
- **INSTALACION_Y_EJECUCION.md** - Guía detallada de instalación
- **GIT_SETUP.md** - Configuración de Git y versionamiento
- **DOCUMENTACION_PROYECTO.md** - Documentación técnica completa
- **INSTRUCCIONES_FINALES.md** - Pasos finales para entregar

---

## ⚠️ Problemas Comunes

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Port already in use"
```bash
npm run dev -- --port 3000
```

### Error: Variables de entorno
Asegúrate de tener el archivo `.env` creado (paso 1)

---

## 🎯 Funcionalidades Implementadas

- ✅ Autenticación JWT
- ✅ Validación OWASP
- ✅ Encriptación de tokens
- ✅ CRUD completo
- ✅ Guards de autenticación
- ✅ API REST integrada
- ✅ Versionamiento Git

---

## 📦 Para Entregar

1. Ejecuta: `npm run build`
2. Genera capturas de pantalla
3. Convierte `DOCUMENTACION_PROYECTO.md` a PDF
4. Comprime la carpeta completa del proyecto
5. Incluye README.md y .env.example

---

## 🆘 Ayuda

¿Necesitas ayuda? Consulta:
1. INSTALACION_Y_EJECUCION.md
2. Logs de consola (F12 en navegador)
3. Terminal donde corre npm run dev

---

¡Listo para usar! 🎉

