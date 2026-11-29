# Pitch — Artemi

**Frase de una línea:** Artemi convierte cada obra de una muestra en una subasta con respaldo real: ofertar es depositar, si te superan la plata vuelve al instante, y para la artista la oferta ganadora ya está paga.

> **Artemi: el que gana, ya pagó.**

**Equipo:** Fran Fernández, Antonio Chocobar y Sebastián Villarreal.  
**Repo:** <https://github.com/franfernande/rematarte>  
**Web:** <https://artemi-arte.vercel.app> (los QR se imprimen desde `/qr`).  
**Evento:** Hackathon Sin Coordenadas | Argentina (BAF × Stellar, ToraBlock, FLAT), Eje I Arte.

## Antes de presentar

- [ ] URL pública y QR funcionando en celulares del equipo.
- [ ] Demo ensayada según `DEMO.md`.
- [ ] Video de respaldo listo.
- [ ] Slide con el contrato y los hashes de la subasta 5 en stellar.expert.

## El pitch para decir en vivo (~2:20–2:30)

Versión para presentar en persona. Parte del guion del video, pero suma lo que en vivo conviene decir: el cierre que se extiende, por qué hace falta la blockchain y el momento de la demo. Los subtítulos son solo para ubicarse.

### Problema

> Muchos remates de arte se hacen por Instagram o a mano alzada. Alguien gana… y después no paga: el artista o el taller queda persiguiendo una transferencia. La promesa de compra no vale nada; solo vale la plata en la cuenta.
>
> Y cuando una obra tiene varios interesados, la artista queda en el medio: decidir a quién vendérsela o ponerse a negociar.

### Para quién

> Artemi es para artistas, talleres y espacios culturales que venden obra durante una muestra.

### Solución

> Cada obra tiene un QR y su propia subasta. Lo escaneás, entrás con tu huella y ofertás desde el celular, sin instalar nada. La clave: en Artemi, ofertar es depositar, no prometer. Si te superan, la plata vuelve sola, en la misma transacción. Y si alguien oferta en el último minuto, el cierre se extiende: nadie se la lleva barata.

### Beneficios para la artista

> Para la artista, la oferta ganadora ya está paga, vende al mejor precio y no negocia con nadie.

### Caso real (acá va la demo)

> En la red de prueba: Lucía escanea el QR y ofrece 50 dólares, que quedan depositados. Martín, desde su casa, ofrece 55, y en esa misma transacción a Lucía le vuelven sus 50. Al cierre, el contrato reparte solo: 44 para la artista y 11 para el espacio. Todo verificable en la cadena.

*En vivo: escanear el QR de la pantalla, ofertar desde el celular y abrir la transacción en stellar.expert. Si algo falla, mostrar las transacciones de la subasta 5 (evidencia abajo).*

### Por qué Stellar

> ¿Por qué blockchain? Sin ella, alguien tiene que guardar la plata de los postores: nosotros o el espacio. Con un contrato en Stellar nadie la guarda: se devuelve y se reparte sola, en segundos y con costos mínimos, y cualquiera lo verifica.

### Modelo de negocio

> Artemi cobra un 10 % solo cuando la obra se vende, y se lo cobra al espacio. En la subasta real de prueba, la obra se vendió a 55 dólares: 44 para la artista, 11 para el espacio, y de esos 11, 5,50 serían de Artemi. Para comparar: una casa de remates grande le cobra al comprador entre 27 y 28 %, y una galería se queda con la mitad de la obra. Además, un plan para quienes rematan seguido, como fundaciones, ferias y bodegas, y a futuro una regalía de reventa: si la obra se revende, la artista vuelve a cobrar.

### Marco legal y cierre

> Y está pensado para la ley argentina: Artemi no custodia fondos ni cambia pesos por cripto. Vende el espacio, y si el remate es formal, lo conduce un martillero matriculado, como pide la Ley 20.266, con Artemi como herramienta.
>
> Artemi: el que gana, ya pagó.

**Notas para decirlo:**

- Pausas cortas después de «solo vale la plata en la cuenta» y antes del eslogan final.
- «Lucía» y «Martín» son los nombres de la historia; en la cadena figuran sus direcciones de prueba (ver evidencia abajo).
- Si «20.266» se traba, decir «veinte mil doscientos sesenta y seis».
- Si el tiempo aprieta, lo primero que se corta es la frase de los interesados del problema; lo último, «Por qué Stellar».
- Si hay que bajar a ~2:15, en el modelo de negocio se corta la comparación con casas de remate y galerías y queda solo: «10 % solo si se vende; en la subasta real, 5,50 de 55 dólares».

## Evidencia técnica para mostrar en slides

**Deploy Testnet**

- Contrato: [`CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ`](https://stellar.expert/explorer/testnet/contract/CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ)
- WASM hash: `53ffb83a703f879cef1c2c9b4e41907399ddc0145779bb58aadadb99edbb9860` — verificado byte a byte contra el build local.
- 21 tests del contrato en verde.
- USDC de prueba propio: asset clásico `USDC`, issuer `GDNQJIVKZNQTS4ZGH2W6VJPK4SQP4JIJR4YMWK7UHNOGQNYWN3F2BF3D`; SAC `CA7IN3NREHPGR2UPBIJX52T4KCXVZVMOCUWC2OBK3T6JXJDSR77WAQGV`.
- Los IDs públicos están en `web/data/deploy.testnet.json`.

**El caso real del pitch — subasta 5 (28/11/2026)**

Precio base 50, incremento 5, reparto 80/20. Primera oferta (Lucía) `GBQB…RDNL`, ganador (Martín) `GADR…23JB`, artista `GCWN…UMTF`, espacio `GAWD…WYOQ`. Se corrió por CLI con identidades de prueba: no tiene ficha en `/muestra`.

| Acción | Hash en stellar.expert Testnet |
|---|---|
| Creación de la subasta | [`15f41d060773bd182f64961396b2b0d53f42cf7e7d391c0c585da351de2c3c3c`](https://stellar.expert/explorer/testnet/tx/15f41d060773bd182f64961396b2b0d53f42cf7e7d391c0c585da351de2c3c3c) |
| Oferta de Lucía por 50 USDC | [`ad25c955e2758b932eb742cab149f33977367e2fba9caf0fee274e65652592c3`](https://stellar.expert/explorer/testnet/tx/ad25c955e2758b932eb742cab149f33977367e2fba9caf0fee274e65652592c3) |
| Oferta de Martín por 55 USDC, con devolución de los 50 a Lucía en la misma transacción | [`de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded) |
| Liquidación: 44 USDC a la artista, 11 al espacio | [`040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685) |

**Smoke test anterior — subasta 3 (otros montos, por si preguntan por anti-sniping)**

- Una oferta baja fue rechazada con `BidTooLow`.
- El postor superado recuperó exactamente 10 USDC de prueba en la misma transacción de la oferta siguiente: [`490b3cf0…eaef1e`](https://stellar.expert/explorer/testnet/tx/490b3cf06e07543f3524a0f9195843fac1567c545db56a062c27761e68eaef1e).
- El anti-sniping extendió el cierre de `1795801044` a `1795801289`.
- Liquidación 9,6 / 2,4 USDC de prueba: [`f2b18805…f07ac2`](https://stellar.expert/explorer/testnet/tx/f2b18805b61449fe56fa073be19ef92315a9b3facbf21369fd65a10ce4f07ac2); un segundo `settle` fue rechazado.

**Para un jurado mixto, si preguntan:**

- **Escrow:** la plata queda retenida por el contrato mientras dura la puja, no por nosotros.
- **Reembolso atómico:** la devolución al postor superado ocurre dentro de la misma transacción de la nueva oferta.
- **Anti-sniping:** una oferta cuando faltan menos de 300 segundos corre el cierre a 300 segundos después de esa oferta (`now + 300`), sin acortarlo nunca.
- **Reembolso pendiente:** si una devolución no puede completarse, la subasta no se bloquea: el monto queda registrado y la persona lo reclama con `claim_refund`.

## Mapa criterio → dónde lo cubrimos

| Criterio (25% c/u) | Bloque del pitch | Mensaje central |
|---|---|---|
| Problema real | Problema | Quien gana un remate informal no siempre paga; con varios interesados, la artista negocia sola. |
| Conexión con los ejes | Para quién · Solución | Nace de muestras, obra física, artistas y espacios culturales; sin Arte no existe el caso de uso. |
| Producto y validación | Solución · Beneficios · Modelo de negocio | QR → huella → ofertar es depositar → devolución al instante → liquidación con reparto fijo. |
| Ejecución técnica | Caso real · Stellar | Contrato en Testnet, 21 tests, subasta 5 con los cuatro hashes verificables. Es el primer desempate: mostrar los hashes en slide. |

## Preguntas probables del jurado y respuestas cortas

### 1. ¿Por qué no Mercado Pago o una transferencia?

Porque una transferencia después de ganar vuelve a ser una promesa. Mercado Pago puede mover plata, pero no resuelve por sí solo la retención condicional, la devolución automática al superado y el reparto final verificable en una sola ejecución.

### 2. ¿Y si el ganador no retira la obra?

El contrato garantiza el pago, no la logística física. La entrega o el retiro se coordinan con el espacio, que es quien vende y responde ante el comprador; antes de un producto real hay que fijar reglas de retiro y plazos.

### 3. ¿Cómo entra el público? ¿Necesita una wallet o saber de cripto?

No. Escanea el QR, entra con su huella o Face ID (passkey) y la cuenta se crea sola, sin instalar nada; ya funciona en Testnet. La cuenta vive en el dispositivo del postor (passkey o clave local), o en su propia wallet si ya tiene una: Artemi no guarda claves de nadie. Del lado de la artista, recibe USDC en una cuenta y no administra el contrato.

### 4. ¿Quién custodia la plata durante la subasta?

Nadie del equipo ni el espacio: la retiene el contrato Soroban, de código público. Las únicas salidas previstas son la devolución al postor superado, el reclamo de un reembolso pendiente o la liquidación entre artista y espacio. Nadie del equipo puede mover esos fondos ni cambiar el reparto una vez creada la subasta.

### 5. ¿Artemi es un PSAV? ¿Tiene que registrarse ante la CNV (Ley 27.739)?

Deben registrarse quienes custodian, intercambian o transfieren activos virtuales por cuenta de terceros. Artemi se diseñó para no hacer ninguna de esas cosas: no guarda claves de usuarios, no recibe fondos (van al contrato), no cobra comisión dentro del contrato y no ofrece cambio de pesos a USDC; comprar o vender USDC queda en manos de proveedores registrados.

### 6. ¿Y los martilleros? ¿Artemi hace remates (Ley 20.266)?

El remate público es una actividad reservada a martilleros matriculados, y por eso Artemi no se presenta como rematador. Cada subasta es una venta por mejor oferta que organiza el propio espacio, que es quien vende. Si el espacio quiere un remate público formal, lo conduce un martillero matriculado usando Artemi como herramienta.

### 7. ¿Cómo gana plata Artemi?

Con tres fuentes:

- **10 % solo cuando la obra se vende** (propuesta comercial; en la demo, en red de prueba, no se cobra). Se le cobra al espacio u organizador como servicio de software, fuera del contrato: el contrato hoy reparte solo entre artista y espacio, y Artemi no custodia ni toca esos fondos.
- **Plan para organizadores recurrentes:** fundaciones, ferias y bodegas que hacen remates repetidamente.
- **Regalía de reventa (propuesta a futuro):** si la obra se revende, la artista vuelve a cobrar. Hoy no está implementada en el contrato.

**Con números reales:**

| | Cifra | Fuente |
|---|---|---|
| Subasta 5 (red de prueba) | Venta 55 USDC → 44 artista / 11 espacio | [tx 040ae167…](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685) |
| Artemi con el 10 % | 5,50 USDC, que salen de los 11 del espacio | cálculo sobre la subasta 5 |
| Costo de red de la liquidación | 0,001152 XLM | `feeCharged` del ledger 5.969.792 |
| Casa de remates grande (prima al comprador) | 27 % hasta USD 1 M (2025); 28 % hasta USD 2 M desde feb-2026 | Sotheby's: [The Art Newspaper](https://www.theartnewspaper.com/2026/02/17/sothebys-adjusts-buyers-premiums-fee-structures-securitisation), [Antiques Trade Gazette](https://www.antiquestradegazette.com/news/2026/sotheby-s-raises-buyer-s-premium-to-28-at-the-lower-tier/) |
| Galería (costumbre) | se queda con el 50 % de la obra | [La Gaceta](https://www.lagaceta.com.ar/nota/222629/espectaculos/sueno-arte-casa.html), [Hyperallergic](https://hyperallergic.com/its-time-rethink-the-50-50-split-with-art-galleries) |

### 8. ¿Qué pasa si nadie oferta?

No se mueve plata. Al cierre, la liquidación marca la subasta como terminada sin ganador y sin transferencias: nadie depositó, así que no hay nada que devolver ni repartir. La obra sigue siendo del espacio.

### 9. ¿Qué pasa si alguien oferta en el último segundo?

Si faltan menos de 300 segundos, el contrato extiende el cierre a 300 segundos después de esa oferta (`now + 300`). En el smoke test de la subasta 3 el cierre se movió de `1795801044` a `1795801289`; así nadie gana con una puja imposible de contestar.

### 10. ¿Qué pasa si el contrato no puede devolverle la plata al postor superado?

La subasta no se bloquea. El monto queda registrado como reembolso pendiente y esa persona lo reclama después con `claim_refund`; el evento `refund` marca `pending: true` para que la interfaz pueda mostrarlo.

### 11. ¿Por qué Stellar?

Sin blockchain, alguien tiene que guardar la plata de los postores: o Artemi la custodia (y tendría que registrarse como PSAV ante la CNV, Ley 27.739) o hay que confiar en el espacio. Con el contrato, nadie la guarda: queda bloqueada en reglas públicas, se devuelve sola en la misma transacción en que alguien supera la oferta y se reparte sola al cierre, y cualquiera lo puede verificar sin pedirnos permiso.

La prueba está en la subasta 5: la oferta de 55 con la devolución de los 50 en la misma transacción ([`de35d347…bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded)) y la liquidación 44 / 11 ([`040ae167…d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685)). Y Stellar lo hace práctico en una muestra: USDC, confirmaciones en segundos y costos mínimos.

### 12. ¿Por qué USDC de prueba y no USDC de Circle?

Porque el MVP corre en Testnet, sin dinero real, y necesitamos fondear wallets del jurado sin riesgo. El contrato recibe el token como parámetro: en mainnet se usaría el SAC de USDC de Circle, sin reescribir la lógica de la subasta.

### 13. ¿Cómo se pasa de USDC a pesos?

Queda fuera del MVP y fuera de Artemi: comprar o vender USDC lo hacen proveedores de servicios de activos virtuales registrados. La facturación en pesos y los impuestos de la venta corresponden al espacio y a la artista, que son quienes venden y cobran.

### 14. ¿Puede el admin quedarse con la plata?

No: en el contrato actual no hay ninguna función para que el admin retire fondos de una subasta. La plata solo sigue los caminos de devolución, reclamo pendiente o liquidación. Antes de mainnet corresponde una auditoría y un build verificable SEP-55.

## Recomendaciones para las slides

1. **Artemi** — frase de una línea + «Artemi: el que gana, ya pagó.» + QR grande de entrada a la demo.
2. **El problema: ganar no es pagar** — remate por Instagram / mano alzada, la artista persiguiendo la transferencia.
3. **Para quién** — artistas, talleres y espacios culturales que venden obras durante una muestra.
4. **Cómo funciona** — QR → huella → ofertar es depositar → si te superan, la plata vuelve → liquidación con reparto fijo.
5. **Caso real, subasta 5** — 50 → 55 con devolución en la misma transacción, 44 / 11 al cierre, los cuatro hashes y el contrato en stellar.expert.
6. **Modelo de negocio** — 10 % solo si se vende (5,50 de 55 USDC en la subasta 5) frente a 27–28 % de una casa de remates y 50 % de una galería; plan para organizadores recurrentes; regalía de reventa (a futuro).
7. **Marco legal** — no custodia fondos, vende el espacio, martillero matriculado para el remate formal (Ley 20.266); detalle en `MARCO-LEGAL.md`.
8. **Stellar y cierre** — confirmaciones en segundos, costos mínimos, 21 tests + eslogan.

## Pendientes (no decir hasta tenerlos)

- `[COMPLETAR: link al video de respaldo cuando exista]`
- `[COMPLETAR: datos de validación con artistas, espacios y público, solo si son reales (docs/interno/validacion.md)]`
