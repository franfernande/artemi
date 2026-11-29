# Guion del video de demo — Artemi (v2, video armado)

**Duración:** 3 minutos · **Formato:** 16:9, video TODO ARMADO (sin filmar). La sala, Lucía y Martín son ilustraciones. Las pantallas son capturas reales de la app (<https://artemi-arte.vercel.app>) o recreaciones fieles con los textos exactos de la UI. Voz en off: ElevenLabs v3 · **Red:** Stellar Testnet con USDC de prueba.

**La historia en una línea:** una noche de muestra en Mendoza, Lucía se enamora de un cuadro y oferta desde el celular. Martín, desde su casa, la supera. Ella recupera su plata al instante, él se lleva la obra y el espacio cobra sin perseguir a nadie.

**Lema:** La obra cuelga en la pared. La puja vive en la cadena.

---

## Personajes

| Personaje | Quién es | Cómo aparece |
|---|---|---|
| **El espacio** | Un espacio cultural de Mendoza que organiza la muestra. Es la voz en off. | Solo como voz y como las pantallas del panel (`/admin`). |
| **Lucía** | Visitante de la muestra. Nunca usó cripto. | Ilustración: frente al cuadro, con el celular. Su pantalla se muestra en un marco de celular ilustrado. |
| **Martín** | Sigue la muestra desde su casa. | Ilustración: en su sillón, con el celular. En la app nunca figura su nombre, sino su dirección corta (`GADR…23JB`, la cuenta que ganó la corrida real de la subasta 5). Una etiqueta ilustrada "Martín" señala esa dirección, fuera de la UI. |
| **La obra** | *Retrato de Víctor Torrini*, Fernando Fader (1913). Reproducción en dominio público del Museo Nacional de Bellas Artes. | La imagen real (`web/public/muestra/fader/torrini.webp`) colgada en una sala ilustrada. Aparece al principio y al final. |

---

## Estructura

| Acto | Tiempo | Qué pasa |
|---|---|---|
| I. El problema | 0:00 – 0:25 | Un remate por comentarios termina en un ganador que no paga. |
| II. La muestra | 0:25 – 0:55 | El espacio arma la muestra en Artemi: carga la obra e imprime el QR para la pared. |
| III. La oferta | 0:55 – 1:35 | Lucía escanea, entra con su huella y oferta. Su plata queda depositada. |
| IV. La puja | 1:35 – 2:00 | Martín la supera desde su casa. A Lucía le vuelve la plata al instante. |
| V. El cierre | 2:00 – 2:35 | La subasta cierra, se liquida, el reparto queda en la cadena y el espacio escribe al ganador. |
| VI. Por qué funciona | 2:35 – 3:00 | Stellar, lo que ya está hecho y el lema. |

---

## Guion escena por escena

### Acto I · El problema (0:00 – 0:25)

**Escena 1 · 0:00 – 0:12**
- **Se arma:** maqueta ilustrada de un posteo de Instagram con un cuadro (cuenta ficticia, sin marcas reales). Suben comentarios animados: "ofrezco 50", "60!", "80 y la cierro". Responde el taller: "¡Adjudicada! Te escribo por privado".
- **Voz en off (el espacio):**
  > "En Mendoza rematamos obra así: por comentarios, a mano alzada. Alguien gana… y después hay que salir a cobrarle."
- **Subtítulo (0:00 – 0:03, grande sobre el posteo):** *Ganar un remate no es pagarlo.*

**Escena 2 · 0:12 – 0:25**
- **Se arma:** maqueta ilustrada de un chat con el mensaje "Hola! Te paso el alias para la transferencia 🙂" y abajo *visto*. Transición a un calendario ilustrado que avanza tres días.
- **Voz en off:**
  > "Y muchas veces el que ganó no paga. La artista espera, el cuadro vuelve a la pared. Una promesa no vale nada: vale la plata en la cuenta."

### Acto II · La muestra (0:25 – 0:55)

**Escena 3 · 0:25 – 0:35**
- **Se arma:** captura real de la portada (`/`): "Mendoza, de cerca", con el paisaje de viñedos de fondo y *Los mantones de Manila* a la derecha. Scroll lento hasta "Artistas para descubrir": Fernando Fader, Fidel Roig Matóns, Roberto Azzoni.
- **Voz en off:**
  > "Por eso hicimos Artemi: en cada muestra, cada obra tiene su propia subasta, y cada oferta está respaldada desde que se hace."

**Escena 4 · 0:35 – 0:47**
- **Se arma:** recreación fiel de "Cargar una obra" (`/admin/cargar`). El Torrini ya está en la muestra real como subasta 0, así que esta carga se recrea y no se duplica nada en Testnet. Los campos se completan solos:
  - Título "Retrato de Víctor Torrini", Artista "Fernando Fader", Año "1913", Técnica "Óleo sobre cartón", Medidas "39,5 × 32 cm", la imagen.
  - Precio base (USDC) "50", Incremento mínimo (USDC) "5", Porcentaje para la artista "80". Línea de ayuda: "Con el precio base, la artista cobra 40 USDC y el espacio 10 USDC."
  - Cierre: fecha y hora.
  - Slug: `atardecer-en-uspallata`, para que coincida con la ficha real de la escena 6.

  Clic en **Crear subasta y publicar obra** → "Creando la subasta en Stellar…" → **"Listo: «Retrato de Víctor Torrini» ya está en la muestra (subasta #0)."**, con los botones "Ver ficha", "Hoja de QR" y "Ver transacción".
- **Voz en off:**
  > "El espacio carga la obra, el precio base y el reparto. Al guardar, la subasta se crea en Stellar con esas reglas fijas, antes de la primera oferta."
- **Subtítulo:** *Obra de ejemplo: reproducción de dominio público. En una muestra real, el 80 % es para quien la pintó.*

**Escena 5 · 0:47 – 0:55**
- **Se arma:** captura real de `/qr` ("Cartelas con QR para la muestra"). La cartela del Torrini se recorta en animación y vuela a la pared de la sala ilustrada, al lado del cuadro.
- **Voz en off:**
  > "Imprimimos el QR y lo pegamos al lado del cuadro. Nada más hace falta en la sala."

### Acto III · La oferta (0:55 – 1:35)

**Escena 6 · 0:55 – 1:08**
- **Se arma:** Lucía ilustrada frente al cuadro, de noche, apunta el celular al QR. Zoom al marco del celular con la captura real de la ficha (`/obra/atardecer-en-uspallata`): la obra, la descripción, el panel con "Precio base 50 USDC", "Todavía no hay ofertas" y la cuenta regresiva. Debajo, el formulario: "Tu oferta", "Mínima actual: 50 USDC", el monto precargado en 50 y el botón **Conectar y ofertar**.
- **Voz en off:**
  > "Lucía nunca usó una wallet. Escanea el QR y ve la obra, su historia, cuánto falta para el cierre y desde cuánto se puede ofertar. Sin instalar nada."

**Escena 7 · 1:08 – 1:22**
- **Se arma:** capturas reales en el marco del celular, en orden:
  1. Lucía toca **Conectar y ofertar**.
  2. Se abre "Entrá a la muestra", con el botón **Entrar con huella o Face ID** y debajo "Creamos tu cuenta de la muestra en un toque. Sin contraseñas ni apps.".
  3. Ícono ilustrado de huella → "Preparando tu cuenta…" → **"¡Listo!"**, con "Saldo de prueba: 200 USDC" y "Tu cuenta quedó lista para ofertar." → botón "Entrar a la muestra".
  4. De vuelta en la ficha, el formulario "Antes de tu primera oferta" / "¿Cómo te contactamos si ganás?", con los campos Nombre, Apellido y Teléfono (con código de área), completados con datos de prueba.
- **Voz en off:**
  > "Entra con su huella. La cuenta se crea y queda lista sola. Deja nombre, apellido y teléfono, para que el espacio pueda escribirle si gana."
- **Subtítulo:** *Red de prueba: los USDC de esta demo no son plata real.*

**Escena 8 · 1:22 – 1:35**
- **Se arma:** el monto sigue en 50 → Lucía toca **Guardar y ofertar** (en el primer uso es el único botón: guarda el contacto y manda la oferta) → "Confirmá en tu wallet…" → "Enviando a la red…" → "Tu oferta de 50 USDC está depositada.". El panel pasa a "Puja actual 50 USDC" y **"Vas ganando vos"**.
- **Voz en off:**
  > "Y oferta. Pero acá ofertar no es prometer: es depositar. Sus 50 USDC quedan guardados en el contrato de la subasta, no en una cuenta nuestra."
- **Subtítulo:** *Ofertar es depositar.*

### Acto IV · La puja (1:35 – 2:00)

**Escena 9 · 1:35 – 1:47**
- **Se arma:** Martín ilustrado en el sillón de su casa. En su celular, captura real de `/muestra` → la misma ficha. Tiene la cuenta y el contacto cargados de antes, así que ve el monto precargado en 55, "Mínima actual: 55 USDC", y toca **Ofertar 55 USDC**.
- **Voz en off:**
  > "Martín sigue la muestra desde su casa. Le gusta el mismo cuadro y ofrece 55."

**Escena 10 · 1:47 – 2:00**
- **Se arma:** vuelta a la sala ilustrada. En el celular de Lucía, captura real: **"Te superaron. Tus 50 USDC ya volvieron a tu wallet."** y "Va ganando GADR…23JB", con la etiqueta ilustrada "Martín" al lado. Inserto corto de la transacción en stellar.expert: una sola transacción con el depósito de Martín y la devolución a Lucía.
- **Voz en off:**
  > "En ese mismo instante, a Lucía le vuelve su plata. No tiene que pedirla ni esperar al cierre: la devolución viaja en la misma transacción que la oferta de Martín."
- **Subtítulo:** *Si te superan, tu plata vuelve al instante.*

### Acto V · El cierre (2:00 – 2:35)

**Escena 11 · 2:00 – 2:14**
- **Se arma:** la ficha con la cuenta regresiva en los últimos segundos → la etiqueta **Cerrada** y "Subasta cerrada · ganó GADR…23JB con 55 USDC", con la etiqueta ilustrada "Martín". Botón **Liquidar subasta** → "Confirmá en tu wallet…" → **"Obra vendida"**: "Ganó GADR…23JB con 55 USDC" y la barra de reparto con "Artista · 80 % 44 USDC" y "Espacio · 20 % 11 USDC".
- **Voz en off:**
  > "Cuando la subasta cierra, la oferta ganadora ya está paga. Cualquiera puede liquidarla, y el contrato reparte lo recaudado con el porcentaje que se fijó al principio."
- **Subtítulo:** *Tiempo editado · anti-sniping: si alguien oferta en los últimos 5 minutos, el cierre vuelve a 5 minutos desde esa oferta.*

**Escena 12 · 2:14 – 2:24**
- **Se arma:** captura de la liquidación en stellar.expert, con dos transferencias resaltadas: una a la cuenta de la artista y otra a la del espacio.
- **Voz en off:**
  > "Y cualquiera puede verificarlo: cuánto cobró la artista y cuánto el espacio queda a la vista de todos en la cadena."

**Escena 13 · 2:24 – 2:35**
- **Se arma:** captura del panel del espacio, pestaña **Ventas y contactos** (`/admin/ventas`): "Entregas para coordinar". Aparece la ficha de la obra con el nombre y apellido de prueba de Martín y un teléfono de prueba. Cursor animado sobre **Escribir por WhatsApp**. Transición a la obra envuelta, ilustrada, lista para entregar.
- **Voz en off:**
  > "Nosotros ya no perseguimos a nadie: vemos quién ganó, le escribimos y coordinamos la entrega. La plata ya está."

### Acto VI · Por qué funciona (2:35 – 3:00)

**Escena 14 · 2:35 – 2:50**
- **Se arma:** composición limpia sobre el fondo de la marca, con tres ideas que aparecen de a una: **USDC** · **un contrato Soroban que guarda, devuelve y reparte** · **todo verificable**. Abajo, en grande y legible: "Contrato Soroban en Stellar Testnet · CDX6G3F5…PZ2RLJ" y el link `stellar.expert/explorer/testnet/contract/CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ`.
- **Voz en off:**
  > "Esto corre sobre Stellar: dólares digitales, confirmaciones en segundos y costos mínimos. Un contrato Soroban, ya desplegado en la red de prueba, guarda, devuelve y reparte sin intermediarios. Las transacciones que viste son reales."

**Escena 15 · 2:50 – 3:00**
- **Se arma:** vuelve la sala ilustrada con el *Retrato de Víctor Torrini* en la pared y la cartela QR al lado. Fundido al logo de Artemi (`web/public/brand/artemi-logo.png`).
- **Voz en off:**
  > "Artemi. La obra cuelga en la pared. La puja vive en la cadena."
- **Subtítulo final:** *artemi-arte.vercel.app · Demo en Stellar Testnet con USDC de prueba.*

---

## Notas de producción

**Antes de armar**
- Las capturas reales salen de una corrida en Testnet con dos cuentas de prueba: una nueva para Lucía (creada con passkey, para capturar el diálogo "Entrá a la muestra" y el formulario de contacto) y una para Martín, ya creada, con saldo y con su contacto guardado (por eso a él le aparece "Ofertar 55 USDC" directo). Cómo preparar subastas y cuentas: `scripts/README.md` (`setup-usdc.sh`, `demo-wallets.sh`).
- Anti-sniping: si alguien oferta cuando faltan menos de 5 minutos, el cierre pasa a ser 5 minutos después de esa oferta (no se suman 5 al cierre anterior). En la ficha se lee "Si alguien oferta ahora, el cierre vuelve a 5 minutos desde ese momento.". Por eso las capturas de la puja (actos III y IV) y las del cierre (acto V) pueden salir de subastas distintas, o de la misma esperando el cierre.
- Los montos del acto V (55 USDC → 44 / 11) tienen que coincidir con la subasta de las capturas. Si se usa otra con otros montos, ajustar la voz en off.
- Las recreaciones (escena 4 y cualquier pantalla que no se pueda capturar) copian literal los textos de la UI de este guion. No se inventan textos ni pantallas.
- Si se ve la barra de direcciones en la escena 6, muestra `/obra/atardecer-en-uspallata`: es el slug real del Torrini (heredado de un nombre viejo). Se puede dejar o recortar la barra.
- En pantalla, el ganador aparece con su dirección corta `GADR…23JB`, la misma cuenta que ganó la subasta 5 de los insertos. La subasta 5 no tiene ficha en la app, así que las pantallas de cierre y liquidación con esa dirección son recreación. El nombre "Martín" va solo en la etiqueta ilustrada, nunca dentro de la UI.

**Pendiente**
- Validación con gente de afuera: `docs/validacion.md` no tiene datos todavía, así que el video no la menciona. Si se hace la prueba antes de cerrar el video, sumar una línea en la escena 15, antes del lema, solo con números reales: "Lo probamos con [N] personas de afuera: [N] ofertaron solas en [mm:ss]." (+9 palabras, entra en el aire de la escena).

**Verificado**
- `cd contracts && cargo test --lib`: 21 tests en verde (28/11/2026). Se puede poner "21 tests en verde" como texto en pantalla en la escena 14.

**Lo que no puede faltar**
- El subtítulo "red de prueba / USDC de prueba" en el acto III y al final.
- El subtítulo de tiempo editado con la regla anti-sniping (escena 11) donde se corta el tiempo entre la puja y la liquidación. No simular que el anti-sniping no existe.
- La aclaración de que el *Retrato de Víctor Torrini* es una reproducción de dominio público: va como subtítulo en la escena 4.
- No decir "plata real" ni "dólares" para los montos de la demo: son USDC de prueba.
- "Las transacciones que viste son reales" (escena 14) vale solo si los insertos de stellar.expert de las escenas 10 y 12 son transacciones reales de Testnet (las de la corrida o las del smoke test). Las pantallas recreadas (escena 4) no son transacciones.

**Lo que nunca aparece en pantalla**
- Secret keys, frases de recuperación o la importación de una wallet.
- Teléfonos o datos personales reales: el contacto de Martín en el panel es de prueba.
- Gente real filmada: todo personaje es ilustración.

**Respaldo para los insertos de stellar.expert**
- **Corrida con los montos de la historia (subasta 5, 28/11/2026), para usar en las escenas 10 y 12.** Se hizo por CLI con las identidades de prueba: no está en el catálogo, así que no aparece en `/muestra`. Precio base 50, incremento 5, reparto 80/20. Artista `GCWN…UMTF`, espacio `GAWD…WYOQ`, primera oferta `GBQB…RDNL` (50 USDC), ganador `GADR…23JB` (55 USDC).
  - Creación de la subasta: [`15f41d06…2c3c3c`](https://stellar.expert/explorer/testnet/tx/15f41d060773bd182f64961396b2b0d53f42cf7e7d391c0c585da351de2c3c3c)
  - Oferta de 50 USDC: [`ad25c955…2592c3`](https://stellar.expert/explorer/testnet/tx/ad25c955e2758b932eb742cab149f33977367e2fba9caf0fee274e65652592c3)
  - **Escena 10**, oferta de 55 USDC con devolución de los 50 en la misma transacción: [`de35d347…bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded)
  - **Escena 12**, liquidación con reparto 44 / 11 USDC: [`040ae167…d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685)

  En esas transacciones las cuentas son direcciones de prueba, no las de las capturas de la app. La etiqueta ilustrada "Martín" puede señalar `GADR…23JB` en el inserto.
- Smoke test original (subasta 3, otros montos): oferta superada con devolución [`490b3cf0…eaef1e`](https://stellar.expert/explorer/testnet/tx/490b3cf06e07543f3524a0f9195843fac1567c545db56a062c27761e68eaef1e) y liquidación 9,6 / 2,4 USDC [`f2b18805…f07ac2`](https://stellar.expert/explorer/testnet/tx/f2b18805b61449fe56fa073be19ef92315a9b3facbf21369fd65a10ce4f07ac2). Si se usan estas, la voz del acto V habla del reparto sin dar montos.

**Datos públicos para la descripción del video**
- App: <https://artemi-arte.vercel.app>
- Repo: <https://github.com/franfernande/rematarte>
- Contrato (Testnet): `CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ`

---

## Ritmo de la voz (2,5 palabras/s)

Conteo de las palabras de la voz en off de cada escena (los números cuentan como una palabra). Ninguna escena se pasa de su franja.

| Escena | Franja | Seg. | Palabras | Tope (2,5/s) | Voz estimada |
|---|---|---:|---:|---:|---:|
| 1 | 0:00 – 0:12 | 12 | 19 | 30 | 7,6 s |
| 2 | 0:12 – 0:25 | 13 | 28 | 32 | 11,2 s |
| 3 | 0:25 – 0:35 | 10 | 22 | 25 | 8,8 s |
| 4 | 0:35 – 0:47 | 12 | 28 | 30 | 11,2 s |
| 5 | 0:47 – 0:55 | 8 | 17 | 20 | 6,8 s |
| 6 | 0:55 – 1:08 | 13 | 28 | 32 | 11,2 s |
| 7 | 1:08 – 1:22 | 14 | 25 | 35 | 10,0 s |
| 8 | 1:22 – 1:35 | 13 | 26 | 32 | 10,4 s |
| 9 | 1:35 – 1:47 | 12 | 15 | 30 | 6,0 s |
| 10 | 1:47 – 2:00 | 13 | 30 | 32 | 12,0 s |
| 11 | 2:00 – 2:14 | 14 | 27 | 35 | 10,8 s |
| 12 | 2:14 – 2:24 | 10 | 21 | 25 | 8,4 s |
| 13 | 2:24 – 2:35 | 11 | 19 | 27 | 7,6 s |
| 14 | 2:35 – 2:50 | 15 | 34 | 37 | 13,6 s |
| 15 | 2:50 – 3:00 | 10 | 13 | 25 | 5,2 s |
| **Total** | | **180** | **352** | | **140,8 s** |
