# Configuración de Git y GitHub para el Proyecto

## 🚀 Guía Paso a Paso para Configurar el Versionamiento

### 1. Inicializar Git (Si no está inicializado)

```bash
# Verificar si Git ya está inicializado
git status

# Si no está inicializado, ejecutar:
git init
```

### 2. Configurar Usuario Git

```bash
# Configurar nombre de usuario
git config user.name "Tu Nombre Completo"

# Configurar email
git config user.email "tu.email@ejemplo.com"

# Verificar configuración
git config --list
```

### 3. Crear Repositorio en GitHub

1. Ve a https://github.com
2. Click en "New repository"
3. Nombre: `PractCodeSegu-app`
4. Descripción: "Aplicación móvil con integración cloud y codificación segura"
5. **NO** inicializar con README (ya lo tenemos)
6. Click en "Create repository"

### 4. Conectar Repositorio Local con GitHub

```bash
# Agregar origen remoto (reemplaza TU-USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU-USUARIO/PractCodeSegu-app.git

# Verificar remoto
git remote -v
```

### 5. Crear .gitignore (Si no existe)

El archivo `.gitignore` ya está creado. Verifica que contenga:

```gitignore
node_modules
.env
.env.local
dist
```

### 6. Primer Commit y Push

```bash
# Agregar todos los archivos
git add .

# Ver qué archivos se agregarán
git status

# Hacer commit inicial
git commit -m "chore: initial project setup with Ionic + Vue"

# Renombrar rama a main (si es necesario)
git branch -M main

# Push a GitHub
git push -u origin main
```

### 7. Crear Rama de Desarrollo

```bash
# Crear rama develop
git checkout -b develop

# Push de develop a GitHub
git push -u origin develop
```

### 8. Agregar Etiquetas (Tags) de Versión

```bash
# Crear tag de versión inicial
git tag -a v1.0.0 -m "Release version 1.0.0 - Initial production release"

# Ver tags creados
git tag -l

# Push de tags a GitHub
git push origin --tags
```

---

## 📋 Workflow Diario de Desarrollo

### Crear Nueva Feature

```bash
# 1. Asegurarte de estar en develop actualizado
git checkout develop
git pull origin develop

# 2. Crear rama de feature
git checkout -b feature/nombre-feature

# 3. Hacer cambios y commits
git add .
git commit -m "feat: descripción de la feature"

# 4. Push de la feature
git push origin feature/nombre-feature
```

### Merge de Feature a Develop

```bash
# 1. Cambiar a develop
git checkout develop

# 2. Pull cambios recientes
git pull origin develop

# 3. Merge de feature
git merge feature/nombre-feature

# 4. Push a develop
git push origin develop

# 5. Eliminar rama de feature (opcional)
git branch -d feature/nombre-feature
git push origin --delete feature/nombre-feature
```

### Crear Release

```bash
# 1. Asegurarte de estar en main
git checkout main

# 2. Pull cambios recientes
git pull origin main

# 3. Merge de develop a main
git merge develop

# 4. Crear tag de versión
npm run version:minor  # o version:major, version:patch

# 5. Push main con tags
git push origin main --tags
```

---

## 🏷️ Convención de Mensajes de Commit

### Formato

```
<tipo>(<alcance>): <descripción corta>

<descripción larga (opcional)>

<footer (opcional)>
```

### Tipos de Commit

| Tipo | Uso | Ejemplo |
|------|-----|---------|
| `feat` | Nueva característica | `feat(auth): add JWT authentication` |
| `fix` | Corrección de bug | `fix(validators): correct email regex` |
| `docs` | Documentación | `docs: update README` |
| `style` | Formato (no afecta código) | `style: format with prettier` |
| `refactor` | Refactorización | `refactor: simplify auth logic` |
| `test` | Tests | `test: add unit tests` |
| `chore` | Tareas de mantenimiento | `chore: update dependencies` |

### Ejemplos Completos

```bash
# Feature completa
git commit -m "feat(crud): implement task management

- Add create task functionality
- Add update task functionality
- Add delete task functionality
- Add task list view with filtering

Closes #123"

# Bug fix
git commit -m "fix(auth): resolve token expiration issue

The token was not being refreshed correctly when expired.
Now implements automatic refresh using refresh token.

Fixes #456"

# Documentación
git commit -m "docs: add API documentation

- Document all REST endpoints
- Add request/response examples
- Include authentication flow diagram"
```

---

## 🔄 Versionamiento Semántico

### Formato: MAJOR.MINOR.PATCH

```
v1.2.3
│ │ │
│ │ └─── PATCH: Bug fixes (1.2.3 → 1.2.4)
│ └───── MINOR: New features (1.2.3 → 1.3.0)
└─────── MAJOR: Breaking changes (1.2.3 → 2.0.0)
```

### Uso de Scripts NPM

```bash
# Incrementar PATCH (bug fixes)
npm run version:patch

# Incrementar MINOR (new features)
npm run version:minor

# Incrementar MAJOR (breaking changes)
npm run version:major

# Build y release automático
npm run release
```

### Cuándo Usar Cada Versión

**PATCH (0.0.X)**:
- Correcciones de bugs
- Mejoras de rendimiento
- Actualizaciones de seguridad
- Cambios internos sin afectar API

**MINOR (0.X.0)**:
- Nuevas características
- Mejoras a características existentes
- Deprecación de funcionalidades (con aviso)
- Cambios retrocompatibles en API

**MAJOR (X.0.0)**:
- Cambios que rompen compatibilidad
- Eliminación de funcionalidades deprecadas
- Cambios grandes en arquitectura
- Cambios en API que requieren actualización de código

---

## 📊 Comandos Útiles de Git

### Visualización

```bash
# Ver historial de commits
git log

# Ver historial con gráfico
git log --oneline --graph --decorate --all

# Ver cambios en un archivo
git log -p archivo.ts

# Ver quién modificó cada línea de un archivo
git blame archivo.ts
```

### Información de Estado

```bash
# Ver estado actual
git status

# Ver ramas locales
git branch

# Ver todas las ramas (local y remoto)
git branch -a

# Ver tags
git tag -l
```

### Trabajo con Ramas

```bash
# Crear rama
git branch nombre-rama

# Cambiar a rama
git checkout nombre-rama

# Crear y cambiar a rama en un comando
git checkout -b nombre-rama

# Eliminar rama local
git branch -d nombre-rama

# Eliminar rama remota
git push origin --delete nombre-rama
```

### Sincronización

```bash
# Obtener cambios del remoto (sin merge)
git fetch origin

# Obtener y hacer merge
git pull origin nombre-rama

# Subir cambios
git push origin nombre-rama

# Subir todos los tags
git push --tags
```

### Deshacer Cambios

```bash
# Deshacer cambios en archivo (antes de add)
git checkout -- archivo.ts

# Deshacer add (unstage)
git reset HEAD archivo.ts

# Deshacer último commit (mantiene cambios)
git reset --soft HEAD~1

# Deshacer último commit (elimina cambios)
git reset --hard HEAD~1

# Revertir commit (crea nuevo commit)
git revert <hash-commit>
```

### Stash (Guardar cambios temporalmente)

```bash
# Guardar cambios actuales
git stash

# Ver stash guardados
git stash list

# Aplicar último stash
git stash pop

# Aplicar stash específico
git stash apply stash@{0}
```

---

## 🎯 Checklist de Configuración Inicial

Marca cuando completes cada paso:

- [ ] Git inicializado (`git init`)
- [ ] Usuario configurado (`git config user.name` y `user.email`)
- [ ] .gitignore creado y configurado
- [ ] Repositorio creado en GitHub
- [ ] Remoto conectado (`git remote add origin`)
- [ ] Primer commit realizado
- [ ] Push a rama main
- [ ] Rama develop creada y pusheada
- [ ] Tag v1.0.0 creado
- [ ] README.md completo y pusheado

---

## 🚨 Errores Comunes y Soluciones

### Error: "remote: Repository not found"

**Solución**:
```bash
# Verificar URL del remoto
git remote -v

# Si es incorrecta, cambiarla
git remote set-url origin https://github.com/TU-USUARIO/PractCodeSegu-app.git
```

### Error: "Please tell me who you are"

**Solución**:
```bash
git config user.name "Tu Nombre"
git config user.email "tu.email@ejemplo.com"
```

### Error: "Your branch is ahead of 'origin/main'"

**Solución**:
```bash
# Push de los commits locales
git push origin main
```

### Error: Conflicto en merge

**Solución**:
```bash
# 1. Ver archivos en conflicto
git status

# 2. Abrir archivos y resolver conflictos manualmente
# (buscar marcas <<<<<<, =======, >>>>>>>)

# 3. Agregar archivos resueltos
git add archivo-resuelto.ts

# 4. Completar merge
git commit -m "Merge: resolve conflicts"
```

### Olvidé hacer commit en la rama correcta

**Solución**:
```bash
# Si aún no hiciste commit
git stash
git checkout rama-correcta
git stash pop

# Si ya hiciste commit
# 1. Copiar hash del commit (git log)
# 2. Cambiar a rama correcta
git checkout rama-correcta
# 3. Cherry-pick el commit
git cherry-pick <hash-commit>
# 4. Volver a rama incorrecta y deshacer
git checkout rama-incorrecta
git reset --hard HEAD~1
```

---

## 📚 Recursos Adicionales

- **Git Book**: https://git-scm.com/book/es/v2
- **GitHub Docs**: https://docs.github.com/es
- **Conventional Commits**: https://www.conventionalcommits.org/es
- **Semantic Versioning**: https://semver.org/lang/es/
- **Git Flow**: https://nvie.com/posts/a-successful-git-branching-model/

---

## 🎓 Para el Profesor

Este proyecto implementa las siguientes estrategias de versionamiento solicitadas:

✅ **Git Flow**: Ramas main, develop, feature/*, fix/*  
✅ **Conventional Commits**: Mensajes estructurados con tipo y alcance  
✅ **Semantic Versioning**: Formato MAJOR.MINOR.PATCH  
✅ **Tags**: Etiquetas de versión anotadas  
✅ **Commits Descriptivos**: Historial claro y documentado  
✅ **GitHub**: Repositorio público con documentación completa  

**Evidencias**:
- Git log con commits descriptivos
- Branches estructurados
- Tags de versión
- README.md completo
- .gitignore configurado
- Scripts de versionamiento en package.json

---

**Última actualización**: 12 de noviembre de 2024

