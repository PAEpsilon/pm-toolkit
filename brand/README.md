# Marca de PM Toolkit

## Idea

*Toolkit* es, literalmente, una caja de herramientas. La marca toma como referencia la herramienta profesional: color de carcasa, rotulación ancha y un amarillo que solo señala lo que hay que mirar. El producto se enseña funcionando, no con ilustraciones.

## Logo

Una **P** cuyo hueco ocupa una pieza amarilla: cada herramienta tiene su sitio en la caja.

- Archivo: `assets/logo.svg` (también es el favicon). En PNG: `brand/logo.png`.
- Junto al nombre: «PM Toolkit» en Archivo 700, ancho 114 %, en un solo color.
- Espacio libre alrededor: como mínimo, el ancho de la pieza amarilla. Tamaño mínimo: 16 px.
- No se cambia el color de la pieza, ni se redondea más, ni se le añaden sombras o degradados.

## Color

| Nombre | Valor | Uso |
|---|---|---|
| Petróleo | `#00606B` | Marca, botones, enlaces, barras de datos |
| Petróleo oscuro | `#0B2A2F` | Barra lateral de las herramientas, carrusel, piezas para redes |
| Niebla | `#EDF0F0` | Fondo general |
| Tinta | `#132023` | Texto |
| Señal | `#FFC21A` | Marca **una** cosa a la vez: la pestaña activa, la pieza del logo, el progreso |

El verde, el ámbar y el rojo se reservan para estados (cumple, aviso, error). El amarillo señal no se usa para texto sobre fondo claro: no tiene contraste suficiente.

Los valores están en `assets/marca.css`. Las imágenes que exportan la Matriz y el Roadmap llevan los colores escritos en su propio código; si cambias la paleta, cámbialos también allí.

## Tipografía

[Archivo](https://github.com/Omnibus-Type/Archivo), una sola familia variable (licencia OFL, incluida en `assets/fuentes/`).

- Titulares: peso 650, ancho 112-114 %.
- Texto e interfaz: peso 400 y 600, ancho 100 %.
- Cifras que se comparan: `font-variant-numeric: tabular-nums`.

Se sirve desde el propio sitio y no desde Google Fonts, para no hacer peticiones a terceros con los datos de quien visita la web.

## Forma

Esquinas de 2 a 4 px, líneas finas para separar y sin sombras decorativas. Sin emojis como iconos: si una herramienta necesita imagen, se enseña su resultado.

## Tono

Directo y de tú. Se dice qué hace cada cosa con palabras de producto, sin superlativos. Los botones dicen lo que pasa al pulsarlos: «Abrir Priorizador RICE», «Descargar imagen».

## Añadir una herramienta

1. En su `index.html`, enlaza `../assets/marca.css` antes de los estilos propios y usa sus variables.
2. En la portada, añade una `<article class="ficha">` al carrusel con su demostración en `assets/portada.js`, y una fila en la tabla «Del problema al roadmap».

## Piezas

`og-image.html` (1200 × 627), `linkedin-post.html` (1080 × 1080) y `logo-render.html` (512 × 512) son las plantillas de los PNG. Ábrelas a ese tamaño y captúralas.
