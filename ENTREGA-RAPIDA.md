# Entrega rapida MoneyMATE

## 1. Personalizar datos

Busca y reemplaza en todo el proyecto:

- `TU NOMBRE Y APELLIDOS`
- `TU_EMAIL`
- `TU_USUARIO_DE_GITHUB`
- `PON_AQUI_EL_ENLACE_DE_GITHUB`
- `PON_AQUI_EL_ENLACE_DEL_FRONTEND`
- `PON_AQUI_EL_ENLACE_DEL_BACKEND`
- `PON_AQUI_EL_ENLACE_DE_FIGMA`

## 2. Probar backend local

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python seed.py
uvicorn app.main:app --reload
```

En macOS o Linux cambia `copy` por `cp` y usa `source .venv/bin/activate`.

Comprueba:

- `http://127.0.0.1:8000/health`
- `http://127.0.0.1:8000/docs`

## 3. Probar frontend local

```bash
cd frontend
npm install
copy .env.example .env
npm run web
```

Si usas macOS o Linux cambia `copy` por `cp`.

Login demo:

- Email: `demo@moneymate.local`
- Password: `Demo1234!`

## 4. Subir a GitHub

```bash
git init
git add .
git commit -m "Entrega TFG MoneyMATE"
git branch -M main
git remote add origin TU_REPO.git
git push -u origin main
```

## 5. Desplegar

Backend: Render, Railway o servicio Docker usando `backend/Dockerfile`.

Frontend: Expo EAS Hosting, Netlify o Vercel. Antes cambia en `frontend/.env`:

```text
EXPO_PUBLIC_API_URL=https://TU_BACKEND/api
```

Luego:

```bash
cd frontend
npm run build:web
```

Publica la carpeta `dist`.

## 6. Crear Figma express

Haz 6 frames de movil copiando visualmente la app:

1. Login
2. Panel
3. Movimientos
4. Metas
5. Estadisticas
6. Perfil

Pega el enlace en README.md y docs/figma-placeholder.md.

## 7. Grabar video

Usa `docs/guion-video.md`. Duracion maxima: 15 minutos.

Orden recomendado:

1. Documentacion: 4 o 5 minutos.
2. App y funcionalidades: 9 o 10 minutos.
3. Cierre: 1 minuto.
