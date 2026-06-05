# MoneyMATE: tu dinero, tus metas

**Proyecto Final de Desarrollo de Aplicaciones Web (DAW)**  
**Alumno:** Jose Maria Silva Caro  
**Curso:** 2025/2026  
**Repositorio:** PON_AQUI_EL_ENLACE_DE_GITHUB  
**Proyecto desplegado:** PON_AQUI_EL_ENLACE_DEL_FRONTEND  
**API desplegada:** PON_AQUI_EL_ENLACE_DEL_BACKEND  

MoneyMATE es una aplicacion mobile-first para controlar ingresos, gastos y metas de ahorro. El usuario puede registrar movimientos, clasificarlos por categorias, crear objetivos de ahorro y consultar estadisticas visuales para entender mejor su situacion financiera.

> Importante antes de entregar: sustituye `TU NOMBRE Y APELLIDOS`, los enlaces de GitHub, Figma y despliegue, y revisa que la variable `EXPO_PUBLIC_API_URL` apunta a tu backend real.

## Indice

- [Introduccion](#introduccion)
- [Funcionalidades](#funcionalidades)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Guia de instalacion](#guia-de-instalacion)
- [Guia de uso](#guia-de-uso)
- [Enlaces del proyecto](#enlaces-del-proyecto)
- [Documentacion](#documentacion)
- [Conclusion](#conclusion)
- [Contribuciones-agradecimientos-y-referencias](#contribuciones-agradecimientos-y-referencias)
- [Licencia](#licencia)
- [Contacto](#contacto)

## Introduccion

El objetivo del proyecto es crear una herramienta sencilla y visual para que cualquier persona pueda gestionar su dinero desde el movil. La idea surge de una necesidad habitual: muchas personas registran gastos de forma desordenada o no saben cuanto pueden ahorrar cada mes. MoneyMATE centraliza esa informacion y la transforma en indicadores faciles de entender.

### Justificacion

El proyecto encaja con el ciclo de DAW porque incluye una aplicacion cliente, una API REST, persistencia en base de datos, autenticacion, autorizacion, documentacion tecnica y despliegue. Tambien permite demostrar conocimientos de programacion full-stack, diseno mobile-first y modelado de datos.

### Objetivos

- Registrar ingresos y gastos de forma rapida.
- Organizar movimientos por categorias.
- Crear metas de ahorro con fecha objetivo.
- Ver estadisticas mensuales y por categoria.
- Proteger la informacion de cada usuario mediante autenticacion JWT.
- Entregar una aplicacion preparada para ejecutarse localmente y desplegarse.

## Funcionalidades

- Registro e inicio de sesion de usuarios.
- Autenticacion con token JWT.
- Autorizacion por usuario: cada usuario solo accede a sus datos.
- CRUD de categorias.
- CRUD de transacciones.
- CRUD de metas de ahorro.
- Panel resumen con ingresos, gastos, balance y tasa de ahorro.
- Grafica mensual de ingresos y gastos.
- Grafica por categorias de gasto.
- Base de datos con relaciones, indices, restricciones y triggers de integridad.
- Interfaz mobile-first ejecutable en movil o navegador.

## Tecnologias utilizadas

### Front-end

- **React Native + Expo:** framework JavaScript para crear la aplicacion mobile-first y su version web.
- **NativeWind / Tailwind CSS:** framework de estilos basado en utilidades.
- **React Native Paper:** libreria de componentes visuales basada en Material Design.
- **React Native Chart Kit:** libreria de graficas.
- **AsyncStorage:** persistencia local del token.

### Back-end

- **FastAPI:** framework Python para crear una API REST rapida y documentada.
- **SQLAlchemy:** ORM para trabajar con la base de datos.
- **SQLite en local / PostgreSQL en despliegue:** motor de datos. El codigo esta preparado para cambiar `DATABASE_URL`.
- **JWT + hashing de contrasenas:** autenticacion y proteccion de rutas.
- **Uvicorn:** servidor ASGI.

## Arquitectura del proyecto

```text
money-mate-tfg/
├── backend/              # API REST FastAPI
├── frontend/             # App Expo React Native
├── docs/                 # Documentacion tecnica y guion de video
├── docker-compose.yml    # Ejecucion rapida del backend con Docker
├── README.md             # Documento principal del repositorio
└── LICENSE               # Licencia MIT
```

## Guia de instalacion

### Requisitos previos

- Python 3.11 o superior.
- Node.js 20 o superior.
- npm.
- Git.
- Opcional: Docker Desktop.

### 1. Clonar el repositorio

```bash
git clone PON_AQUI_EL_ENLACE_DE_GITHUB
cd money-mate-tfg
```

### 2. Configurar y ejecutar el backend

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
python seed.py
uvicorn app.main:app --reload
```

La API queda disponible en:

```text
http://127.0.0.1:8000
```

La documentacion interactiva de FastAPI queda disponible en:

```text
http://127.0.0.1:8000/docs
```

### 3. Configurar y ejecutar el frontend

Abre otra terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run start
```

Para abrirlo en navegador:

```bash
npm run web
```

### 4. Usuario demo

Despues de ejecutar `python seed.py`, puedes usar:

```text
Email: demo@moneymate.local
Password: Demo1234!
```

## Guia de uso

1. Abre la aplicacion desde el movil o navegador.
2. Registrate o inicia sesion con el usuario demo.
3. En el panel principal consulta balance, ingresos, gastos y tasa de ahorro.
4. En la pantalla de movimientos crea ingresos o gastos.
5. En metas crea un objetivo, por ejemplo "Viaje de fin de curso".
6. Actualiza el progreso de cada meta.
7. En estadisticas revisa la evolucion mensual y los gastos por categoria.
8. Cierra sesion desde el perfil.

## Enlaces del proyecto

- Repositorio: PON_AQUI_EL_ENLACE_DE_GITHUB
- Front-end desplegado: PON_AQUI_EL_ENLACE_DEL_FRONTEND
- Back-end desplegado: PON_AQUI_EL_ENLACE_DEL_BACKEND
- Figma: PON_AQUI_EL_ENLACE_DE_FIGMA
- Documentacion: [docs/documentacion.md](docs/documentacion.md)

## Documentacion

La documentacion tecnica completa se encuentra en:

- [Documentacion final](docs/documentacion.md)
- [Casos de prueba](docs/casos-prueba.md)
- [Guion para el video](docs/guion-video.md)
- [Guia de despliegue](docs/despliegue.md)

## Conclusion

MoneyMATE cumple los requisitos minimos planteados: tiene frontend mobile-first, backend con framework, autenticacion y autorizacion, base de datos consistente con indices y triggers, metodos comentados, documentacion tecnica, casos de prueba y estructura preparada para repositorio y despliegue. El resultado es una aplicacion sencilla pero completa, adecuada para demostrar competencias de DAW.

## Contribuciones, agradecimientos y referencias

Proyecto desarrollado como Trabajo Final de Grado del ciclo de Desarrollo de Aplicaciones Web. Se agradece al profesorado del modulo por los contenidos impartidos sobre desarrollo full-stack, bases de datos, despliegue y documentacion.

Referencias principales:

- Documentacion oficial de FastAPI.
- Documentacion oficial de Expo.
- Documentacion oficial de React Native Paper.
- Documentacion oficial de NativeWind.

## Licencia

Este proyecto se publica con licencia MIT. Consulta el archivo [LICENSE](LICENSE).

## Contacto

**Alumno:** Jose Maria Silva Caro  
**Email:** josemaria.silva@a.vedrunasevillasj.es  
**GitHub:** TU_USUARIO_DE_GITHUB
