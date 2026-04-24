# FitFatLab Frontend

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Router](https://img.shields.io/badge/Router-React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

> Frontend web de FitFatLab para autenticación, dashboard coach, gestión de alumnos, rutinas, schedules y constructor nutricional.
> Este repositorio está pensado para vivir separado del backend, pero conectado a él vía API HTTP.

---

## Estado actual

### Ya implementado
- Bootstrap con React + Vite + TypeScript
- Enrutamiento con React Router
- Estilos base con Tailwind CSS
- Cliente HTTP centralizado con Axios
- Manejo básico de sesión con `localStorage`
- Login conectado al backend
- Register conectado al backend
- Layout compartido para auth
- Shell base para coach con sidebar + topbar
- Pantallas iniciales de:
  - login
  - register
  - recovery access
  - dashboard coach
  - students
  - routines
  - routine builder
  - schedules
  - nutrition builder
- Build de producción funcionando
- Typecheck funcionando

### Pendiente
- Integración real de datos para la mayoría de vistas coach
- Guards de rutas autenticadas más completos
- Manejo más robusto de refresh token
- Estado global / data fetching estructurado
- Responsive polishing fino
- Deploy público del frontend

---

## Arquitectura

Este frontend sigue una estructura modular simple orientada a crecer por dominios:

```text
frontend/
├── src/
│   ├── app/                 # bootstrap y router
│   ├── components/          # layouts y UI reusable
│   ├── features/            # lógica por dominio
│   ├── lib/                 # http client, storage y utilidades
│   └── pages/               # páginas/rutas concretas
├── .env.example
├── package.json
├── vite.config.ts
└── README.md
```

### Principios aplicados
- Separación por capas ligeras (`pages`, `components`, `features`, `lib`)
- Cliente HTTP centralizado
- Configuración por variables de entorno
- Layouts reutilizables para evitar duplicación
- Base visual consistente para auth y coach

---

## Stack

| Área | Tecnología |
|---|---|
| UI | React 19 |
| Bundler | Vite 7 |
| Lenguaje | TypeScript 5 |
| Routing | React Router DOM 6 |
| Estilos | Tailwind CSS 4 |
| HTTP | Axios |

---

## Setup local gratis

### Requisitos
- Node.js 20+
- npm 10+
- Backend de FitFatLab corriendo en local

### 1. Crear variables de entorno

```bash
cp .env.example .env
```

Contenido base:

```env
VITE_API_URL=http://localhost:8080
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar frontend en desarrollo

```bash
npm run dev
```

### 4. Abrir la app

```text
http://localhost:5173
```

### 5. Backend esperado

Por defecto este frontend intenta hablar con:

```text
http://localhost:8080
```

Entonces el backend debe estar corriendo y aceptando CORS desde:

- `http://localhost:5173`

---

## Variables de entorno

Puedes usar `.env.example` como referencia local:

| Variable | Propósito | Default local |
|---|---|---|
| `VITE_API_URL` | URL base del backend | `http://localhost:8080` |

> Si luego despliegas backend y frontend por separado, solo cambia `VITE_API_URL`.

---

## Rutas disponibles hoy

- `/login`
- `/register`
- `/recovery-access`
- `/coach/dashboard`
- `/coach/students`
- `/coach/routines`
- `/coach/routines/builder`
- `/coach/schedules`
- `/coach/nutrition/builder`

---

## Testing / validación

### Validar el proyecto

```bash
npm run typecheck
npm run build
```

### Qué se está validando hoy
- Tipado TypeScript
- Resolución de imports y aliases
- Build de producción con Vite
- Integridad mínima del frontend antes de hacer push

---

## Integración con backend

La conexión principal está centralizada en:

```text
src/lib/http/api.ts
```

Hoy esa capa:
- usa `VITE_API_URL`
- apunta por defecto a `http://localhost:8080`
- inyecta bearer token desde `localStorage`

El módulo auth vive en:

```text
src/features/auth/api/authApi.ts
```

Endpoints usados actualmente:
- `POST /api/v1/auth/login`
- `POST /api/v1/users/register`

---

## Guía para GitHub

También quedó una guía rápida en:

```text
GITHUB_SETUP.md
```

Ahí está el paso a paso para:
- inicializar Git
- crear repo remoto
- hacer push correctamente
- evitar subir `node_modules`, `dist` y `.env`

---

## Decisiones importantes de configuración

### 1. Frontend separado del backend
Este repo está preparado para vivir como proyecto independiente y conectarse al backend solo por URL de API.

### 2. Configuración por entorno simple
La URL del backend se controla desde `.env`, evitando hardcodear ambientes.

### 3. Cliente HTTP centralizado
Toda la comunicación HTTP parte de un único punto para facilitar headers, auth y futuras interceptaciones.

### 4. Layouts compartidos
Se separó `AuthLayout` de `CoachShell` para evitar repetir estructura visual entre pantallas.

---

## Comandos útiles

```bash
# instalar dependencias
npm install

# correr en desarrollo
npm run dev

# validar tipos
npm run typecheck

# generar build
npm run build

# previsualizar build
npm run preview
```

---

## Roadmap que se seguirá con el paso del tiempo:

1. Conectar datos reales para todas las vistas coach
2. Agregar guards y flujo de sesión más robusto
3. Incorporar fetch/caching estructurado
4. Mejorar responsive y polish visual
5. Desplegar frontend + demo pública

---

## MVP Coach ya montado en frontend

### Módulos visibles hoy
- Auth
- Dashboard coach
- Gestión de alumnos
- Gestión de rutinas
- Constructor de rutinas
- Schedules
- Constructor de planes nutricionales

### Base técnica ya lista
- router
- layouts reutilizables
- cliente HTTP
- variables de entorno
- build productivo

---

## Autor

**Nicolás Andrés Betancur Ardila**  
Software Engineer en formación con foco en arquitectura de software.
