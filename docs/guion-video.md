# Guion para video de exposicion - maximo 15 minutos

## Bloque 1: documentacion - 4 o 5 minutos

### 0:00 - 0:30 Presentacion

Hola, soy TU NOMBRE Y APELLIDOS, alumno de Desarrollo de Aplicaciones Web. Mi proyecto se llama MoneyMATE y es una aplicacion para gestionar dinero personal, registrar ingresos y gastos, crear metas de ahorro y consultar estadisticas.

### 0:30 - 1:30 Objetivo y tecnologias

Explico que el proyecto tiene un frontend mobile-first con React Native y Expo, estilos con NativeWind, componentes con React Native Paper y un backend con FastAPI. La base de datos usa SQLAlchemy y contiene usuarios, categorias, movimientos y metas.

### 1:30 - 2:30 Diagramas principales

Muestro el diagrama de casos de uso: registro, login, movimientos, categorias, metas, estadisticas y cierre de sesion. Despues muestro el diagrama Entidad-Relacion y explico que cada usuario tiene sus propios datos.

### 2:30 - 3:30 Seguridad e integridad

Explico que la aplicacion usa JWT. Al iniciar sesion, la API devuelve un token que el frontend envia en cada peticion. Tambien comento que hay restricciones, indices y triggers para impedir importes negativos y metas incoherentes.

### 3:30 - 5:00 Casos de prueba y despliegue

Muestro la tabla de casos de prueba y explico que se prueba registro, login, movimientos, metas, estadisticas y autorizacion. Finalmente, enseno la guia de despliegue y los enlaces de GitHub y de la aplicacion desplegada.

## Bloque 2: demostracion de la aplicacion - 9 o 10 minutos

### 5:00 - 6:00 Login y panel

Entro con el usuario demo y muestro el panel principal. Explico los indicadores: balance, ingresos, gastos, tasa de ahorro y evolucion mensual.

### 6:00 - 8:00 Movimientos

Creo un gasto nuevo. Explico que el formulario valida descripcion, importe, fecha, tipo y categoria. Luego creo un ingreso para demostrar ambos tipos. Muestro como el listado se actualiza.

### 8:00 - 10:00 Metas de ahorro

Creo una nueva meta, por ejemplo "Vacaciones". Explico objetivo, cantidad actual, fecha objetivo y estado. Uso el boton de sumar 50 EUR para demostrar el avance y la barra de progreso.

### 10:00 - 12:00 Estadisticas

Voy a estadisticas y muestro el progreso medio de metas, metas activas, metas completadas y gastos por categoria. Explico que estos datos vienen de endpoints especificos del backend.

### 12:00 - 13:30 Perfil y cierre de sesion

Muestro el perfil del usuario y cierro sesion. Explico que se elimina el token local y que las rutas privadas quedan protegidas.

### 13:30 - 15:00 Cierre

Resumen final: MoneyMATE cumple los requisitos del proyecto porque tiene frontend mobile-first, backend con autenticacion, base de datos consistente, documentacion, diagramas, casos de prueba y despliegue. Como mejoras futuras, se podrian anadir presupuestos, notificaciones y exportacion CSV.
