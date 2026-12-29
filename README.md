# Ludoteca Tan - Frontend

Aplicación web para la gestión de una ludoteca, desarrollada con Angular y Angular Material. Se conecta a la API REST del proyecto `ludoteca-back`.

## Tecnologías

- Angular con componentes standalone y signals
- TypeScript
- Angular Material
- SCSS
- Prettier

## Pantallas incluidas

- Catálogo de juegos en `/games`: listado en tarjetas con filtros por título y categoría, creación y edición de juegos.
- Categorías en `/categories`: listado simple con alta, edición y borrado con confirmación.
- Autores en `/authors`: listado paginado con alta, edición y borrado con confirmación.
- Clientes en `/customers`: listado simple con alta, edición, borrado y validación de nombres duplicados.
- Préstamos en `/loans`: listado paginado con filtros por juego, cliente y fecha activa, alta, edición, borrado y validaciones de fechas y límites de préstamo.

## Estructura del proyecto

El código principal se encuentra en `src/app`:

- `core`: cabecera de navegación, diálogo genérico de confirmación, modelos de paginación, helper de validación y adaptador de fechas en formato español.
- `category`: servicio, modelo y componentes de listado y edición de categorías.
- `author`: servicio, modelo y componentes de listado paginado y edición de autores.
- `game`: servicio, modelo y componentes de listado filtrado, tarjeta de juego y edición.
- `customer`: servicio, modelo y componentes de listado y edición de clientes.
- `loan`: servicio, modelos y componentes de listado paginado con filtros y edición de préstamos.

## Cómo ejecutar

Requisitos: Node.js, npm y tener arrancado el backend en `http://localhost:8080`.

Instalar dependencias:

```bash
npm install
```

Arrancar el servidor de desarrollo:

```bash
npm start
```

La aplicación queda disponible en `http://localhost:4200`.
