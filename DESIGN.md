# DESIGN.md: Terminal retro · Linux · Wired

Sistema de diseño del portafolio. Todo lo que se describe aquí existe en
`app/globals.css` y en `components/`. Cuando el código y este documento no
coincidan, manda el código y este archivo se actualiza.

> *Present day. Present time.*

## 1. Concepto

El portafolio es **una sesión abierta en una máquina vieja conectada a la
Wired**: una terminal Linux en un monitor CRT, con la estética de
*Serial Experiments Lain* (1998) como atmósfera, no como decorado.

Tres capas, en este orden de prioridad:

1. **Terminal Linux:** la estructura. Comandos como títulos de sección
   (`$ git log --oneline`, `$ ls ~/skills`, `$ ping ./contact`), prompt
   `root@juand:~#`, cursor parpadeante, texto monoespaciado, ventanas con
   barra de título.
2. **CRT retro:** la superficie. Scanlines, viñeta, una barra de barrido,
   marco fijo alrededor del viewport, sombras sólidas sin desenfoque,
   esquinas duras y la grilla pixelada del fondo.
3. **Lain / Wired:** el tono. La sensación de estar "dentro" de una red,
   capas, señales, ruido, una interfaz que se enciende y se apaga. Se
   expresa con movimiento y vocabulario, nunca con imágenes de la serie.

**Regla que ordena todo:** el portafolio lo lee un reclutador en minutos.
La estética nunca puede costar legibilidad ni ocultar información. Primero
se entiende qué hago; después se disfruta cómo se ve.

### Referencias

- [underground.kimu.moe](https://underground.kimu.moe/): tipografía Departure
  Mono, negro teñido de violeta y texto que se lee como terminal real.
- [109ichiki.com](https://109ichiki.com/): grid pixelada del fondo, marco
  exterior fijo y look CRT (ver `components/distortion-grid.tsx`).
- *Serial Experiments Lain*: atmósfera (Wired, NAVI, Copland OS, "Layer:01",
  cables, estática). **Solo inspiración**: no se usan capturas, personajes,
  logos ni música de la serie (tienen derechos de autor).

## 2. Principios

| Principio | En la práctica |
|---|---|
| **Esquina dura** | `--radius: 0`. Nada redondeado, ni botones ni marcos de teléfono. |
| **Sombra sólida** | `box-shadow: Npx Npx 0 color`, nunca con blur. El relieve es un desplazamiento, no una nube. |
| **Regla estructural** | Bordes de 2 px (`--rule`) o 4 px (`--rule-heavy`) en `--line`. La regla separa; el color señala. |
| **Neón con mesura** | Fucsia y cian son señales (acción, estado, acento), no relleno. El color de marca de cada tecnología aparece al interactuar. |
| **Contenido primero** | Las tarjetas muestran lo esencial; el resto vive en el detalle. Nada se oculta detrás de una animación. |
| **Si parece clickeable, funciona** | Nada imita un control sin serlo: sin botones de ventana, menús, flechas de navegador ni pestañas de adorno. Hover, relleno o sombra de botón solo en lo que responde al clic. Lo decorativo es quieto y lleva `aria-hidden`. |
| **Hechos, no adornos** | Sin métricas inventadas ni barras de "nivel" de skills. Si no hay número, no se pone. |
| **Movimiento con sentido** | Cada animación cuenta algo: entra, se enciende, se apaga, se eleva. Con `prefers-reduced-motion` todo queda en su estado final. |

## 3. Color

Seis valores base en `:root`. Todo lo demás sale de ellos.

| Token | Valor | Rol | Contraste sobre `--void` |
|---|---|---|---|
| `--void` | `#0b090f` | Fondo absoluto, negro con tinte violeta | — |
| `--panel` | `#14111a` | Relleno de panel, un paso sobre el void | — |
| `--line` | `#ede9f2` | Texto principal, bordes, marcos. Blanco roto | ≈16.6:1 |
| `--mag` | `#f04fb4` | Acento primario: acción, etiquetas, sombras | ≈6:1 |
| `--cyan` | `#4fe3e3` | Acento secundario: estado activo, enlaces, foco | ≈12:1 |
| `--dim` | `#a099b0` | Texto secundario | ≈7:1 (AAA) |
| `--droid` | `#3ddc84` | Verde Android: solo mascota y detalles de app móvil | — |
| `--border` | `#2b2534` | Separadores tenues dentro de un panel | decorativo |

Clases de Tailwind: `bg-void`, `bg-panel`, `text-line`, `text-mag`,
`text-cyan`, `text-dim`, `text-droid`, `border-line`, `border-border`.

**Reglas**

- El texto de lectura va en `--line` o blanco. `--dim` solo para metadatos
  y texto secundario, nunca para el contenido que el reclutador necesita.
- Fucsia = "esto hace algo / esto es una etiqueta". Cian = "esto está
  activo / esto es la empresa o el estado".
- Colores de marca (Kotlin, React…) solo en íconos y en el relleno al
  pasar el mouse (`fill-up`). Nunca de fondo permanente.
- Nada de hex sueltos en componentes salvo los colores de marca de
  `lib/skill-icons.ts`.

## 4. Tipografía

| Familia | Uso | Origen |
|---|---|---|
| **Departure Mono** | Todo el texto (`font-sans` y `font-mono`) | `/public/fonts`, SIL OFL 1.1 |
| **Pixelify Sans** | Títulos (`font-display`), siempre en MAYÚSCULAS | `next/font/google` |
| **JetBrains Mono** | Texto largo de lectura (`.reading`, `font-read`) y respaldo | `next/font/google` |

### Escala

Escala propia en `:root`, que reemplaza a la de Tailwind:

| Clase | Tamaño | Uso |
|---|---|---|
| `text-xs` | 0.75rem / 12 px | Etiquetas en mayúsculas con tracking, meta, chips |
| `text-sm` | 0.875rem / 14 px | Texto secundario |
| `text-base` | 0.9375rem / 15 px | Cuerpo de lectura (`leading-relaxed`) |
| `text-md` | 1.1875rem / 19 px | Pitch de proyecto, entradilla |
| `text-lg` | 1.525rem / 24 px | Títulos de tarjeta y de grupo |
| `text-xl` | 2.1375rem / 34 px | Título del detalle, h3 grandes |
| `text-2xl` | 3.5625rem / 57 px | Display |
| `text-4xl`…`text-7xl` | Tailwind | h2 de sección (60 px en desktop), h1 del hero (72 px) |

**Reglas**

- Etiquetas: `text-xs font-bold uppercase tracking-[0.15em–0.2em]`.
- Líneas de lectura de 65 a 75 caracteres (`max-w-[65ch]`), con interlineado de 1.5 a 1.75.
- Los números van en la fuente mono, no en Pixelify (el "5" pixelado se
  lee como "S").

## 5. Espacio, bordes y profundidad

- Contenedor: `max-w-7xl`, padding `px-4 sm:px-6 lg:px-8`, secciones `py-16 lg:py-20`.
- Separación entre tarjetas `gap-6`, entre bloques internos `gap-3` a `gap-8`.
- Sombra: `--drop: 6px` (botones `--btn-drop`, 3 px en botones chicos).
  Fucsia por defecto, cian con `data-accent="cyan"`.
- Capas fijas de pantalla: `.outer-frame` (marco), `.crt-scanlines`,
  `.crt-vignette` y `.crt-bar`, con `pointer-events: none`.

## 6. Componentes y utilidades

Reutilizar antes de escribir CSS nuevo.

| Clase / componente | Qué es |
|---|---|
| `.window` + `.window-bar` / `figcaption` + `.window-body` | Ventana de sistema con barra de título clara: solo el nombre del archivo y, si hace falta, una pista de uso. Sin botones falsos de minimizar o cerrar. |
| `.panel` (`data-weight="quiet" \| "loud"`) | Panel con borde; `loud` suma la sombra fucsia (destacados). |
| `.btn-hard` | Botón de borde duro con sombra sólida. Hover: se rellena. Activo, `aria-current`, `aria-pressed` o `aria-selected`: se hunde. |
| `.fill-up` | Relleno que sube desde abajo al pasar el mouse, en `--fill-color`. Solo en elementos que responden al clic. |
| `.diamond` (`data-filled`) | Rombo de viñeta en listas. No va en barras de título: ahí parecería un control. |
| `.title-hard` | Título con sombra de bloque. |
| `.rule-dash` | Regla punteada bajo los headers de sección. |
| `.caret` | Cursor de terminal parpadeante tras un texto. |
| `.badge`, `.sep`, `.stats` | Insignias, separadores con línea, grilla de datos de 3 columnas. |
| `.crt-dialog` | `<dialog>` que se enciende y se apaga como un CRT. |
| `SectionHeader` | Barra de comando (`$ comando`) + h2 + regla. Toda sección empieza así. |
| `TechIcon` | Logo de tecnología (simple-icons) o ícono genérico de lucide. |

### Skills

- Cada chip con proyectos es un botón: muestra en cuántos se usa (`Kotlin | 2`)
  y al hacer clic abre Proyectos filtrado por esa tecnología.
- Los chips sin proyectos son etiquetas quietas, sin hover.
- El filtro viaja por el evento `projects:tech` (`showProjectsWith` en
  `components/projects.tsx`); la comparación ignora lo entre paréntesis
  (`usesTech`).

### Proyectos

- **Pestañas de filtro**: Destacados · Web · Móvil · Backend e IA ·
  Producto · Todos. Mostrar solo lo elegido; flechas del teclado para
  recorrerlas. Un filtro por tecnología (desde Skills) se muestra como
  "Con React · 3 proyectos" con su botón "Quitar filtro"; elegir una
  pestaña también lo quita.
- **Tarjeta** (`ProjectCard`): solo lo esencial, en alturas fijas
  (`min-h-[Nlh]` + `line-clamp`) para que todas midan igual. Portada 16:9,
  tipo · año · estado, título, pitch, empresa · rol, 4 chips + "+N" y "Ver
  detalles".
- **Detalle**: el contenido se parte en "archivos" (`README.md`, `ia.md`,
  `resultado.log`, `equipo.yml`, `build.gradle.kts`/`package.json`,
  `links.txt`) en este orden: qué resuelve, IA, resultado, para quién y
  rol, stack, enlaces.
  - **App móvil → IDE de Android**: árbol del proyecto y pestañas que
    llevan a cada bloque, editor con números de línea a la izquierda,
    emulador "Running devices" con las capturas (y flechas si hay varias)
    a la derecha, barra de estado con estado, años y lenguaje.
  - **Web, backend y producto → navegador**: pestaña con el título, barra
    de dirección con la demo real (y "Abrir") o `privado://slug`, la
    captura como página y una "Ficha del proyecto" al costado.

### Imágenes

- Formato `.webp` en `public/projects/`, referenciado en `image` (y
  `gallery` para más) de `lib/content.ts`.
- Web: 1440×900 (16:10) o similar, capturada a 1440 px de ancho.
- Móvil: vertical, por ejemplo 540×1200. En la tarjeta el teléfono asoma
  desde arriba; en el detalle va entero en el emulador.
- Las capturas web de la tarjeta van en escala de grises y toman color al
  pasar el mouse.
- Sin captura: hueco rayado con el ícono del tipo de proyecto. Nunca un
  texto de "pendiente".

### Íconos

- Interfaz: `lucide-react`, trazo fino, `h-4 w-4`, `aria-hidden` si
  acompañan texto.
- Tecnologías: paths de simple-icons en `lib/skill-icons.ts`, con su color
  de marca.
- Sin emojis como íconos. Los glifos de terminal (`▸`, `●`, `//`, `—`)
  van con `aria-hidden` cuando son decorado.

## 7. Movimiento

Tokens en `:root`:

| Token | Valor | Uso |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entradas y revelados |
| `--ease-out-quint` | `cubic-bezier(0.22, 1, 0.36, 1)` | Botones, materiales |
| `--dur-transform` | 0.4 s | Desplazamientos y revelados |
| `--dur-material` | 0.15 s | Color y superficie |
| `--dur-hover` | 0 s | El hover de color es instantáneo, como una terminal |

Coreografía actual:

| Animación | Dónde | Cómo |
|---|---|---|
| **Reveal** | Secciones, tarjetas, bloques del detalle | `data-reveal` → `"in"`, sube 24 px y aparece; cascada con `--reveal-delay` |
| **Encendido CRT** | `.crt-dialog` | `clip-path` de una línea horizontal a pantalla completa con destello de brillo; al cerrar, se apaga al revés. `@starting-style` + `allow-discrete` |
| **Elevación** | Tarjetas de proyecto | `hover:-translate-y-1` con la propiedad `translate` (el reveal fija `transform`) |
| **Cambio de pestaña** | Grilla de proyectos | Remonta con `key` y repite la cascada |
| **Teléfono que sube** | Portada móvil | Al pasar el mouse el teléfono sube y muestra más pantalla |
| **Cambio de captura** | Emulador y navegador | `animate-in fade-in-0 slide-in-from-right-4` (tw-animate-css) |
| **Ambiente** | Pantalla | Barra de barrido (`scanbar`, 9 s), cursor (`caret`), grid con distorsión |
| **Droide** | Skills | Gira solo; mantener el clic lo detiene y arrastrar lo rota |

**Reglas**

- Entrar despacio y salir rápido. Ninguna animación bloquea la lectura ni
  el clic.
- Animar `transform`, `translate`, `opacity`, `clip-path` y `filter`. Nunca
  `width`, `height` ni `top`.
- `prefers-reduced-motion: reduce` apaga todo (interruptor global al final
  de `globals.css`) y deja el contenido visible, nunca a mitad de camino.

## 8. Voz y copy

- Dos idiomas: `/` en español (`<html lang="es">`) y `/en` en inglés
  (`<html lang="en">`), ambos con registro neutro y profesional y los mismos
  hechos. El selector `ES | EN` de la navegación es un enlace a la otra ruta.
- Dónde viven las cadenas: `lib/i18n/es.ts` (fuente del tipo `Copy`) y
  `lib/i18n/en.ts`; el texto de cada proyecto está en `projects.data` de cada
  una. Los datos que no cambian con el idioma (slug, tipo, año, estado, stack,
  enlaces, imágenes) están en `lib/content.ts`. Los componentes leen todo con
  `useLocale()`. Un texto nuevo se añade en los dos archivos o no compila.
- No se traducen los nombres de tecnologías, los comandos de terminal de los
  títulos de sección (`git log --oneline`, `ls ~/skills`…), el arte ASCII,
  slugs, URLs ni correos.
- Títulos de sección como comandos reales de Linux (`git log`, `ls`,
  `cat readme.md`, `ping`).
- Estado real de cada proyecto (`activo`, `entregado`, `archivado`, `en
  diseño`), no decoración.
- Vocabulario Wired permitido con moderación en etiquetas y estados:
  *layer*, *señal*, *nodo*, *conexión*, *present day, present time*. Nunca
  en el contenido que explica un proyecto.

### Motivos Lain disponibles (no implementados todavía)

Ideas coherentes con el sistema, para usar solo si suman sin quitar
legibilidad:

- Numerar secciones como capas: `Layer:01 · Proyectos`.
- Línea de arranque tipo NAVI/Copland en el loader (`retro-loader.tsx`).
- Estática o ruido breve en una transición de pestaña (con
  `reduced-motion` respetado).
- Cables o líneas de tensión como separador horizontal en SVG.

## 9. Accesibilidad (no negociable)

- Contraste AA como mínimo; el texto de lectura nunca en `--dim` sobre `--panel` si es largo.
- Foco visible en todo lo interactivo (`--ring` cian).
- `<dialog>` nativo para el detalle: foco atrapado, Esc cierra y el foco vuelve al botón que lo abrió.
- Pestañas con `role="tablist"`, `aria-selected` y flechas del teclado. Las listas de navegación internas usan `aria-current`.
- Imágenes con `alt` descriptivo; el decorado lleva `aria-hidden`.
- Controles táctiles de 40 px como mínimo (los puntos de la galería son un atajo: las flechas cubren lo mismo). Sin desborde horizontal a 390 px.
