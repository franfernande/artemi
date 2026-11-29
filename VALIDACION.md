# Validación — Artemi

**Artemi: el que gana, ya pagó.** Lo que aprendimos hablando con una artista y probando la app con personas de afuera del equipo. Solo datos reales; el detalle completo, con la guía de entrevista y el protocolo de prueba, está en [`docs/interno/validacion.md`](docs/interno/validacion.md).

## Qué hicimos

| Tipo | Con quién | Resultado |
|---|---|---|
| Entrevista | Marita Rhul, peluquera y pintora; expuso en la Casa de la Cultura de Salta y vende en su taller | Confirmó el problema con casos propios y reveló un segundo problema |
| Prueba de la app | 2 personas externas, sin participación en el desarrollo | 2 de 2 entraron con su huella y ofertaron sin ayuda del equipo |

## Lo que confirmamos

1. **Las ventas se caen después del "me interesa".** En las muestras, varias personas le dicen a la artista que quieren una obra, pero la venta no se concreta, y le resulta incómodo tener que perseguir a los interesados. Es el problema central que resuelve Artemi: el que gana, ya pagó.
2. **Un segundo problema que no teníamos en cuenta: varios interesados por la misma obra.** Le pasó de arreglar una venta con un comprador y que después apareciera otro ofreciendo más, sin saber si respetar lo hablado o venderle al que pagaba más. La subasta lo ordena sola: gana el mejor postor, con la plata ya depositada, sin que la artista negocie ni elija. Este hallazgo cambió el pitch.
3. **Ofertar desde el celular es fácil.** Las 2 personas externas completaron el ingreso con huella (passkey) y la oferta sin ayuda. Describieron el ingreso como "súper fácil y rápido" y la oferta como "muy intuitiva".

## Qué cambiamos por lo que aprendimos

| Hallazgo | Cambio |
|---|---|
| Las ventas se caen tras el "me interesa" | Es el problema que abre el pitch y el video |
| Dilema de dos interesados por la misma obra | Agregado al pitch, al video y a las slides como segundo problema |
| La huella fue lo más fácil del recorrido | La entrada con huella queda como camino principal de la demo |

## Lo que todavía falta validar

- **Reacción de la artista al concepto completo** (oferta depositada, USDC, comisión del 10 %): no quedó registrada.
- **Si se entiende qué pasa con la plata** al ofertar, al ser superado y al cierre: en las pruebas no se registraron esas respuestas.
- **Tiempos exactos por paso:** las pruebas no se cronometraron.
- **Más entrevistas**, con espacios culturales, talleres y martilleros, y no solo con artistas.

---

Más contexto: [`README.md`](README.md) · [`PITCH.md`](PITCH.md) · [`MODELO-DE-NEGOCIO.md`](MODELO-DE-NEGOCIO.md) · [`STELLAR.md`](STELLAR.md) · [`MARCO-LEGAL.md`](MARCO-LEGAL.md)
