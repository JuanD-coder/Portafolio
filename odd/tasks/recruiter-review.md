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
- S6 (los puntos 1 y 2 del análisis): el título, la descripción y la vista previa del enlace coherentes con el rol actual.

## Tasks

| ID | Specs | Cambio | Route |
|----|-------|--------|-------|
| T1 | S2 | Hero: `availability` en lugar de "disponible", `exp: N años` en lugar de `lrn: React · Python`, botones "Ver proyectos" y "Descargar CV" (este aparece solo si existe `resume`) | inline |
| T2 | S3 | Proyectos: bloque "Destacados" con 4 (ACC Terra, Kapy, Encuesta, Reccon); el resto va clasificado por categoría en "Más trabajo" | inline |
| T3 | S4 | Campos `ai` e `impact` en `Project`, con la línea "IA:" y "Resultado:" en las tarjetas. Textos tomados de cada `detail`, sin inventar | inline |
| T4 | S5 | Skills sin rombos de nivel. Contacto oculta lo que no existe (el CV). Retrato = avatar público de GitHub | inline |
| T5 | S6 | `metadata` con título y descripción nuevos, Open Graph y Twitter, más `app/opengraph-image.tsx` | inline |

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
