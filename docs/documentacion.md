# MoneyMATE: documentacion final del proyecto

**Ciclo:** Desarrollo de Aplicaciones Web (DAW)  
**Alumno:**Jose Maria Silva Caro
**Proyecto:** MoneyMATE: tu dinero, tus metas  
**Curso:** 2025/2026  

---

## Indice

1. [Landing page del proyecto](#1-landing-page-del-proyecto)
2. [Descripcion general](#2-descripcion-general)
3. [Objetivos](#3-objetivos)
4. [Tecnologias](#4-tecnologias)
5. [Arquitectura funcional](#5-arquitectura-funcional)
6. [Base de datos e integridad](#6-base-de-datos-e-integridad)
7. [Diagrama de casos de uso](#7-diagrama-de-casos-de-uso)
8. [Diagrama de clases](#8-diagrama-de-clases)
9. [Diagrama Entidad-Relacion](#9-diagrama-entidad-relacion)
10. [Diagrama de componentes](#10-diagrama-de-componentes)
11. [Diagrama de actividades](#11-diagrama-de-actividades)
12. [Diagrama de secuencia](#12-diagrama-de-secuencia)
13. [Diagrama de despliegue](#13-diagrama-de-despliegue)
14. [Casos de prueba](#14-casos-de-prueba)
15. [Conclusiones](#15-conclusiones)

---

## 1. Landing page del proyecto

# MoneyMATE

### Tu dinero, tus metas

MoneyMATE es una aplicacion mobile-first creada como Proyecto Final de Desarrollo de Aplicaciones Web. Permite al usuario registrar ingresos y gastos, organizar movimientos por categorias, crear metas de ahorro y visualizar estadisticas para mejorar sus decisiones financieras.

**DAW - Desarrollo de Aplicaciones Web**  
**Alumno:** TU NOMBRE Y APELLIDOS

---

## 2. Descripcion general

La aplicacion se divide en dos partes principales:

- **Front-end:** aplicacion React Native con Expo, diseno mobile-first, NativeWind y React Native Paper.
- **Back-end:** API REST con FastAPI, autenticacion JWT, autorizacion por usuario y persistencia en base de datos relacional.

El sistema se plantea para que cada usuario solo pueda acceder a su propia informacion. Las transacciones, categorias y metas se relacionan siempre con el usuario autenticado.

## 3. Objetivos

### Objetivo principal

Desarrollar una aplicacion funcional de gestion financiera personal que permita controlar gastos, ingresos y metas de ahorro desde el movil.

### Objetivos especificos

- Crear una API REST segura con FastAPI.
- Implementar autenticacion y autorizacion con JWT.
- Modelar una base de datos consistente.
- Crear indices y triggers de integridad.
- Disenar una interfaz mobile-first.
- Mostrar estadisticas visuales.
- Documentar el proyecto con diagramas y casos de prueba.

## 4. Tecnologias

| Capa | Tecnologia | Uso |
|---|---|---|
| Front-end | React Native | Interfaz mobile-first |
| Front-end | Expo | Ejecucion en movil y web |
| CSS | NativeWind / Tailwind CSS | Framework de estilos |
| Componentes | React Native Paper | Componentes Material Design |
| Graficas | React Native Chart Kit | Estadisticas visuales |
| Back-end | FastAPI | API REST |
| Base de datos | SQLite local / PostgreSQL posible | Persistencia relacional |
| ORM | SQLAlchemy | Modelado y consultas |
| Seguridad | JWT + hashing | Autenticacion y proteccion |
| Despliegue | Render / Railway + Expo web | Publicacion |

## 5. Arquitectura funcional

El usuario interactua con la app desde un movil o navegador. La app envia peticiones HTTP a la API. La API valida el token JWT, comprueba permisos y consulta la base de datos. La respuesta vuelve al front-end en formato JSON.

Flujo general:

1. El usuario se registra o inicia sesion.
2. La API genera un token JWT.
3. La app guarda el token en almacenamiento local.
4. En cada peticion privada se envia el token en la cabecera `Authorization`.
5. La API comprueba el usuario y devuelve solo sus datos.

## 6. Base de datos e integridad

### Tablas principales

- `users`: usuarios registrados.
- `categories`: categorias de ingresos y gastos.
- `transactions`: movimientos financieros.
- `goals`: metas de ahorro.

### Indices

- `users.email`: busqueda rapida y unicidad de email.
- `ix_categories_user_type`: listar categorias por usuario y tipo.
- `ix_transactions_user_date`: consultar movimientos por usuario y fecha.
- `ix_transactions_user_type`: filtrar ingresos o gastos.
- `ix_transactions_user_category`: estadisticas por categoria.
- `ix_goals_user_status`: filtrar metas activas, pausadas o completadas.

### Restricciones y triggers

El modelo incluye restricciones `CHECK`, claves foraneas y triggers:

- Un movimiento siempre debe tener importe positivo.
- Una meta siempre debe tener objetivo mayor que cero.
- El progreso de una meta no puede ser negativo.
- El progreso de una meta no puede superar el objetivo.
- Cuando el progreso llega al objetivo, el trigger cambia la meta a `completed`.
- Las categorias no pueden borrarse si existen movimientos asociados.

## 7. Diagrama de casos de uso

```mermaid
flowchart LR
    U[Usuario]
    A[Administrador]

    U --> UC1[Registrarse]
    U --> UC2[Iniciar sesion]
    U --> UC3[Gestionar movimientos]
    U --> UC4[Gestionar categorias]
    U --> UC5[Crear metas de ahorro]
    U --> UC6[Actualizar progreso de metas]
    U --> UC7[Consultar estadisticas]
    U --> UC8[Cerrar sesion]

    A --> UC9[Revisar estado de la API]
```

## 8. Diagrama de clases

```mermaid
classDiagram
    class User {
        int id
        string full_name
        string email
        string hashed_password
        string role
        bool is_active
        datetime created_at
    }

    class Category {
        int id
        string name
        string type
        string color
        string icon
        int user_id
    }

    class Transaction {
        int id
        string description
        float amount
        string type
        date movement_date
        string notes
        int user_id
        int category_id
    }

    class Goal {
        int id
        string name
        float target_amount
        float current_amount
        date target_date
        string status
        int user_id
    }

    User "1" --> "0..*" Category
    User "1" --> "0..*" Transaction
    User "1" --> "0..*" Goal
    Category "1" --> "0..*" Transaction
```

## 9. Diagrama Entidad-Relacion

```mermaid
erDiagram
    USERS ||--o{ CATEGORIES : owns
    USERS ||--o{ TRANSACTIONS : owns
    USERS ||--o{ GOALS : owns
    CATEGORIES ||--o{ TRANSACTIONS : groups

    USERS {
        int id PK
        string full_name
        string email UK
        string hashed_password
        string role
        bool is_active
        datetime created_at
    }

    CATEGORIES {
        int id PK
        string name
        string type
        string color
        string icon
        int user_id FK
    }

    TRANSACTIONS {
        int id PK
        string description
        float amount
        string type
        date movement_date
        string notes
        int user_id FK
        int category_id FK
    }

    GOALS {
        int id PK
        string name
        float target_amount
        float current_amount
        date target_date
        string status
        int user_id FK
    }
```

## 10. Diagrama de componentes

```mermaid
flowchart TB
    subgraph Cliente
        App[Expo React Native]
        Screens[Pantallas]
        Components[Componentes UI]
        AuthContext[AuthContext]
        ApiClient[Cliente API]
    end

    subgraph Servidor
        FastAPI[FastAPI App]
        Routers[Routers REST]
        Security[JWT y hashing]
        ORM[SQLAlchemy]
    end

    subgraph Datos
        DB[(SQLite / PostgreSQL)]
        Triggers[Triggers e indices]
    end

    App --> Screens
    Screens --> Components
    Screens --> AuthContext
    Screens --> ApiClient
    ApiClient --> FastAPI
    FastAPI --> Routers
    Routers --> Security
    Routers --> ORM
    ORM --> DB
    DB --> Triggers
```

## 11. Diagrama de actividades

```mermaid
flowchart TD
    Start([Inicio]) --> Login{Usuario autenticado?}
    Login -- No --> Form[Mostrar login/registro]
    Form --> Auth[Enviar credenciales]
    Auth --> Token{Token valido?}
    Token -- No --> Error[Mostrar error]
    Error --> Form
    Token -- Si --> Dashboard[Mostrar panel]
    Login -- Si --> Dashboard
    Dashboard --> Action{Accion del usuario}
    Action --> CreateTx[Crear movimiento]
    Action --> CreateGoal[Crear meta]
    Action --> Stats[Consultar estadisticas]
    CreateTx --> Validate[Validar datos]
    CreateGoal --> Validate
    Validate --> Save[Guardar en BD]
    Save --> Dashboard
    Stats --> Dashboard
```

## 12. Diagrama de secuencia

```mermaid
sequenceDiagram
    actor Usuario
    participant App as App React Native
    participant API as FastAPI
    participant DB as Base de datos

    Usuario->>App: Completa formulario de movimiento
    App->>API: POST /api/transactions con JWT
    API->>API: Valida token y usuario
    API->>DB: Comprueba categoria del usuario
    DB-->>API: Categoria valida
    API->>DB: Inserta movimiento
    DB-->>API: Movimiento creado
    API-->>App: JSON del movimiento
    App-->>Usuario: Actualiza listado y resumen
```

## 13. Diagrama de despliegue

```mermaid
flowchart TB
    User[Usuario movil o navegador]
    Front[Frontend Expo Web / Hosting]
    Back[Backend FastAPI / Render]
    DB[(Base de datos SQLite local o PostgreSQL)]

    User -->|HTTPS| Front
    Front -->|HTTPS JSON| Back
    Back -->|SQL| DB
```

## 14. Casos de prueba

| ID | Caso | Pasos | Resultado esperado |
|---|---|---|---|
| CP-01 | Registro correcto | Introducir nombre, email nuevo y contrasena valida | Usuario creado y sesion iniciada |
| CP-02 | Login correcto | Introducir email y contrasena validos | Se muestra el panel principal |
| CP-03 | Login incorrecto | Introducir contrasena erronea | La API devuelve error 401 |
| CP-04 | Crear gasto | Rellenar descripcion, importe, fecha y categoria de gasto | Movimiento guardado y visible |
| CP-05 | Crear ingreso | Rellenar ingreso con categoria de ingreso | Movimiento guardado y balance actualizado |
| CP-06 | Importe invalido | Crear movimiento con importe 0 o negativo | La API rechaza la peticion |
| CP-07 | Crear meta | Crear meta con objetivo positivo | Meta visible en pantalla de metas |
| CP-08 | Progreso invalido | Progreso mayor que objetivo | La API rechaza la peticion |
| CP-09 | Completar meta | Actualizar progreso hasta el objetivo | Estado cambia a completed |
| CP-10 | Estadisticas | Crear varios gastos por categoria | Grafica agrupa importes correctamente |
| CP-11 | Autorizacion | Usar token de otro usuario | No se muestran datos ajenos |
| CP-12 | Cierre de sesion | Pulsar cerrar sesion | Token eliminado y vuelta a login |

## 15. Conclusiones

MoneyMATE demuestra un flujo completo de desarrollo full-stack: diseno de datos, API REST, autenticacion, autorizacion, interfaz mobile-first, consumo de servicios, documentacion y despliegue. La aplicacion es ampliable con funciones futuras como presupuestos mensuales, exportacion CSV, notificaciones o sincronizacion bancaria.
