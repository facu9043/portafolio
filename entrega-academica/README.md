# Portafolio — Facundo Benítez (entrega académica)

Versión estática del portafolio, hecha solo con **HTML5 y CSS puro**: sin frameworks, sin
JavaScript y sin paso de compilación. El sitio publicado usa React y Tailwind, y está en la raíz
del repositorio; esta carpeta es independiente.

## Cómo verla

Abrir `index.html` con doble clic. Las imágenes y fuentes están incluidas en la carpeta.

## Estructura

```
entrega-academica/
├── index.html         Contenido y estructura semántica
├── css/styles.css     Todo el diseño visual, comentado
├── fonts/             Space Grotesk y Space Mono
├── img/               Foto, logos de proyectos e iconos
└── cv.pdf             CV descargable
```

## Dónde está cada técnica

En `styles.css`, buscar `uso de float`, `uso de position` o `uso de flexbox`.

| Técnica                | Dónde                                                        | Por qué                                                                                              |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `float`                | `.bio__foto`, desde 640px                                    | El texto envuelve la foto. Flexbox dejaría dos columnas separadas                                    |
| Clearfix               | `.clearfix::after`                                           | Un elemento flotado no suma alto: sin esto, la foto se saldría de la tarjeta                         |
| `position: sticky`     | `.encabezado`                                                | El menú queda a mano sin tapar el comienzo de la página                                              |
| `position: fixed`      | `.fondo`, `.flotantes`, `.saltar`                            | Elementos atados a la ventana y no al contenido                                                      |
| `relative`, `absolute` | `.linea` y `.linea__hito`, `.disponible__punto`              | El padre `relative` es la referencia para ubicar la línea y los cuadrados                            |
| `flexbox`              | Menú, presentación, skills, tarjetas, trayectoria, pie, etc. | Alinea en una dirección y reparte el espacio. En las tarjetas, iguala los altos y alinea los botones |

## Accesibilidad

- Enlace "Saltar al contenido", foco visible y `aria-label` en la navegación.
- Títulos en orden: un `h1`, un `h2` por bloque y `h3` adentro.
- `prefers-reduced-motion`: sin animaciones para quien lo pidió en su sistema.
- `alt` descriptivo en las 2 fotos y los 5 logos de proyectos. Los iconos llevan `alt=""` porque son
  decorativos: siempre tienen al lado un texto, o un `aria-label` en el enlace, que dice lo mismo.

## Cumplimiento de la consigna

| Requisito                      | Evidencia                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------- |
| HTML5 semántico                | `header`, `nav`, `main`, 6 `section`, 5 `article`, `aside`, `footer`                           |
| CSS externo                    | `css/styles.css`. Ningún atributo `style` en el HTML                                           |
| Onepage, 4 secciones o más     | 6: `top`, `about`, `skills`, `timeline`, `projects`, `contact`                                 |
| Navegación por anclas          | Menú con `#id`, `scroll-behavior: smooth` y `scroll-margin-top`                                |
| Responsive                     | Mobile first, con cortes en 640, 768 y 1024px. Sin scroll horizontal en 320, 375, 768 y 1280px |
| `position`, `float`, `flexbox` | Ver "Dónde está cada técnica"                                                                  |
| Estilos básicos                | Variables de color y tipografía, fondos, márgenes y rellenos                                   |
| Contraste                      | Todo el texto supera 4,5:1 (WCAG AA). El mínimo medido es 6,4:1                                |

Las mediciones se hicieron en Chromium, emulando cada ancho. No
se probó en Firefox, Safari ni en un celular físico.
