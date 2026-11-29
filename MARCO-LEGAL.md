# Marco legal de Artemi

Artemi es una herramienta de software para que un espacio de arte (galería, museo, centro cultural) subaste sus obras en vivo con USDC sobre Stellar. Este documento explica en qué nos basamos, en términos legales, para diseñar el proyecto y qué leyes argentinas tuvimos en cuenta.

## En qué nos basamos

**Artemi es software; el espacio es quien vende.** El espacio carga la obra, define el precio mínimo y el reparto con el artista, crea la subasta y responde ante el comprador: factura, entrega y coordina con el ganador. Artemi no compra, no vende y no intermedia la operación.

**Artemi no custodia fondos.** Cada postor firma sus ofertas con su propia clave. Los USDC van directo a un contrato inteligente en Stellar, de código público, que:

- retiene solo la oferta más alta;
- devuelve automáticamente la oferta superada;
- al cierre, paga el porcentaje fijado al artista y el resto al espacio.

Nadie del equipo de Artemi puede mover esos fondos ni cambiar el reparto una vez creada la subasta.

**Artemi no cambia pesos por cripto.** Comprar o vender USDC queda en manos de proveedores de servicios de activos virtuales registrados. Artemi solo usa USDC como medio de pago dentro de la subasta.

**Todo queda registrado.** Cada oferta, reembolso y liquidación queda en la red de Stellar y se puede auditar, lo que da más trazabilidad que una subasta en efectivo.

**Etapa actual.** El MVP funciona en Stellar Testnet con USDC de prueba, sin dinero real.

## Leyes que tuvimos en cuenta

### Ley 20.266: martilleros y corredores

El remate público es una actividad reservada a martilleros matriculados. Por eso Artemi no se presenta como rematador. Cada subasta es una venta por mejor oferta que organiza el propio espacio. Si el espacio quiere hacer un remate público formal, lo conduce un martillero matriculado que usa Artemi como herramienta.

### Ley 27.739 y el registro de PSAV de la CNV

Deben registrarse ante la CNV quienes custodian, intercambian o transfieren activos virtuales por cuenta de terceros. Artemi se diseñó para no cumplir esas funciones:

- no guarda claves de usuarios: la cuenta vive en el dispositivo del postor (passkey o clave local), o en su propia wallet;
- no recibe fondos: van al contrato;
- no cobra comisión dentro del contrato;
- no ofrece cambio de pesos a USDC.

### Ley 25.246: prevención del lavado de activos (UIF)

Quienes se dedican a la compraventa de obras de arte y los martilleros están obligados a identificar a sus clientes y a reportar operaciones sospechosas. Esa obligación corresponde al espacio que vende. Artemi lo acompaña de dos formas:

- antes de ofertar, cada postor puede dejar nombre, apellido y teléfono, firmados con su wallet para probar que la cuenta es suya;
- el espacio tiene un registro de cada operación (ofertas, ganador, montos y fechas) respaldado por la red.

### Ley 24.240: defensa del consumidor

El comprador tiene que saber qué compra y a quién. Cada ficha muestra la obra, su técnica, medidas y año, el precio mínimo, el incremento, el cierre y el reparto con el artista. Las reglas de la subasta son las mismas para todos y las ejecuta el contrato, sin intervención manual.

### Ley 25.326: protección de datos personales

Solo pedimos los datos mínimos para que el espacio contacte al ganador: nombre, apellido y teléfono. Se usan únicamente para coordinar la entrega, no se publican y solo los ve el espacio desde su panel con contraseña. La dirección de la wallet es pública por naturaleza de la red; los datos de contacto no se escriben en ella.

### Ley 11.723: propiedad intelectual

Las imágenes de la muestra de demostración son reproducciones de obras en dominio público, con su crédito y fuente. Para obras de artistas vivos, el espacio debe contar con la consignación de la obra y la autorización para reproducir su imagen.

### Código Civil y Comercial y normativa tributaria (ARCA)

USDC no es moneda de curso legal: el pago se trata como la entrega de un bien acordada entre las partes, y el precio en USDC figura en las condiciones de cada subasta. La facturación en pesos y los impuestos de la venta corresponden al espacio y al artista, que son quienes venden y cobran.

---

*Este documento describe los criterios con los que se diseñó el proyecto. No reemplaza el asesoramiento de un abogado.*
