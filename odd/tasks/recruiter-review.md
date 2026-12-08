# Revisión de reclutador: cambios propuestos

Rama `feat/recruiter-review`, worktree `../Portafolio-worktrees/recruiter-review`.
Base de comparación: commit `c90d557` (el estado del portafolio antes de estos cambios).
Comparar: `git diff c90d557..feat/recruiter-review` o correr ambas carpetas con `pnpm dev`.

## Specs

- S1 (L1): "saca lo que nos sirve e impleméntalo en una nueva rama para no cambiar lo que tenemos y hacer la comparación".
- S2 (Platzi): en los primeros segundos tiene que verse el rol, las palabras clave y qué buscas.
- S3 (MoureDev, Coderhouse, Platzi): pocos proyectos destacados (de 1 a 5), bien explicados y verificables.
- S4 (Olsys 2026, guías de portafolio para IA 2026): decir cómo se usa y se acota la IA, no solo listar "LLMs".
- S5 (midudev): nada de porcentajes ni niveles en las skills, y nada de enlaces o marcos "pendientes".
- S7 (L5): "mejora el diseño como los espacios, cómo se presentan las skills de cada proyecto etc para que el reclutador entienda rápido y fácil lo que hago y la experiencia". Guía: ui-ux-pro-max (patrón portfolio-grid: Hero › Proyectos › Sobre mí › Contacto; escala tipográfica modular; 65-75 caracteres por línea).
- S6 (los puntos 1 y 2 del análisis): el título, la descripción y la vista previa del enlace coherentes con el rol actual.
- S8 (L17, punto 5 del análisis): versión en inglés. `/` sigue en español; `/en` en inglés, con `lang` correcto en el HTML servido, metadatos por idioma con `hreflang` en ambos sentidos y selector ES/EN funcional en la navegación (escritorio y móvil). Todo el texto visible, `aria-label` y `alt` traducidos, datos de proyectos incluidos; nombres de tecnologías y comandos de terminal sin cambios. Mismos hechos, sin afirmaciones nuevas. Mismo diseño.

## Tasks

| ID | Specs | Cambio | Route |
|----|-------|--------|-------|
| T1 | S2 | Hero: `availability` en lugar de "disponible", `exp: N años` en lugar de `lrn: React · Python`, botones "Ver proyectos" y "Descargar CV" (este aparece solo si existe `resume`) | inline |
| T2 | S3 | Proyectos: bloque "Destacados" con 4 (ACC Terra, Kapy, Encuesta, Reccon); el resto va clasificado por categoría en "Más trabajo" | inline |
| T3 | S4 | Campos `ai` e `impact` en `Project`, con la línea "IA:" y "Resultado:" en las tarjetas. Textos tomados de cada `detail`, sin inventar | inline |
| T4 | S5 | Skills sin rombos de nivel. Contacto oculta lo que no existe (el CV). Retrato = avatar público de GitHub | inline |
| T6 | S7 | Rediseño: orden Hero › Proyectos › Skills › Sobre mí › Contacto; hero con propuesta y pruebas en lugar del ASCII; tarjeta destacada en historia + ficha técnica; stack con logos (`components/tech-icon.tsx`, compartido con Skills); Sobre mí sin pestañas; escala tipográfica alineada a los tokens de `globals.css` | inline |
| T5 | S6 | `metadata` con título y descripción nuevos, Open Graph y Twitter, más `app/opengraph-image.tsx` | inline |
| T7 | S8 | Versión en inglés en `/en` con selector de idioma: hecha | delegada (respaldo de contexto: toca todos los componentes y `content.ts`) |

## Supuestos a confirmar

- `profile.availability = "Empleo o freelance · remoto"`: ajustar a lo que de verdad buscas.
- Los destacados elegidos: un proyecto por fortaleza (visión por computador, agente de IA, demo pública y app en Play Store).
- El avatar de GitHub como retrato: cambiarlo por una foto en `/public` si la tienes.

## Lo que falta y solo puedes aportar tú

- El CV en PDF en `/public` y su ruta en `profile.resume`.
- Métricas reales en `impact` (usuarios, registros, prospectos procesados, costo por conversación).
- Capturas o GIF de ACC Terra, CRM, Kapy y Encuesta (esta tiene demo pública).
- README con capturas en los repos públicos fijados en GitHub (Reccon, Otobit).

## Log

- L1 (2026-12-08): "busca otros referentes no solo midudev, como platzi o mouredev aristidev eDevSays, fazt code, píldoras de programación, platzi etc... saca lo que nos sirve e impleméntalo en una nueva rama para no cambiar lo que tenemos y hacer la comparación".
- L2: no encontré material de "DevSays", ni contenido específico de Fazt Code o Píldoras Informáticas sobre portafolios. De AristiDevs solo apareció un video sin resumen.
- L3: `pnpm lint` dio 0 errores (las 5 advertencias ya existían), `tsc` pasó limpio y `pnpm build` pasó, con la ruta `/opengraph-image` generada. La revisión visual queda pendiente.
- L4: los efectos CRT no se tocaron. Ya son sutiles (scanlines al 10 %, viñeta al 35 %) y respetan `prefers-reduced-motion`.
- L5 (2026-12-08): "con toda esa información, siguiendo las recomendaciones mejora el diseño como los espacios, cómo se presentan las skills de cada proyecto etc para que el reclutador entienda rápido y fácil lo que hago y la experiencia, eres libre de rediseñar, eliminar cosas no necesarias o mejorar". Después: "ayúdate de skills de diseño, composición, jerarquía, etc...".
- L6: hallazgo: `:root` redefine `--text-lg/xl/2xl` (24/34/57 px), así que `text-xl` no es la escala de Tailwind. Jerarquía medida en el DOM: h1 72 px, h2 60, destacado 36, compacto 24. Revisado con capturas de Playwright y Edge (1440 px y 390 px). `pnpm lint` dio 0 errores, `tsc` pasó limpio y `pnpm build` pasó.
- L7: se eliminaron el arte ASCII del hero, la pestaña Setup, las stats de RPG (`nick`, `clase`, `subclase`), `fetchData`, `tickerItems`, `kana` y los marcadores "Captura pendiente".
- L8 (2026-12-08): "No puedes colocar el arte ASCII en otros lados, puedes agregar iconos en el nav bar, no puedes mejorar el componente de skills ya que hay demasiados espacios vacíos y me gustaría más compacto, el logo de android elimina el botón de pausa, la pausa se hace cuando yo mantenga el click, en los proyectos haz que todos tengan el mismo tamaño, además deja el espacio para agregar imágenes".
- L9: ASCII movido a Contacto como `firma.txt`; íconos en el nav (desktop y móvil); Skills compacto (droide de tamaño fijo, grupos en 3 columnas con etiqueta pequeña); droide sin botón, el giro se detiene mientras se mantiene el clic; una sola `ProjectCard` en grilla de 3 columnas con imagen 16:9 reservada y bloques de texto de alto fijo (`min-h-[Nlh]` + `line-clamp`), con "Leer más"; 3 destacados para llenar la fila. Verificado con capturas; lint 0 errores, tsc y build en verde.
- L10 (2026-12-08): "Miro muchios espacios vavios como la fimar, la categoria de los proyectos, lo qque poensaba era que al seelcionaaer por ejemplo web, solo le apareca web o solo movill yy no muestyr los otrso, ademas mira como es la mejor forma de mostrar las imagnes de movil ya que como estala iiumagnes no se observan bien"
- L11 (2026-12-08): "Ademas que la infomacion sse puedaa leer y entender fail pueddes crear un componente para mas detalles y nmo moostar tan commpacto y dejar solo llo importante. con las recomendacions de las fuentes que obtuviste"
- L12: Proyectos con pestañas de filtro (Destacados · Web · Móvil · Backend e IA · Producto · Todos, con flechas de teclado); la tarjeta deja solo lo esencial (portada 16:9, tipo/año/estado, título, pitch, empresa · rol, 4 chips + "+N", "Ver detalles"); el resto va a `ProjectDetail`, un `<dialog>` nativo con qué resuelve, IA, resultado, para quién, rol, stack completo y enlaces. Capturas de móvil: en la tarjeta el teléfono asoma grande desde arriba; en el detalle va entero al costado del texto. Firma ASCII en la columna derecha de Contacto, a lo alto de las tres redes. Arreglado desborde horizontal en 390 px (`grid-cols-1`). Verificado en Edge con Playwright (filtro, apertura, Esc), desktop y 390 px; lint 0 errores, tsc y build en verde.
- L13 (2026-12-08): "Mejoora elll detalle para una app pensaba como el tipo de ide de androiid estudiio, a la derecha las imagnes de la app y a la izquierda todo la informacion y par alas web te lo dejo a ti, agrega animacion y tranciciones para mas flujido all estilo, de una  vez gerar el archivo DESING.md del portafolio estiillo terminal retro, linux aniome lain"
- L14: Detalle móvil = IDE (menú, árbol del proyecto y pestañas que navegan a cada bloque, editor con números de línea, emulador "Running devices" con galería, barra de estado). Detalle web/backend/producto = navegador (pestaña, barra de dirección con la demo real o `privado://slug`, captura como página, panel "Elements"). Campo opcional `gallery` en `Project`. Animación `.crt-dialog` (encendido/apagado CRT con `@starting-style` + `allow-discrete`), cascada del contenido, tarjetas que se elevan. `DESIGN.md` creado (nombre en grafía correcta). Verificado en Edge: ambos layouts en desktop y 390 px, galería (siguiente, vuelta, anterior) con una `gallery` temporal ya revertida, Esc cierra, sin errores de página; lint 0 errores, tsc y build en verde.
- L15 (2026-12-08): "Haz que cada cosa seaa fuuncional yy muestere o indiquea algo ya que solo de liindo y es clikeable es mejor quitare la opcion"
- L16: Quitado el decorado que imitaba controles: botones "— ▢ ✕" de firma.txt, menú File/Edit/… y botón "▶ app" del IDE, "UTF-8 · LF", cuadritos de ventana y flechas/recargar del navegador, pestañas Console/Network (ahora "Ficha del proyecto"), rombos de la barra de Skills. Chips de Skills: con proyectos = botón con contador que filtra Proyectos por esa tecnología (evento `projects:tech`, `usesTech` ignora lo entre paréntesis); sin proyectos = etiqueta quieta sin hover. Proyectos muestra "Con X · N proyectos" + "Quitar filtro"; elegir pestaña lo quita. DESIGN.md: principio "Si parece clickeable, funciona". Verificado en Edge (React → 3 tarjetas y scroll a Proyectos; LLMs (OpenRouter) → 3; quitar filtro; pestaña limpia filtro; sin errores); lint 0 errores, tsc y build en verde.
- L17 (2026-12-08): "5, 6, 1,"
- L18: punto 6 ya resuelto: `RetroLoader` está fuera del árbol desde el rediseño (`app/page.tsx`); el hero se pinta al instante. Punto 1: la única demo pública sin captura (encuesta-caficultores.vercel.app) abre en el login: no sirve como captura y no se agrega; las nueve restantes son privadas y dependen del usuario. Punto 5 → S8/T7, delegado a un writer.
- L19: T7 hecha por un writer. Route groups `app/(es)` y `app/(en)/en` con `RootShell` compartido; cadenas en `lib/i18n/{es,en,copy}.ts` + `LocaleProvider`/`useLocale()`; `lib/content.ts` queda con datos neutros; metadatos con canonical y hreflang (`lib/seo.ts`); OG por idioma (`lib/og.tsx`). Writer: lint 0 errores, tsc limpio, build con `/` y `/en` estáticos, `lang` es/en servido, hreflang en ambos. Verificación del parent en Edge: `lang` correcto, filtro de skills en ambas rutas ("CON REACT · 3 PROYECTOS" / "WITH REACT · 3 PROJECTS"), selector `/`↔`/en`, detalle traducido, capturas de página completa sin español en `/en`. 404 de `/favicon.ico` preexistente (el sitio no tiene favicon). Pendiente fuera de esta rama: el CLAUDE.md del checkout principal nombra `app/page.tsx` y `app/layout.tsx`, que ya no existen aquí.
- L20 (2026-12-08): "si, haz el favicon al estiilo y PRr, sobre ACC terra el proyecto esta local, le puedes sacar captura"
- L21: Favicon `>_` pixelado (`app/icon.svg` + `app/favicon.ico`, 16/32/48), servido en `/` y `/en`; el 404 desaparece. ACC Terra: se levantó solo la API del proyecto local (sin worker, migración ni Docker) con datos de "Finca de prueba"; capturas del panel del lote, el modelo 3D y el panel de fincas → `acc-terra.webp` + `gallery`. El repo de ACC Terra quedó sin cambios (`git status` vacío). Verificado en Edge: tarjeta con portada y galería del detalle (captura 2 = 3D). Lint 0 errores, tsc limpio, build con `/`, `/en` e `/icon.svg` estáticos.
