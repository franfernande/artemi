# Slides del pitch

Abrí `index.html` con doble clic: es un solo archivo HTML y funciona offline (las fuentes están en `fonts/`, al lado).
Navegá con flechas, espacio, clic o swipe; `F` activa pantalla completa y `N` muestra/oculta las notas del orador. También podés abrir una slide directa con `#3` en la URL.
Para exportar: Ctrl+P → “Guardar como PDF”; el CSS de impresión genera una slide 16:9 por página, sin controles.

## Pitch (`index.html`, 8 salas)

Sigue el orden del pitch del 28/11/2026 (texto final: [`docs/pitch-elevenlabs.md`](../pitch-elevenlabs.md), bloque "Para copiar"):

I El problema · II Para quién · III La solución · IV Para la artista · V Un caso real en Testnet · VI Modelo de negocio · VII Marco legal · VIII Stellar y cierre.

Las notas del orador (`N`) de cada sala son el fragmento del pitch que le corresponde, tal cual. El caso real (sala V) usa las transacciones de la subasta 5 en Stellar Testnet; el marco legal (sala VII) resume [`MARCO-LEGAL.md`](../../MARCO-LEGAL.md). Eslogan único: «El que gana, ya pagó.» La comisión propuesta es 10 % solo si la obra se vende (con cifras y fuentes en la placa IX de `artemi-demo` y en el README del proyecto). No hay datos de validación: si `docs/interno/validacion.md` llega a tener datos reales, se agregan ahí.

`artemi-pitch.pptx` y `artemi-demo.pptx` son las mismas slides en PowerPoint (16:9): cada slide es la captura del HTML a 1920×1080, con las notas del orador y el texto buscable detrás de la imagen. Si cambiás el HTML, hay que volver a exportarlos.

## Placas del video (`demo.html`)

`demo.html` es el documento que acompaña el video del pitch y se lee solo, sin presentador: **`artemidemo/out/artemi-pitch-v3.mp4`, 1:48** (16:9, 1920×1080, 15 escenas, voz en off de ElevenLabs). Es el que se envía al jurado. Tiene dos partes:

- **Placas del video (I–XII):** las 15 escenas agrupadas por momento, cada placa con un cuadro del MP4 (`img/e01.jpg` … `img/e15.jpg`, más los insertos `e02b`, `e07b` y `e13b`) y los tiempos de cada escena según `artemidemo/src/tiempos.ts`: el problema, varios interesados, para quién, el QR y el celular, ofertar es depositar, para la artista, el caso real, el reparto, el modelo de negocio, el marco legal, Stellar y el cierre.
- **Más allá del video (XIII–XVIII):** lo que el video no llegó a decir: por qué un contrato en Stellar y no una base de datos, cómo se consigue USDC (en un proveedor registrado; Artemi no cambia pesos por cripto; en la red de prueba la cuenta recibe saldo de prueba), el panel del espacio (carga de la obra con reglas fijas en el contrato, hoja de QR, ventas y contactos), las reglas que el contrato aplica solo (anti-sniping, reembolso pendiente, liquidación abierta, contacto opcional), las leyes que tuvimos en cuenta ([`MARCO-LEGAL.md`](../../MARCO-LEGAL.md)) y «Verificalo en la cadena», con las transacciones reales de la subasta 5, el contrato y los 21 tests.

Misma estética que el video: EB Garamond, Public Sans y Geist Mono (SIL OFL, en `fonts/`, funcionan offline), la paleta de `artemidemo/src/theme.ts`, la sala con luz de galería y el escenario oscuro en las placas de la cadena. El pitch (`index.html`) usa las mismas fuentes y paleta.

Los cuadros de `img/` salen del MP4 final con ffmpeg (nunca de un borrador con marca). Para rehacerlos: `ffmpeg -ss <segundos> -i artemi-pitch-v3.mp4 -frames:v 1 -vf scale=1600:-1 -q:v 3 img/eNN.jpg`.

Mismos controles que el pitch. Las notas (`N`) traen la voz en off exacta de cada escena y sus tiempos. Los controles se esconden solos a los 3,5 s sin mover el mouse, así que con `F` se puede capturar cada placa limpia.
El logo se carga desde `web/public/brand/`, así que abrilo desde el repo.
