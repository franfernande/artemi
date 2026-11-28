import { getObras, getSubastas } from "@/lib/data";

export type SubastaResumen = { auctionId: number; slug: string; titulo: string; artista: string; imagen: string };

// Public catalog for the account panel ("Mis ofertas"): which obra each on-chain auction belongs to.
export async function GET() {
  try {
    const [obras, subastas] = await Promise.all([getObras(), getSubastas()]);
    const resumen: SubastaResumen[] = obras.flatMap((obra) => {
      const auctionId = subastas[obra.slug];
      return auctionId === undefined
        ? []
        : [{ auctionId, slug: obra.slug, titulo: obra.titulo, artista: obra.artista, imagen: obra.imagen }];
    });
    return Response.json({ subastas: resumen }, { headers: { "cache-control": "public, max-age=60, stale-while-revalidate=300" } });
  } catch (cause) {
    console.error("[api/subastas]", cause);
    return Response.json({ error: "No pudimos leer el catálogo." }, { status: 503 });
  }
}
