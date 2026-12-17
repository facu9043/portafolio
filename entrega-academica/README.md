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

## IA assisted

> **Pendiente de Facundo:** completar o corregir todo lo marcado con ✍️ y borrar esta nota antes de
> entregar.

### Herramienta y alcance

Usé Claude (Anthropic), mediante Claude Code. El apoyo no fue solo conceptual: la IA también
redactó código, tanto del sitio original en React como de esta versión en HTML y CSS, a partir de
mis pedidos y restricciones. El historial de git lo registra en la línea `Co-Authored-By` de los
commits.

✍️ _Qué partes del código revisé, modifiqué o escribí yo:_ **[COMPLETAR]**

### Decisiones apoyadas con IA

| Tema                    | Resultado                                                                                                                                                                  | Mi criterio                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Paleta de color         | Crema de fondo, negro para texto y bordes, y cuatro acentos: amarillo `#ffe500`, lima `#c1ff72`, cian `#5eead4` y rosa `#ff6fb5`. Los acentos llevan siempre texto negro   | ✍️ **[COMPLETAR: por qué la elegí, qué otras opciones vi]**  |
| Combinación tipográfica | Space Grotesk para títulos y párrafos; Space Mono para menú, etiquetas y detalles con aspecto de terminal                                                                  | ✍️ **[COMPLETAR: qué transmite y por qué va con mi perfil]** |
| Layout                  | Estilo neobrutalista (bordes gruesos, sombras duras, tarjetas inclinadas) en una sola página                                                                               | ✍️ **[COMPLETAR: por qué este estilo]**                      |
| UX en esta versión      | Desplazamiento suave, margen para que el menú no tape los títulos, foco visible, "Saltar al contenido" y menú de dos filas en celular, sin botón hamburguesa ni JavaScript | ✍️ **[COMPLETAR: qué probé y si cambiaría algo]**            |

### Qué cambié o descarté

Cambios de diseño que constan en el historial de git:

| Antes                                  | Después                     | Commit    | Motivo             |
| -------------------------------------- | --------------------------- | --------- | ------------------ |
| Fondo con trama de puntos              | Fondo de papel cuadriculado | `74b842d` | ✍️ **[COMPLETAR]** |
| Botones de contacto en la presentación | Cinta animada con iconos    | `547d3aa` | ✍️ **[COMPLETAR]** |
| Botón "Código" en las tarjetas         | Eliminado                   | `842382a` | ✍️ **[COMPLETAR]** |
| LinkedIn en los botones flotantes      | Instagram                   | `db9c3df` | ✍️ **[COMPLETAR]** |
| Descripción larga de Flow Vivid        | Descripción más corta       | `fb1dc48` | Pedí acortarla     |

Restricciones que le puse a la IA para esta versión:

- No cambiar los textos ni el diseño actual, y trabajar en una carpeta separada.
- CSS externo, legible y comentado, sin estilos inline.
- Usar `float` de forma justificada y desactivarlo en celular.

✍️ _Alguna propuesta de la IA que rechacé y por qué:_ **[COMPLETAR]**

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
| IA assisted                    | Sección anterior, con los ✍️ por completar                                                     |

Las mediciones se hicieron en el navegador integrado de Claude (Chromium), emulando cada ancho. No
se probó en Firefox, Safari ni en un celular físico.
