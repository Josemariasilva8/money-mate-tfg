# Casos de prueba - MoneyMATE

| ID | Modulo | Entrada | Accion | Resultado esperado | Estado |
|---|---|---|---|---|---|
| CP-01 | Auth | Nombre, email nuevo, contrasena valida | Registro | Usuario creado y categorias por defecto | Pendiente |
| CP-02 | Auth | Email existente, contrasena correcta | Login | Devuelve JWT y perfil | Pendiente |
| CP-03 | Auth | Email existente, contrasena incorrecta | Login | Error 401 | Pendiente |
| CP-04 | Categorias | Categoria duplicada | Crear categoria | Error 409 | Pendiente |
| CP-05 | Movimientos | Gasto positivo y categoria propia | Crear movimiento | Movimiento guardado | Pendiente |
| CP-06 | Movimientos | Importe negativo | Crear movimiento | Rechazo por validacion o trigger | Pendiente |
| CP-07 | Movimientos | Categoria de otro usuario | Crear movimiento | Error de autorizacion funcional | Pendiente |
| CP-08 | Metas | Objetivo positivo | Crear meta | Meta creada | Pendiente |
| CP-09 | Metas | Progreso mayor que objetivo | Actualizar meta | Error 400 o trigger | Pendiente |
| CP-10 | Metas | Progreso igual a objetivo | Actualizar meta | Estado completed | Pendiente |
| CP-11 | Stats | Movimientos variados | Consultar resumen | Totales correctos | Pendiente |
| CP-12 | UI | Movil o vista estrecha | Abrir app | Interfaz adaptada | Pendiente |
