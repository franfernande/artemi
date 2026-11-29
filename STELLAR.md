# Stellar — Artemi

**Artemi: el que gana, ya pagó.** Por qué la subasta vive en un contrato de Stellar y cómo verificarlo uno mismo.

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

## Caso real verificable

**Subasta 5 en Stellar Testnet (28/11/2026)**, con USDC de prueba. Precio base 50, incremento 5, reparto 80/20. Es el caso que cuenta el pitch: Lucía oferta 50, Martín oferta 55 y a Lucía le vuelven sus 50 en esa misma transacción; al cierre, el contrato reparte 44 a la artista y 11 al espacio.

| Acción | Transacción en stellar.expert (Testnet) |
|---|---|
| Creación de la subasta | [`15f41d06…2c3c3c`](https://stellar.expert/explorer/testnet/tx/15f41d060773bd182f64961396b2b0d53f42cf7e7d391c0c585da351de2c3c3c) |
| Oferta de 50 USDC (Lucía, `GBQB…RDNL`) | [`ad25c955…2592c3`](https://stellar.expert/explorer/testnet/tx/ad25c955e2758b932eb742cab149f33977367e2fba9caf0fee274e65652592c3) |
| Oferta de 55 USDC (Martín, `GADR…23JB`) con devolución de los 50 en la misma transacción | [`de35d347…bf7ded`](https://stellar.expert/explorer/testnet/tx/de35d34722ac8f63cd1faa478c98986c7672f1f16f3146cbdcdaabe330bf7ded) |
| Liquidación: 44 USDC a la artista, 11 al espacio | [`040ae167…d22685`](https://stellar.expert/explorer/testnet/tx/040ae1679a2f9b6a0f5a0995cec681a33167a89a103ca63ac9ad6f8a22d22685) |

- **Contrato de subastas:** [`CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ`](https://stellar.expert/explorer/testnet/contract/CDX6G3F5DS2NUFFXZJ5XQSFHPTG6EKXY5GONXKLFLPNW6U7SVEPZ2RLJ)
- **21 tests del contrato en verde** (`cargo test --lib`, ver [Cómo correrlo](README.md#cómo-correrlo)).
- **USDC de prueba:** asset clásico `USDC`, issuer `GDNQJIVKZNQTS4ZGH2W6VJPK4SQP4JIJR4YMWK7UHNOGQNYWN3F2BF3D`, SAC [`CA7IN3NREHPGR2UPBIJX52T4KCXVZVMOCUWC2OBK3T6JXJDSR77WAQGV`](https://stellar.expert/explorer/testnet/contract/CA7IN3NREHPGR2UPBIJX52T4KCXVZVMOCUWC2OBK3T6JXJDSR77WAQGV).

**Smoke test anterior (subasta 3, otros montos):** verificó oferta rechazada por baja, reembolso exacto al postor superado, anti-sniping, liquidación con reparto y rechazo de una segunda liquidación.

- [create_auction](https://stellar.expert/explorer/testnet/tx/1149ae4cfa9b6af3cbdb8753a2b49c936443f4f58691bb7253bbdc74fcce3fa6)
- [oferta de postor1 por 10 USDC](https://stellar.expert/explorer/testnet/tx/d590324ba04324225b8c3141fc9b5fedf7900d30f3b3651e563d5ebe8c5ddf9c)
- [oferta de postor2 por 12 USDC y reembolso a postor1](https://stellar.expert/explorer/testnet/tx/490b3cf06e07543f3524a0f9195843fac1567c545db56a062c27761e68eaef1e)
- [settle con reparto artista/espacio](https://stellar.expert/explorer/testnet/tx/f2b18805b61449fe56fa073be19ef92315a9b3facbf21369fd65a10ce4f07ac2)

## Cómo funciona por dentro

El contrato guarda cada subasta como un `auction_id` dentro de un solo contrato de muestra. Al ofertar, los USDC quedan depositados en escrow en el contrato; si había una oferta anterior, el reembolso se intenta en la misma transacción. Si ese reembolso no puede completarse, no bloquea la puja: queda como reembolso pendiente y la persona lo retira con `claim_refund`.

Cuando llega el cierre, cualquiera puede ejecutar `settle`: el contrato reparte la oferta ganadora entre artista y espacio según el porcentaje fijado al crear la subasta, y el redondeo va a la artista. Si nadie ofertó, la liquidación cierra la subasta sin transferencias. Una oferta en los últimos 300 segundos extiende el cierre a `now + 300` (anti-sniping). Las ofertas, reembolsos y liquidaciones emiten eventos `bid`, `refund` y `settled` para que la web y cualquier auditor puedan leerlos. La interfaz completa está en [`docs/interno/plan.md`](docs/interno/plan.md).

---

Más contexto: [`README.md`](README.md) · [`MODELO-DE-NEGOCIO.md`](MODELO-DE-NEGOCIO.md) · [`MARCO-LEGAL.md`](MARCO-LEGAL.md) · código del contrato en [`contracts/`](contracts/)
