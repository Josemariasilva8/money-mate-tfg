# Endpoints principales

## Auth

- `POST /api/auth/register`: crea usuario.
- `POST /api/auth/login`: devuelve JWT.
- `GET /api/auth/me`: devuelve usuario autenticado.

## Categorias

- `GET /api/categories`: lista categorias del usuario.
- `POST /api/categories`: crea categoria.
- `DELETE /api/categories/{id}`: elimina categoria si no tiene movimientos.

## Movimientos

- `GET /api/transactions`: lista movimientos.
- `POST /api/transactions`: crea movimiento.
- `PUT /api/transactions/{id}`: actualiza movimiento.
- `DELETE /api/transactions/{id}`: elimina movimiento.

## Metas

- `GET /api/goals`: lista metas.
- `POST /api/goals`: crea meta.
- `PUT /api/goals/{id}`: actualiza meta.
- `DELETE /api/goals/{id}`: elimina meta.

## Estadisticas

- `GET /api/stats/summary`: resumen financiero.
- `GET /api/stats/monthly`: datos mensuales.
- `GET /api/stats/categories`: gastos por categoria.
