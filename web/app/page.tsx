import { AcequiaDivisor } from "@/components/brand/acequia";
import { T, TranslatedAttributes } from "@/components/language-switch";
import Image from "next/image";
import Link from "next/link";
import { ArtistaRetrato } from "@/components/artistas/artista-marca";
import { getArtistas } from "@/lib/data";
import mantones from "@/public/muestra/fader/mantones.webp";

const leyes = [
  { nombre: "Ley 20.266 · Martilleros", texto: "El remate formal lo conduce un martillero matriculado. Artemi es la herramienta que usa.", href: "https://www.argentina.gob.ar/normativa/nacional/ley-20266-56724/texto" },
  { nombre: "Ley 27.739 · Activos virtuales", texto: "Artemi no custodia claves ni fondos ni cambia pesos por USDC. Eso lo hacen proveedores registrados ante la CNV (PSAV).", href: "https://www.argentina.gob.ar/normativa/nacional/norma-397355/texto" },
  { nombre: "Ley 25.246 · Prevención del lavado", texto: "El espacio que vende tiene el registro de cada operación: ofertas, ganador, montos y fechas.", href: "https://www.argentina.gob.ar/normativa/nacional/62977/texto" },
  { nombre: "Ley 25.326 · Datos personales", texto: "Del postor se piden solo los datos mínimos para coordinar la entrega, y no se publican.", href: "https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion" },
];

export default async function InicioPage() {
  const artistas = await getArtistas();
  return (
    <>
      <section className="sala-portada portada-vinedo" aria-labelledby="inicio-titulo">
        <div aria-hidden="true" className="vinedo-paisaje" />
        <div className="contenedor grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="sala-folio"><T>Remates de arte en vivo</T></p>
            <h1 id="inicio-titulo" className="sala-titulo"><T>El que gana, ya pagó.</T></h1>
            <p className="sala-descripcion"><T>Cada obra de la muestra tiene un QR y su propia subasta. Lo escaneás y ofertás desde el celular, sin instalar nada: entrás con tu huella y la cuenta se crea sola.</T></p>
            <div className="sala-enlaces"><Link href="/muestra" className="sala-boton"><T>Recorré la muestra</T></Link><a href="#como-funciona" className="sala-texto"><T>Cómo funciona</T></a></div>
          </div>
          <figure><TranslatedAttributes><Image src={mantones} preload alt="Figuras reunidas entre mantones bordados con flores y flecos." sizes="(min-width: 1024px) 48vw, 94vw" className="h-auto w-full" /></TranslatedAttributes><figcaption className="pie-lamina"><span><cite>Los mantones de Manila</cite>, Fernando Fader, 1914.</span><a className="underline" href="https://www.bellasartes.gob.ar/coleccion/obra/1757/">Museo Nacional de Bellas Artes</a></figcaption></figure>
        </div>
      </section>
      <section id="muestra" className="contenedor scroll-mt-28 py-14">
        <h2 className="landing-heading"><T>Artistas para descubrir</T></h2>
            <AcequiaDivisor />
        <div className="mt-7 grid gap-7 md:grid-cols-3">{artistas.map(artista => <article data-entrada key={artista.slug} className="border-t border-malbec pt-4"><ArtistaRetrato artista={artista} className="mb-4" /><p className="etiqueta"><T>{artista.obras.length ? "En la muestra" : artista.proximas?.length ? "Próximamente" : "Archivo de artistas"}</T></p><h3 className="mt-3 font-serif text-4xl">{artista.nombre}</h3><p className="my-3 max-w-prose leading-relaxed text-tinta-2"><T>{artista.bio}</T></p><Link href={`/artistas/${artista.slug}`} className="sala-texto"><T>Ver perfil</T><span className="sr-only"> · {artista.nombre}</span></Link></article>)}</div>
      </section>
      <section id="como-funciona" className="scroll-mt-28 border-y border-linea bg-papel">
        <div className="contenedor landing-band">
          <div><h2 className="landing-heading"><T>Cómo funciona Artemi</T></h2><p className="mt-4 max-w-sm text-tinta-2"><T>Para artistas, talleres y espacios culturales de Argentina que venden obra en vivo durante una muestra.</T></p></div>
          <ol className="landing-steps">
            <li><h3><T>Escaneá el QR</T></h3><p><T>Al lado de cada obra hay un QR. Lo escaneás, abrís la ficha en el celular y entrás con tu huella: la cuenta se crea sola, sin instalar nada.</T></p></li>
            <li><h3><T>Ofertar es depositar</T></h3><p><T>Tu oferta queda depositada en USDC en el contrato de la subasta. No es una promesa: es plata que ya está.</T></p></li>
            <li><h3><T>Si te superan, vuelve al instante</T></h3><p><T>El contrato te devuelve el depósito en la misma transacción de la oferta que te superó, sin pedirlo y sin esperar al cierre.</T></p></li>
            <li><h3><T>Al cerrar, reparte solo</T></h3><p><T>El contrato paga a la artista y al espacio con el reparto fijado antes de empezar. Para la artista, la oferta ganadora ya está paga.</T></p></li>
          </ol>
        </div>
      </section>
      <section className="bg-exito text-papel"><div className="contenedor landing-band"><h2 className="landing-heading"><T>Por qué usamos Stellar</T></h2><div className="space-y-4"><p className="font-serif text-3xl leading-tight"><T>Sin un contrato, alguien tiene que guardar la plata de los postores.</T></p><p><T>Con Stellar la guarda el contrato: queda bloqueada en reglas públicas, se devuelve sola cuando alguien supera la oferta y se reparte sola al cierre. Nadie del equipo puede moverla, y desde cada ficha podés abrir el comprobante público y revisarlo.</T></p><p><T>Las confirmaciones tardan segundos y las comisiones de red son mínimas: liquidar la subasta 5 costó 0,001152 XLM.</T></p><p><T>Artemi funciona en la red de prueba de Stellar. Los saldos son de prueba y sirven para ensayar el recorrido completo.</T></p></div></div></section>
      <section className="contenedor grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="landing-heading"><T>Modelo de negocio</T></h2>
          <p className="mt-4"><T>Artemi cobra solo cuando la obra se vende: un 10 % al espacio u organizador, como servicio de software y fuera del contrato. El contrato reparte solo entre artista y espacio, y Artemi no custodia fondos.</T></p>
          <p className="mt-3"><T>Como referencia, una casa de remates grande le cobra al comprador entre 27 y 28 % (Sotheby’s, 2025–2026), y una galería se queda por costumbre con el 50 % de la obra.</T></p>
          <div className="mt-5 border-l-2 border-malbec pl-4">
            <p className="etiqueta"><T>Caso real en la red de prueba · subasta 5</T></p>
            <p className="mt-2 font-serif text-2xl leading-snug"><T>Venta de 55 USDC: 44 para la artista y 11 para el espacio. Con la propuesta, Artemi cobraría 5,50 USDC.</T></p>
          </div>
          <p className="mt-5"><T>Además, un plan para quienes organizan remates seguido, como fundaciones, ferias y bodegas, y a futuro una regalía de reventa: si la obra se revende, la artista vuelve a cobrar.</T></p>
          <p className="mt-3 text-sm text-tinta-2"><T>El 10 % es la propuesta comercial. En esta demo, en la red de prueba, Artemi no cobra nada.</T></p>
        </div>
        <div>
          <h2 className="landing-heading"><T>Marco legal</T></h2>
          <p className="mt-4"><T>Artemi es software: el espacio es quien vende, fija las reglas de cada subasta y responde ante el comprador.</T></p>
          <ul className="mt-5 space-y-4">{leyes.map(ley => <li key={ley.nombre} className="border-t border-linea pt-3"><a className="sala-texto" href={ley.href}><T>{ley.nombre}</T></a><p className="mt-1 text-tinta-2"><T>{ley.texto}</T></p></li>)}</ul>
        </div>
      </section>
    </>
  );
}
