# Modelo de negocio — Artemi

**Artemi: el que gana, ya pagó.** Remates de arte en vivo con USDC en Stellar.

Resumen: Artemi cobra **10 % solo cuando la obra se vende**, contra el **27–28 %** que una casa de remates grande le suma al comprador y el **50 %** que se queda una galería por costumbre.

## Cómo gana Artemi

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

## Por qué el 10 % no toca la plata de los postores

La comisión se cobra como servicio de software, por fuera del contrato. El contrato de subasta reparte la oferta ganadora solo entre artista y espacio, y Artemi nunca custodia fondos ni cambia pesos por USDC (ver [`MARCO-LEGAL.md`](MARCO-LEGAL.md), Ley 27.739).

**Para quién:** artistas, talleres y espacios culturales que venden obras durante una muestra.

## El mercado, con fuentes

| Dato | Fuente |
|---|---|
| El mercado mundial del arte vendió un estimado de **US$ 59.600 millones en 2025** (+4 %); los **remates públicos** sumaron **US$ 20.700 millones** (+9 %). | Art Basel & UBS, [The Art Basel and UBS Global Art Market Report 2026](https://www.artbasel.com/news/the-art-basel-and-ubs-global-art-market-report-2026) |
| **arteBA 2025** (Buenos Aires, 29 al 31 de agosto) reunió **67 galerías de 16 países** y más de **400 artistas**. | [Buenos Aires Herald, 2025](https://buenosairesherald.com/culture-ideas/arts-culture-ideas/buenos-aires-premiere-art-fest-arteba-announces-2025-fair); coincide [Perfil](https://noticias.perfil.com/noticias/cultura/arteba-mas-joven-e-internacional-que-nunca.phtml) |
| **Argentina** es la **segunda de Latinoamérica** en volumen cripto, con **US$ 93.900 millones** entre julio de 2022 y junio de 2025; con el peso argentino, las **stablecoins son más de la mitad** de las compras en exchanges (julio de 2024 a junio de 2025). | Chainalysis, [2025 Geography of Cryptocurrency Report: Latin America](https://www.chainalysis.com/blog/latin-america-crypto-adoption-2025/) (2/10/2025) |

## Hoja de ruta

**Hoja de ruta (próximos pasos, sin fechas ni clientes comprometidos):**

1. **De Testnet a la red principal de Stellar** con USDC de Circle: el contrato recibe el token como parámetro, así que no hay que reescribir la subasta. Antes: auditoría y build verificable SEP-55.
2. **Primeros espacios piloto** con muestras reales. Hoy todo corre en Testnet, sin dinero real.
3. **Validar el 10 % con los primeros espacios**: se cobra solo cuando la obra se vende, como servicio de software y fuera del contrato (el contrato reparte solo entre artista y espacio; Artemi no custodia fondos).
4. **Plan para organizadores recurrentes:** fundaciones, ferias y bodegas que hacen remates repetidamente.
5. **Regalía de reventa:** si la obra se revende, la artista vuelve a cobrar. Es una propuesta a futuro; hoy no está en el contrato.
6. **De pesos a USDC con un proveedor registrado (PSAV):** sumar la compra de USDC con un proveedor de servicios de activos virtuales registrado. Artemi no cambia pesos por cripto.

---

Más contexto: [`README.md`](README.md) · [`PITCH.md`](PITCH.md) · [`STELLAR.md`](STELLAR.md) · [`MARCO-LEGAL.md`](MARCO-LEGAL.md)
