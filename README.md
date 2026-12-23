# PM Toolkit

Caja de herramientas gratuita y en español para Product Managers y equipos de producto. Seis métodos de trabajo listos para usar en el navegador, sin crear cuenta y sin que tus datos salgan de tu ordenador.

**Úsalas aquí: [paepsilon.github.io/pm-toolkit](https://paepsilon.github.io/pm-toolkit/)**

- **Gratis y sin registro.** Abres la página y empiezas.
- **En español.** Textos, ejemplos y explicaciones pensados para equipos que trabajan en español.
- **Privadas.** Todo se guarda en tu navegador. No hay servidor que reciba lo que escribes.
- **Te ayudan a hacerlo bien.** Varias herramientas revisan lo que escribes y te avisan de los errores típicos de cada método.
- **Conectadas.** Las iniciativas que puntúas en una herramienta pasan a la siguiente.

## Índice

- [Herramientas](#herramientas)
- [Cómo se conectan](#cómo-se-conectan)
- [Tus datos](#tus-datos)
- [Usar y desarrollar en local](#usar-y-desarrollar-en-local)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Cómo está hecho](#cómo-está-hecho) y limitaciones conocidas
- [Publicación](#publicación)
- [Contribuir](#contribuir)
- [Marca](#marca)
- [Créditos](#créditos)
- [Licencia](#licencia)

## Herramientas

| Momento | Herramienta | Para qué sirve | Exporta a |
|---|---|---|---|
| Entender | [Jobs to be Done](https://paepsilon.github.io/pm-toolkit/jobs-to-be-done/) | Describir qué intenta conseguir la persona, sin hablar de tu producto | Markdown, CSV, JSON |
| Entender | [Lean Inception Original](https://paepsilon.github.io/pm-toolkit/lean-inception-original/) | Alinear al equipo y definir el MVP en un taller | Markdown, JSON |
| Fijar el rumbo | [Generador de OKRs](https://paepsilon.github.io/pm-toolkit/generador-okrs/) | Escribir objetivos y resultados clave que midan cambios | Markdown, CSV, JSON |
| Priorizar | [Priorizador RICE](https://paepsilon.github.io/pm-toolkit/priorizador-rice/) | Ordenar iniciativas con una puntuación comparable | CSV, JSON |
| Priorizar | [Matriz Valor / Esfuerzo](https://paepsilon.github.io/pm-toolkit/matriz-valor-esfuerzo/) | Encontrar los quick wins de un vistazo | PNG, CSV, JSON |
| Planificar | [Roadmap Now / Next / Later](https://paepsilon.github.io/pm-toolkit/roadmap-now-next-later/) | Comunicar prioridades sin comprometer fechas | PNG, Markdown, CSV, JSON |

Todas comparten lo básico:

- Varios proyectos o listas, que se crean, renombran y borran desde la barra lateral.
- Un **ejemplo** para ver cómo funciona: una app de reservas de pádel inventada. En las herramientas que revisan lo que escribes, el ejemplo incluye algo mal escrito a propósito para que veas los avisos.
- Una **guía** plegable con la explicación del método y de dónde viene.
- **Copia de seguridad** en JSON, para guardarla o pasarla a otro ordenador.
- **CSV preparado para el Excel en español:** separador `;`, tildes correctas y protección contra fórmulas.

### Jobs to be Done

Escribe cada job de dos formas:

- **Job story:** *Cuando* [situación], *quiero* [motivación], *para* [resultado esperado].
- **Job statement:** verbo en infinitivo + objeto + contexto. Por ejemplo, «Encontrar pista libre para jugar cuando el grupo ya ha quedado».

Cada job se clasifica como funcional, emocional o social. Mientras escribes, una lista de comprobación te avisa si:

- mencionas la solución («app», «botón», «pantalla»…);
- describes a la persona en vez de la situación («como jugador…»);
- usas un verbo vago, como «gestionar» o «mejorar», o algo que no es un infinitivo;
- cuelas un criterio de éxito, como «rápido», «fácil» o «barato»;
- la motivación y el resultado dicen lo mismo, o la frase es demasiado larga.

### Lean Inception Original

Las 9 actividades del método original de Paulo Caroli, en orden:

1. Visión del producto
2. Es / No es / Hace / No hace
3. Objetivos del producto
4. Personas
5. Funcionalidades
6. Revisión técnica, de negocio y UX
7. Recorridos de usuario
8. Secuenciador
9. Canvas MVP

El **secuenciador** reparte las funcionalidades en olas y comprueba las reglas del método:

- Una ola tiene como máximo 3 tarjetas.
- Una ola no tiene más de 1 tarjeta roja.
- Una ola no tiene 3 tarjetas amarillas o rojas juntas.
- La suma de esfuerzo no supera 5 E.
- La suma de valor no baja de 4 $ y 4 ♥.
- Si una tarjeta depende de otra, la otra va en una ola anterior.

Después marcas la ola donde termina el MVP, y el resultado se lleva al Canvas MVP.

### Generador de OKRs

Cada objetivo lleva sus resultados clave, con punto de partida, meta y, si quieres, valor actual. La lista de comprobación avisa si:

- el objetivo lleva cifras o suena a proyecto («lanzar…»);
- un resultado clave es una tarea, no tiene cifra o le falta el punto de partida;
- un objetivo tiene un solo resultado clave o más de 5;
- hay más de 3 objetivos en el periodo.

Calcula el progreso de cada resultado clave y de cada objetivo, también cuando la meta es bajar (por ejemplo, de 4 a 2 minutos). Entiende los números en formato español: «1.200», «4,5», «35 %».

### Priorizador RICE

Puntúa cada iniciativa con **RICE = Alcance × Impacto × Confianza / Esfuerzo**. El ranking se reordena mientras escribes, y las iniciativas sin puntuar quedan aparte.

### Matriz Valor / Esfuerzo

Arrastra cada iniciativa a su sitio con el ratón, con el dedo o con las flechas del teclado. La matriz la clasifica en cuatro cuadrantes:

| | Poco esfuerzo | Mucho esfuerzo |
|---|---|---|
| **Mucho valor** | Quick wins: hazlas ya | Grandes apuestas: planifícalas |
| **Poco valor** | Rellenos: si sobra tiempo | Pozos de tiempo: evítalas o replantéalas |

Puede traer las iniciativas del Priorizador RICE y descargar la matriz como imagen, con la lista de cada cuadrante al lado.

### Roadmap Now / Next / Later

Tres columnas en vez de fechas:

- **Now:** en lo que el equipo ya está trabajando.
- **Next:** lo que viene cuando haya sitio.
- **Later:** lo que se quiere explorar.

Las tarjetas se arrastran entre columnas o se mueven con flechas. Cada una lleva el resultado que busca y, si quieres, el objetivo al que contribuye. La herramienta avisa si una tarjeta lleva una fecha («marzo», «Q2», «sprint 12»…), si le falta el resultado o si hay más de 5 cosas en Now. El roadmap se descarga como imagen para presentarlo.

## Cómo se conectan

Como todas las herramientas viven en la misma web, cada una puede leer lo que has guardado en las otras:

```
Priorizador RICE ──► Matriz Valor / Esfuerzo
        │
        └──────────► Roadmap Now / Next / Later ◄── Generador de OKRs
```

- La **Matriz** y el **Roadmap** tienen el botón «Traer del Priorizador RICE». Copian los nombres de las iniciativas, ordenadas por puntuación, sin repetir las que ya estén.
- En el **Roadmap**, el campo «Objetivo» sugiere los objetivos que hayas escrito en el **Generador de OKRs**.

Solo se leen datos. Ninguna herramienta modifica lo que has guardado en otra.

## Tus datos

**Lo que escribes se guarda en el `localStorage` de tu navegador y no se envía a ningún servidor.** Eso tiene tres consecuencias:

- Solo está en ese navegador y en ese ordenador. Para pasarlo a otro, usa «Guardar copia (.json)» e «Importar copia (.json)».
- Si borras los datos del navegador, se pierde. Descarga una copia de lo importante.
- Nadie más puede verlo, tampoco quien mantiene este proyecto.

Al importar una copia, la herramienta solo acepta los campos que conoce y recorta los textos demasiado largos.

| Herramienta | Clave en `localStorage` |
|---|---|
| Lean Inception Original | `lean-inception-v1` |
| Priorizador RICE | `priorizador-rice-v1` |
| Matriz Valor / Esfuerzo | `matriz-valor-esfuerzo-v1` |
| Jobs to be Done | `jobs-to-be-done-v1` |
| Generador de OKRs | `generador-okrs-v1` |
| Roadmap Now / Next / Later | `roadmap-nnl-v1` |

Si cambias el formato de los datos de una herramienta, mantén la clave y haz que siga leyendo lo que la gente ya tenga guardado, o crea una clave nueva (`-v2`) con su migración.

### Analítica

Contamos las visitas y qué botones se usan con [GoatCounter](https://www.goatcounter.com/), sin cookies y de forma anónima. Cada pulsación solo registra el nombre de la acción, por ejemplo `priorizador-rice/export-csv`, **nunca el contenido** de lo que escribes.

## Usar y desarrollar en local

No hace falta instalar nada ni compilar: son páginas HTML con su CSS y su JavaScript dentro.

1. Clona el repositorio:
   ```
   git clone https://github.com/PAEpsilon/pm-toolkit.git
   ```
2. Abre `index.html`, o el de la carpeta de cualquier herramienta, en el navegador.

Si al abrir los archivos directamente (`file://`) el navegador no carga la tipografía, sírvelos con cualquier servidor estático. Por ejemplo, con Node.js:

```
npx serve .
```

## Estructura del repositorio

```
pm-toolkit/
├── index.html                    Portada, con el carrusel y la tabla de herramientas
├── assets/
│   ├── marca.css                 Colores, tipografía y variables comunes
│   ├── portada.css               Estilos de la portada
│   ├── portada.js                Demostraciones interactivas del carrusel
│   ├── logo.svg                  Logo y favicon
│   ├── og-image.png              Imagen que se ve al compartir el enlace
│   └── fuentes/                  Tipografía Archivo y su licencia
├── brand/                        Guía de marca y plantillas de imágenes
├── lean-inception-original/      Una carpeta por herramienta, con su index.html
├── priorizador-rice/
├── matriz-valor-esfuerzo/
├── jobs-to-be-done/
├── generador-okrs/
└── roadmap-now-next-later/
```

## Cómo está hecho

- **HTML, CSS y JavaScript, sin frameworks ni dependencias.** Cada herramienta es un único `index.html` que se entiende leyéndolo de arriba abajo.
- **Sin servidor.** Todo ocurre en el navegador; por eso no hay cuentas ni base de datos.
- **Sin peticiones a terceros**, salvo el contador anónimo de visitas. La tipografía se sirve desde la propia web y no desde Google Fonts.
- **Las imágenes PNG** de la Matriz y del Roadmap se dibujan en un `<canvas>` dentro de tu navegador.
- **Accesibilidad:** en la Matriz y en el Roadmap, lo que se arrastra también se mueve con el teclado o con botones, y los avisos se leen como texto.
- **Diseño adaptable:** las herramientas se adaptan a la pantalla del móvil.
- **Seguridad:** todo lo que escribe el usuario se escapa antes de mostrarlo, y las importaciones se reconstruyen campo a campo.

### Limitaciones conocidas

- En el **secuenciador de Lean Inception**, las tarjetas solo se mueven arrastrándolas con el ratón: todavía no se pueden mover con el teclado ni con el dedo en el móvil.
- Los datos no se sincronizan entre dispositivos: para trabajar en otro ordenador hay que exportar e importar la copia en JSON.

## Publicación

La web se publica con **GitHub Pages desde la rama `main`**. Cualquier cambio que llegue a `main` está en línea en uno o dos minutos. Por eso, **fusionar una pull request es publicarla**: conviene revisarla y probarla antes de pulsar Merge.

Las herramientas nuevas se preparan en una rama aparte y se fusionan en `main` el día en que se anuncian.

## Contribuir

Las ideas, los avisos de errores y las mejoras son bienvenidos.

- **¿Has encontrado un error o tienes una idea?** Abre un [issue](https://github.com/PAEpsilon/pm-toolkit/issues) contando qué esperabas, qué ha pasado y en qué navegador.
- **¿Quieres proponer un cambio?** Haz un fork, trabaja en una rama y abre una pull request explicando qué cambia y por qué. Si es grande, abre antes un issue para hablarlo.

Antes de enviar una pull request, comprueba que:

- [ ] La herramienta sigue funcionando con el ejemplo cargado y con datos guardados antes del cambio.
- [ ] Se ve bien en el móvil (unos 375 px de ancho).
- [ ] Todo lo que escribe el usuario se escapa antes de mostrarlo.
- [ ] No se añaden dependencias ni peticiones a otros servidores.
- [ ] La analítica solo registra nombres de acciones, nunca contenido.
- [ ] Los textos están en español, de tú y sin tecnicismos innecesarios.

**Para añadir una herramienta nueva:**

1. Crea su carpeta con un `index.html` que enlace `../assets/marca.css` antes de sus estilos propios.
2. Usa una clave propia de `localStorage` con versión, por ejemplo `mi-herramienta-v1`.
3. Incluye un ejemplo, una guía del método que cite a sus autores, y exportación a JSON.
4. Añádela a la portada: una ficha en el carrusel con su demostración en `assets/portada.js` y una fila en la tabla «Del problema al roadmap».
5. Añádela a la tabla de este README.

## Marca

La identidad parte de la idea de una caja de herramientas profesional:

- **Colores:** petróleo `#00606B` como color de marca, y amarillo señal `#FFC21A` para marcar una sola cosa a la vez.
- **Tipografía:** [Archivo](https://github.com/Omnibus-Type/Archivo).
- **Logo:** una P con una pieza encajada en su hueco.

Los valores están en [`assets/marca.css`](assets/marca.css). La guía completa, con logo, color, tipografía, forma y tono, está en [`brand/`](brand/).

## Créditos

- Creado y mantenido por [PAEpsilon](https://github.com/PAEpsilon).
- Identidad visual y portada interactiva: [Alfonso-wav](https://github.com/Alfonso-wav), en la [pull request #1](https://github.com/PAEpsilon/pm-toolkit/pull/1).
- Tipografía [Archivo](https://github.com/Omnibus-Type/Archivo), de Omnibus-Type, con licencia SIL Open Font License, incluida en `assets/fuentes/`.

Los métodos son de sus autores. Estas herramientas son independientes y no están afiliadas a ninguno de ellos:

| Método | Autoría |
|---|---|
| Lean Inception | Paulo Caroli |
| Jobs to be Done | Clayton Christensen. Job statement: Tony Ulwick (Outcome-Driven Innovation). Job story: Intercom y Alan Klement |
| OKRs | Andy Grove (Intel); los popularizó John Doerr con *Measure What Matters* |
| RICE | Intercom |
| Roadmap Now / Next / Later | Janna Bastow (ProdPad) |

## Licencia

El repositorio todavía no tiene archivo de licencia. Mientras tanto, puedes usar las herramientas libremente desde la web; si quieres reutilizar el código en otro proyecto, pregunta antes abriendo un issue. La tipografía Archivo tiene su propia licencia (OFL), incluida en `assets/fuentes/`.
