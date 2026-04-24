# Publicar FitFatLab Frontend en GitHub

Esta guía deja el frontend como proyecto separado del backend, pero conectado por API.

## 1. Estructura recomendada

Este directorio ya puede funcionar como repo independiente:

```text
FitFatLab-Frontend/
└── frontend/
    ├── src/
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── .gitignore
    ├── .env.example
    └── README.md
```

## 2. Antes de subir a GitHub

No subas:

- `node_modules/`
- `dist/`
- `.env`

Ya quedaron cubiertos en `.gitignore`.

Si esos directorios ya existen localmente, no hay problema; Git simplemente no debería trackearlos.

## 3. Crear archivo `.env`

En local crea:

```bash
cp .env.example .env
```

Contenido esperado:

```env
VITE_API_URL=http://localhost:8080
```

## 4. Probar localmente antes de subir

### Frontend

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

### Backend

El backend debe estar corriendo en `http://localhost:8080`.

## 5. Inicializar Git en este frontend

Si este directorio todavía no es repo:

```bash
cd /home/nicky/FitFatLab/FitFatLab-Frontend/frontend
git init
git add .
git commit -m "feat: initialize fitfatlab frontend"
```

## 6. Crear repo en GitHub

Crea un repo nuevo, por ejemplo:

- `fitfatlab-frontend`

Luego conecta el remoto:

```bash
git remote add origin <TU_URL_DE_GITHUB>
git branch -M main
git push -u origin main
```

## 7. Flujo recomendado con backend separado

### Backend repo
- vive aparte
- corre en puerto `8080`
- expone la API

### Frontend repo
- vive aparte
- corre en puerto `5173`
- consume la API vía `VITE_API_URL`

## 8. Checklist rápido antes de hacer push

- [ ] `npm install`
- [ ] `npm run typecheck`
- [ ] `npm run build`
- [ ] `.env` no está staged
- [ ] `node_modules/` no está staged
- [ ] `dist/` no está staged
- [ ] backend responde en `http://localhost:8080`

## 9. Comandos útiles

Ver estado:

```bash
git status
```

Ver qué se va a subir:

```bash
git diff --stat --cached
```

## 10. Recomendación

Para GitHub deja este frontend como repo independiente y mantén el backend en otro repo. La conexión entre ambos debe vivir solo por:

- `VITE_API_URL`
- CORS
- contrato de API

