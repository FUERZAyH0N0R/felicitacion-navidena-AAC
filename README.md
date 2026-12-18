# Felicitación navideña con Astro y React

Página web de felicitación navideña hecha con Astro y React. Muestra una tarjeta con un mensaje de felicitación, un árbol de Navidad con luces que se pueden encender y apagar y una lista de deseos para el próximo año. El diseño se adapta a móvil y ordenador.

## Componentes

Componentes de Astro:

- Cabecera.astro: título y subtítulo de la página.
- TarjetaFelicitacion.astro: tarjeta con el mensaje. Recibe por props titulo, mensaje y firma.
- Deseos.astro: lista de deseos para el próximo año.
- Pie.astro: pie de página. Recibe por props el año.

Componente de React:

- ArbolLuces.jsx: árbol con luces. Usa useState para encenderlas y apagarlas y se activa con la directiva client:load.

## Estructura

```
src/
  components/
  layouts/
  pages/
  styles/
```

## Ejecutar el proyecto

```
npm install
npm run dev
```

Después abrir http://localhost:4321 en el navegador.

## Autor

Alejandro Alonso Cubillo