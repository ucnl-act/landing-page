# Landing Page - Actividad 2

Este proyecto corresponde a una **landing page** desarrollada como parte de la **Actividad 2** de la materia de **Desarrollo Web**, impartida en el **6to tetramestre** de la carrera de **Ingeniería en Desarrollo de Software**.

## Stack

- HTML5
- CSS3
- Tailwind CSS v4
- JavaScript (base para comportamiento futuro)
- npm (manejo de dependencias)
- Dos tazas de café

## Estructura del proyecto

- `src/index.html`: estructura principal de la landing page.
- `src/css/styles.css`: estilos base y ajustes personalizados.
- `src/css/input.css`: entrada de Tailwind.
- `src/css/output.css`: salida compilada de Tailwind (generada).
- `src/scripts/main.js`: script principal.

## Desarrollo local

1. Instalar dependencias:
   - `npm install`
2. Compilar Tailwind en modo watch:
   - `npx tailwindcss -i src/css/input.css -o src/css/output.css --watch`
3. Abrir `src/index.html` en el navegador.
