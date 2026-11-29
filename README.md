# Artemi

**Subastas de arte en vivo con respaldo real en Stellar.** Cada obra de una muestra tiene un QR y su propia subasta: ofertar es depositar USDC en un contrato, si te superan la plata vuelve al instante, y para la artista la oferta ganadora ya está paga.

> **Artemi: el que gana, ya pagó.**

| | |
|---|---|
| **App en producción** (Stellar Testnet) | <https://artemi-arte.vercel.app/> |
| **Video demo** | <https://www.youtube.com/watch?v=HoaGhFmnfA4> |
| **Slides** | <https://docs.google.com/presentation/d/1mehDxbuRjmFCFWVvy9o3c6XO62YDAb4b/edit?usp=sharing> |

**A simple vista:** [Pitch](PITCH.md) · [Modelo de negocio](MODELO-DE-NEGOCIO.md) · [Stellar y caso real](STELLAR.md) · [Marco legal](MARCO-LEGAL.md) · [Validación](VALIDACION.md) · [Guion de la demo](DEMO.md)

Proyecto para la hackathon **Sin Coordenadas | Argentina** ([bases y requisitos](https://sincoordenada-argentina.netlify.app/#reto)), organizada por BAF × Stellar junto a ToraBlock y FLAT. **Eje I · Arte**: proyectos que ayudan a crear, mostrar, vender o financiar obra. Entrega: sábado 28 de noviembre, 23:59 (hora de Argentina), en Apex.

---

## El problema

Muchos remates de arte se hacen por comentarios de Instagram o a mano alzada. Después, quien gana no siempre paga: la artista o el taller queda esperando una transferencia que quizá nunca llega, o teniendo que salir a cobrarle a alguien. La promesa de compra no vale nada; solo vale la plata en la cuenta.

Además, cuando una obra está en exposición puede tener varios interesados: queda en manos de la artista decidir a quién vender, o negociar y elegir al mejor postor.

**Validado con gente real:** una artista plástica de Salta nos contó las dos situaciones con casos propios, y 2 personas externas entraron con su huella y ofertaron sin ayuda. Detalle en [`VALIDACION.md`](VALIDACION.md).

## La solución

Artemi convierte cada obra de una muestra en una subasta con respaldo real:

1. **Cada obra tiene su QR.** La persona está frente a una pintura o escultura que le gustó, escanea el código y abre la ficha, sin instalar nada.
2. **La ficha muestra lo esencial:** foto, título, artista, técnica, hora de cierre y el estado de la puja. Si nadie ofertó, ve el precio mínimo; si ya hay ofertas, ve la actual y desde cuánto puede ofertar.
3. **Ofertar es depositar, no prometer.** Al confirmar, los USDC quedan retenidos en un contrato inteligente en Stellar. No es una promesa: es plata que ya está.
4. **Si te superan, recuperás lo tuyo al instante.** La oferta superada se devuelve en la misma transacción, sin pedirla y sin esperar al cierre.
5. **Al cerrar, el contrato liquida solo.** Paga a la artista y al espacio cultural con un reparto que quedó fijado antes de empezar. La entrega física de la obra se coordina aparte, con el espacio.

**Para la artista:** la oferta ganadora ya está paga, y además la vendió al mejor precio, sin negociar una por una con cada interesado. **Para el público:** pujar es tan simple como escanear un QR y confirmar desde el celular.

## Cómo se usa

**Postor**

- Escanea el QR de la obra y abre su ficha en el celular, sin instalar nada.
- Entra con su huella o Face ID (passkey) y la cuenta se crea sola; también puede usar su propia wallet vía Stellar Wallets Kit (Albedo / Varial). En Testnet, la cuenta nueva recibe hasta 200 USDC de prueba, una vez por cuenta.
- Oferta en 2 toques. Si lo superan, ve el aviso «te superaron» y su plata ya volvió.
- Antes de ofertar puede dejar nombre, apellido y teléfono (firmados con su wallet) para que el espacio le escriba si gana; también puede ofertar sin dejarlos.

**Espacio** (panel `/admin`, con contraseña)

- **`/admin/cargar`**: carga la foto, la ficha y las condiciones de la obra (precio base, incremento mínimo y porcentaje para la artista). Al crear la subasta, esas reglas quedan fijas en el contrato: nadie puede cambiar el reparto después.
- **`/qr`**: imprime las cartelas en A4 con el QR de cada obra.
- **`/admin/ventas`**: ve quién va ganando cada subasta, quién ganó y su contacto, con link a WhatsApp para coordinar la entrega.

Detalle de rutas y variables en [`web/README.md`](web/README.md).

## Caso real verificable

**Subasta 5 en Stellar Testnet (28/11/2026)**, con USDC de prueba. Precio base 50, incremento 5, reparto 80/20. Es el caso que cuenta el pitch: Lucía oferta 50, Martín oferta 55 y a Lucía le vuelven sus 50 en esa misma transacción; al cierre, el contrato reparte 44 a la artista y 11 al espacio.

| Acción | Transacción en stellar.expert (Testnet) |
|---|---|
| Creación de la subasta | [`15f41d06…2c3c3c`](https://stellar.expert/explorer/testnet/tx/15f41d060773bd182f64961396b2b0d53f42cf7e7d391c0c585da351de2c3c3c) |
| Oferta de 50 USDC (Lucía, `GBQB…RDNL`) | [`ad25c955…2592c3`](https://stellar.expert/explorer/testnet/tx/ad25c955e2758b932eb742cab149f33977367e2fba9caf0fee274e65652592c3) |
| Oferta de 55 USDC (Martín, `GADR…23JB`) con devolución de los 50 en la misma transacción | [`de35d347…bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded) |
| Liquidación: 44 USDC a la artista, 11 al espacio | [`040ae167…d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685) |

- **Contrato de subastas:** [`CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ`](https://stellar.expert/explorer/testnet/contract/CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ)
- **21 tests del contrato en verde** (`cargo test --lib`, ver [Cómo correrlo](#cómo-correrlo)).
- **USDC de prueba:** asset clásico `USDC`, issuer `GDNQJIVKZNQTS4ZGH2W6VJPK4SQP4JIJR4YMWK7UHNOGQNYWN3F2BF3D`, SAC [`CA7IN3NREHPGR2UPBIJX52T4KCXVZVMOCUWC2OBK3T6JXJDSR77WAQGV`](https://stellar.expert/explorer/testnet/contract/CA7IN3NREHPGR2UPBIJX52T4KCXVZVMOCUWC2OBK3T6JXJDSR77WAQGV).

**Smoke test anterior (subasta 3, otros montos):** verificó oferta rechazada por baja, reembolso exacto al postor superado, anti-sniping, liquidación con reparto y rechazo de una segunda liquidación.

- [create_auction](https://stellar.expert/explorer/testnet/tx/1149ae4cfa9b6af3cbdb8753a2b49c936443f4f58691bb7253bbdc74fcce3fa6)
- [oferta de postor1 por 10 USDC](https://stellar.expert/explorer/testnet/tx/d590324ba04324225b8c3141fc9b5fedf7900d30f3b3651e563d5ebe8c5ddf9c)
- [oferta de postor2 por 12 USDC y reembolso a postor1](https://stellar.expert/explorer/testnet/tx/490b3cf06e07543f3524a0f9195843fac1567c545db56a062c27761e68eaef1e)
- [settle con reparto artista/espacio](https://stellar.expert/explorer/testnet/tx/f2b18805b61449fe56fa073be19ef92315a9b3facbf21369fd65a10ce4f07ac2)

### Cómo funciona por dentro

El contrato guarda cada subasta como un `auction_id` dentro de un solo contrato de muestra. Al ofertar, los USDC quedan depositados en escrow en el contrato; si había una oferta anterior, el reembolso se intenta en la misma transacción. Si ese reembolso no puede completarse, no bloquea la puja: queda como reembolso pendiente y la persona lo retira con `claim_refund`.

Cuando llega el cierre, cualquiera puede ejecutar `settle`: el contrato reparte la oferta ganadora entre artista y espacio según el porcentaje fijado al crear la subasta, y el redondeo va a la artista. Si nadie ofertó, la liquidación cierra la subasta sin transferencias. Una oferta en los últimos 300 segundos extiende el cierre a `now + 300` (anti-sniping). Las ofertas, reembolsos y liquidaciones emiten eventos `bid`, `refund` y `settled` para que la web y cualquier auditor puedan leerlos. La interfaz completa está en [`docs/interno/plan.md`](docs/interno/plan.md).

## Por qué Stellar

Sin blockchain, alguien tiene que guardar la plata de los postores: o Artemi la custodia (y tendría que registrarse como PSAV ante la CNV, Ley 27.739) o hay que confiar en el espacio. Con el contrato, nadie la guarda: queda bloqueada en reglas públicas, se devuelve sola en la misma transacción en que alguien supera la oferta y se reparte sola al cierre, y cualquiera lo puede verificar sin pedirnos permiso.

La prueba, en Stellar Testnet (subasta 5):

- Oferta de 55 USDC de prueba con devolución de los 50 de la oferta anterior en la misma transacción: [`de35d347…bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded).
- Liquidación al cierre, 44 USDC de prueba a la artista y 11 al espacio: [`040ae167…d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685).

Y además:

- **USDC nativo**: la puja se respalda con un activo real, no con un número en una base de datos.
- **Liquidación programable**: retener la oferta más alta, devolver a quien pierde y repartir al final son reglas de un solo contrato de código público, no pasos manuales de nadie.
- **Rápido y barato**: confirmación en segundos y fees insignificantes, condición necesaria para devolver ofertas al instante en una sala llena de gente.
- **Verificable**: cualquiera puede auditar en la cadena que la puja se pagó y cómo se repartió.

## Modelo de negocio

- **10 % solo cuando la obra se vende** (propuesta comercial; en la demo no se cobra). Se le cobra al espacio u organizador como servicio de software, fuera del contrato: el contrato hoy reparte solo entre artista y espacio, y Artemi no custodia fondos.
- **Plan para organizadores recurrentes:** fundaciones, ferias y bodegas que hacen remates repetidamente.
- **Regalía de reventa (propuesta a futuro):** si la obra se revende, la artista vuelve a cobrar. Hoy no está implementada en el contrato.

**Con números reales:**

En la misma obra de 55 USDC: **Artemi cobraría 5,50**; una casa de remates grande le sumaría al comprador **14,85 a 15,40** de prima; una galería se quedaría con **27,50**.

| | Cifra | Fuente |
|---|---|---|
| Subasta 5 (red de prueba) | Venta 55 USDC → 44 artista / 11 espacio | [tx 040ae167…](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685) |
| Artemi con el 10 % | 5,50 USDC, que salen de los 11 del espacio | cálculo sobre la subasta 5 |
| Costo de red de la liquidación | 0,001152 XLM | `feeCharged` del ledger 5.969.792 |
| Casa de remates grande (prima al comprador) | 27 % hasta USD 1 M (2025); 28 % hasta USD 2 M desde feb-2026 | Sotheby's: [The Art Newspaper](https://www.theartnewspaper.com/2026/02/17/sothebys-adjusts-buyers-premiums-fee-structures-securitisation), [Antiques Trade Gazette](https://www.antiquestradegazette.com/news/2026/sotheby-s-raises-buyer-s-premium-to-28-at-the-lower-tier/) |
| Galería (costumbre) | se queda con el 50 % de la obra | [La Gaceta](https://www.lagaceta.com.ar/nota/222629/espectaculos/sueno-arte-casa.html), [Hyperallergic](https://hyperallergic.com/its-time-rethink-the-50-50-split-with-art-galleries) |

## Marco legal

Artemi está pensado para la ley argentina. En resumen:

- **Artemi es software; el espacio es quien vende.** El espacio carga la obra, define el precio mínimo y el reparto, crea la subasta y responde ante el comprador.
- **Artemi no custodia fondos.** Cada postor firma con su propia clave y los USDC van directo al contrato; nadie del equipo puede moverlos ni cambiar el reparto.
- **Martilleros (Ley 20.266):** Artemi no se presenta como rematador. Si el remate es formal, lo conduce un martillero matriculado que usa Artemi como herramienta.
- **PSAV (Ley 27.739):** Artemi no guarda claves, no recibe fondos, no cobra comisión dentro del contrato y no cambia pesos por USDC.
- También tuvimos en cuenta las leyes 25.246 (UIF), 24.240 (consumidor), 25.326 (datos personales), 11.723 (propiedad intelectual) y la normativa tributaria.

Detalle completo en [`MARCO-LEGAL.md`](MARCO-LEGAL.md). No reemplaza el asesoramiento de un abogado.

## Mercado y hoja de ruta

**Para quién:** artistas, talleres y espacios culturales que venden obras durante una muestra.

**El mercado, con fuentes:**

| Dato | Fuente |
|---|---|
| El mercado mundial del arte vendió un estimado de **US$ 59.600 millones en 2025** (+4 %); los **remates públicos** sumaron **US$ 20.700 millones** (+9 %). | Art Basel & UBS, [The Art Basel and UBS Global Art Market Report 2026](https://www.artbasel.com/news/the-art-basel-and-ubs-global-art-market-report-2026) |
| **arteBA 2025** (Buenos Aires, 29 al 31 de agosto) reunió **67 galerías de 16 países** y más de **400 artistas**. | [Buenos Aires Herald, 2025](https://buenosairesherald.com/culture-ideas/arts-culture-ideas/buenos-aires-premiere-art-fest-arteba-announces-2025-fair); coincide [Perfil](https://noticias.perfil.com/noticias/cultura/arteba-mas-joven-e-internacional-que-nunca.phtml) |
| **Argentina** es la **segunda de Latinoamérica** en volumen cripto, con **US$ 93.900 millones** entre julio de 2022 y junio de 2025; con el peso argentino, las **stablecoins son más de la mitad** de las compras en exchanges (julio de 2024 a junio de 2025). | Chainalysis, [2025 Geography of Cryptocurrency Report: Latin America](https://www.chainalysis.com/blog/latin-america-crypto-adoption-2025/) (2/10/2025) |

**Hoja de ruta (próximos pasos, sin fechas ni clientes comprometidos):**

1. **De Testnet a la red principal de Stellar** con USDC de Circle: el contrato recibe el token como parámetro, así que no hay que reescribir la subasta. Antes: auditoría y build verificable SEP-55.
2. **Primeros espacios piloto** con muestras reales. Hoy todo corre en Testnet, sin dinero real.
3. **Validar el 10 % con los primeros espacios**: se cobra solo cuando la obra se vende, como servicio de software y fuera del contrato (el contrato reparte solo entre artista y espacio; Artemi no custodia fondos).
4. **Plan para organizadores recurrentes:** fundaciones, ferias y bodegas que hacen remates repetidamente.
5. **Regalía de reventa:** si la obra se revende, la artista vuelve a cobrar. Es una propuesta a futuro; hoy no está en el contrato.
6. **De pesos a USDC con un proveedor registrado (PSAV):** sumar la compra de USDC con un proveedor de servicios de activos virtuales registrado. Artemi no cambia pesos por cripto.

## Alcance del MVP (hackathon)

Una sola muestra, pocas obras, todo real en Stellar Testnet:

- Contrato Soroban (Rust): una subasta por obra: ofertar, devolver al superado, liquidar con reparto fijo artista/espacio.
- Frontend web mobile-first: ficha de obra por QR, entrada con passkey (huella o Face ID) o wallet vía Stellar Wallets Kit (Albedo / Varial), oferta en 2 toques, panel del espacio.
- USDC de prueba vía Stellar Asset Contract (SAC) en Testnet + Friendbot.
- QR impresos que apuntan a cada ficha.

**Queda afuera** (por decisión, para llegar a tiempo): catálogo de artistas, múltiples muestras simultáneas, perfiles de usuario (solo se guarda un contacto para avisar al ganador), NFT/certificado de autoría, pujas automáticas, mainnet.

## Cómo correrlo

### Stack

- **Contrato**: Rust + `soroban-sdk`, deploy en Stellar Testnet, token USDC vía SAC.
- **Frontend**: Next.js mobile-first, `@stellar/stellar-sdk`, passkeys y Stellar Wallets Kit, generador de QR (`/obra/:slug`).
- **Datos**: Stellar RPC para estado de la puja y eventos del contrato.
- **Identidades de demo**: cuentas Testnet (artista, espacio, postores) fondeadas con Friendbot.

### Tests del contrato

```bash
cd contracts
cargo test --lib
```

Usá `cargo test --lib`: en Windows con toolchain GNU, `cargo test` sin `--lib` falla al linkear el cdylib (`export ordinal too large`); en Linux/macOS funcionan los dos.

### Deploy y scripts de Testnet

```bash
bash scripts/setup-usdc.sh
DRY_RUN=1 bash scripts/deploy.sh
bash scripts/deploy.sh
bash scripts/smoke.sh
bash scripts/demo-wallets.sh 3
bash scripts/bindings.sh
```

Los detalles, variables opcionales y orden recomendado están en [`scripts/README.md`](scripts/README.md). No ejecutes `stellar keys secret` salvo que una persona del equipo lo haga manualmente para copiar una clave a un lugar seguro.

### Web

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

La variable `USDC_DISTRIBUTOR_SECRET` se completa solo en `.env.local`/Vercel con el valor que G1 pasa por privado. Los comandos exactos, el panel del espacio y el modo de datos mock/real están en [`web/README.md`](web/README.md). Producción: <https://artemi-arte.vercel.app/> (Vercel); los IDs públicos del deploy están en `web/data/deploy.testnet.json`.

### Estructura del repo

```
contracts/auction/          # Contrato Soroban de la subasta (Rust)
contracts/bindings/auction/ # Bindings TypeScript generados desde el WASM
scripts/                    # Setup de USDC, deploy, smoke test, wallets demo y bindings
web/                        # Frontend Next.js: fichas de obra, QR, wallet, ofertas y panel del espacio
web/data/                   # deploy.testnet.json (I3); obras.json (I2) cuando haya obras reales
PITCH.md · DEMO.md          # Pitch y guion de la demo
MARCO-LEGAL.md              # Marco legal del proyecto
docs/slides/                # Slides del pitch y placas del video
docs/interno/               # Plan, validación, entrega, obras y auditorías del equipo
AGENTS.md                   # Contexto rápido para cualquier agente de código
.devin/skills/              # Skills de Stellar (Devin)
.devin/mcp_config.json      # MCP Stellar Raven (Devin)
.cursor/skills/             # Mismas skills de Stellar (Cursor)
.cursor/mcp.json            # MCP Stellar Raven (Cursor)
```

### Trabajar con agentes de código

El repo incluye contexto de Stellar para que cualquier agente (Devin, Cursor, Claude Code, Codex) escriba código correcto desde el arranque. `AGENTS.md` resume el proyecto; las skills viven en `.devin/skills/` (Devin) y espejadas en `.cursor/skills/` (Cursor). Fuente oficial: [skills.stellar.org](https://skills.stellar.org) y [raven.stellar.org](https://raven.stellar.org).

#### Skills instaladas

Paquete oficial completo ([`stellar/stellar-dev-skill`](https://github.com/stellar/stellar-dev-skill)):

| Skill | Para qué la usamos |
|---|---|
| `smart-contracts` | Escribir, testear y desplegar el contrato Soroban de la subasta (storage, auth, eventos, seguridad, testing) |
| `dapp` | Frontend: conectar wallets (Wallets Kit con Albedo y Varial, ex Freighter), firmar y enviar transacciones, invocar el contrato |
| `assets` | USDC clásico + trustlines + puente SAC para que el contrato use el token |
| `data` | Leer estado y eventos del contrato vía Stellar RPC |
| `standards` | Elegir los SEP correctos (SEP-41 tokens, etc.) y referencias del ecosistema |
| `agentic-payments` | Fuera del MVP: cobros x402/MPP a agentes de IA |
| `cross-chain` | Fuera del MVP: traer USDC desde otras cadenas (CCTP, Axelar, LayerZero) |
| `zk-proofs` | Fuera del MVP: verificación de pruebas ZK on-chain |

Skills de la comunidad (listadas en [skills.stellar.org](https://skills.stellar.org); no las revisa ni mantiene la SDF):

| Skill | Para qué la usamos | Fuente |
|---|---|---|
| `soroban-common-mistakes` | Revisar el contrato de la subasta contra 23 errores comunes (auth, TTL, aritmética, panics) antes de desplegar | [mariaelisaaraya/stellar-security-guide](https://github.com/mariaelisaaraya/stellar-security-guide) (MIT) |

Skills generales para la web (G2):

| Skill | Para qué la usamos | Fuente |
|---|---|---|
| `nextjs-senior` | App Router, límite servidor/cliente y API routes (B1–B6) | [blessedux/agent-skills](https://github.com/blessedux/agent-skills) |
| `deploy-to-vercel` | Deploy en Vercel (B7) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |
| `webapp-testing` | Tests con Playwright en viewport mobile | [anthropics/skills](https://github.com/anthropics/skills) (Apache 2.0) |
| `frontend-design` | Dirección visual de las fichas de obra (B4) | [anthropics/skills](https://github.com/anthropics/skills) (Apache 2.0) |
| `web-design-guidelines` | Revisión de UX y accesibilidad (B4, B5) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) |

#### MCP: Stellar Raven

`stellar-raven` ya viene configurado para Devin (`.devin/mcp_config.json`) y Cursor (`.cursor/mcp.json`). Expone docs oficiales, datos vivos del ecosistema y playbooks, sin API keys, solo un login en el navegador **por usuario**:

- **Devin**: `devin mcp login stellar-raven`
- **Cursor**: aceptar el servidor cuando aparece en Settings → MCP y firmar en el navegador
- **Otro agente**: agregar `https://raven.stellar.org/mcp` como servidor HTTP y autenticar con OAuth

## Requisitos de la competencia y cómo los cubrimos

| Criterio | Cómo lo cubrimos |
|---|---|
| **Funcionalidad** | App en producción en Stellar Testnet: ficha por QR, entrada con passkey, ofertas reales end-to-end con devolución automática, liquidación y panel del espacio (carga de obras, QR, ventas). Contrato con 21 tests en verde. |
| **Problema validado** | Entrevista a 1 artista plástica de Salta: confirmó las ventas que se caen después del "me interesa" y reveló un segundo problema, varios interesados por la misma obra, que sumamos al pitch. Prueba con 2 personas externas: las 2 entraron con huella y ofertaron sin ayuda. Resumen, cambios y lo que falta validar en [`VALIDACION.md`](VALIDACION.md). |
| **Uso de Stellar** | Sin contrato, alguien tendría que custodiar la plata; con Soroban nadie la guarda: escrow, devolución en la misma transacción y reparto automático, verificables en la cadena (subasta 5, ver [Caso real verificable](#caso-real-verificable) y [Por qué Stellar](#por-qué-stellar)). |
| **Experiencia y diseño** | Mobile-first: escanear un QR, entrar con la huella y ofertar en 2 toques, sin instalar nada ni conectar una wallet para mirar. Video demo y placas en [`docs/slides/`](docs/slides/). |
| **Historia y potencial** | Para artistas, talleres y espacios culturales que venden durante una muestra; mercado con fuentes, modelo de negocio y hoja de ruta en [Mercado y hoja de ruta](#mercado-y-hoja-de-ruta). |
| Entrega en Apex | Antes del sábado 28 de noviembre, 23:59 (hora de Argentina). |

## Equipo

- **Fran Fernández** — [@franfernande](https://github.com/franfernande)
- **Antonio Chocobar** — [@Antony27c](https://github.com/Antony27c)
- **Sebastián Villarreal** — [@Shugar03](https://github.com/Shugar03)

## Documentos

- [`PITCH.md`](PITCH.md): pitch para el jurado, evidencia y preguntas frecuentes.
- [`DEMO.md`](DEMO.md): guion de la demo.
- [`MODELO-DE-NEGOCIO.md`](MODELO-DE-NEGOCIO.md): cómo gana Artemi, con cifras reales, mercado y hoja de ruta.
- [`VALIDACION.md`](VALIDACION.md): entrevista y pruebas reales, qué cambiamos y qué falta validar.
- [`STELLAR.md`](STELLAR.md): por qué Stellar, el caso real verificable y cómo funciona el contrato.
- [`MARCO-LEGAL.md`](MARCO-LEGAL.md): marco legal del proyecto.
- [`docs/slides/`](docs/slides/): slides del pitch y placas del video (HTML offline y PowerPoint).
- [`docs/interno/plan.md`](docs/interno/plan.md): plan de trabajo, decisiones D1–D4 e interfaces I1–I4.
- [`docs/interno/validacion.md`](docs/interno/validacion.md): kit de validación con usuarios y artistas.
- [`docs/interno/entrega.md`](docs/interno/entrega.md): checklist de entrega en Apex.
- [`docs/interno/obras.md`](docs/interno/obras.md): relevamiento y publicación de obras reales.
- [`docs/interno/auditorias/`](docs/interno/auditorias/): auditorías de interfaz con capturas.

### Recursos

- Bases del reto: <https://sincoordenada-argentina.netlify.app/#reto>
- Material del kickoff (Drive): <https://drive.google.com/drive/folders/1PUKdQU-0-7CXeK-QeihJsStx8dhk8s43>
- Stellar Skills: <https://skills.stellar.org> — repo `stellar/stellar-dev-skill`
- Stellar Raven (MCP): <https://raven.stellar.org>
- Docs Stellar: <https://developers.stellar.org> · Stellar Lab: <https://lab.stellar.org> · Testnet Friendbot: `https://friendbot.stellar.org`
