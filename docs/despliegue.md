# Guia de despliegue express

## 1. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Entrega inicial MoneyMATE"
git branch -M main
git remote add origin PON_AQUI_EL_ENLACE_DE_TU_REPO.git
git push -u origin main
```

## 2. Desplegar backend

Opcion sencilla: Render, Railway o cualquier servicio que ejecute Docker.

Variables de entorno recomendadas:

```text
SECRET_KEY=pon-una-clave-larga
ACCESS_TOKEN_EXPIRE_MINUTES=120
DATABASE_URL=sqlite:///./data/money_mate.db
BACKEND_CORS_ORIGINS=https://PON_AQUI_TU_FRONTEND
```

En Render puedes crear un Web Service desde el repositorio y usar `backend/Dockerfile`.

## 3. Desplegar frontend web

En `frontend/.env` cambia:

```text
EXPO_PUBLIC_API_URL=https://PON_AQUI_TU_BACKEND/api
```

Genera la web estatica:

```bash
cd frontend
npm install
npm run build:web
```

Publica la carpeta `dist` en Netlify, Vercel, Expo EAS Hosting o un hosting estatico.

## 4. Comprobaciones antes de entregar

- El enlace del frontend abre desde el movil.
- El login demo funciona.
- La API `/health` responde `ok`.
- Las graficas cargan datos.
- Los enlaces del README estan actualizados.
- La documentacion tiene tu nombre real.
