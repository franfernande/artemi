"use client";

import { T, TranslatedAttributes } from "@/components/language-switch";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { readAuctions, readBidsBy } from "@/lib/auction";
import type { AuctionState } from "@/lib/auction-types";
import { formatUsdc } from "@/lib/format";

type SubastaResumen = { auctionId: number; slug: string; titulo: string; artista: string };

type Estado = "ganando" | "superada" | "por-liquidar" | "ganada";

type Oferta = {
  auction: AuctionState;
  obra: SubastaResumen | undefined;
  estado: Estado;
  miOferta: bigint;
};

const ESTADOS: Record<Estado, { label: string; className: string }> = {
  ganando: { label: "Vas ganando", className: "bg-exito/10 text-exito" },
  superada: { label: "Te superaron", className: "bg-malbec/10 text-malbec" },
  "por-liquidar": { label: "Ganaste · falta liquidar", className: "bg-ocre/15 text-tinta" },
  ganada: { label: "Ganaste", className: "bg-exito/10 text-exito" },
};

const ORDEN: Record<Estado, number> = { superada: 0, ganando: 1, "por-liquidar": 2, ganada: 3 };

let catalogo: Promise<SubastaResumen[]> | undefined;

function leerCatalogo(): Promise<SubastaResumen[]> {
  catalogo ??= fetch("/api/subastas")
    .then((response) => (response.ok ? response.json() : { subastas: [] }))
    .then((data: { subastas?: SubastaResumen[] }) => data.subastas ?? [])
    .catch(() => {
      catalogo = undefined;
      return [];
    });
  return catalogo;
}

function clasificar(auction: AuctionState, address: string, oferto: boolean, ahora: number): Estado | null {
  const voyGanando = auction.highestBidder === address;
  if (auction.settled) return voyGanando ? "ganada" : null;
  if (ahora >= auction.endTime) return voyGanando ? "por-liquidar" : null;
  if (voyGanando) return "ganando";
  return oferto ? "superada" : null;
}

function cierre(endTime: number, ahora: number): string {
  const segundos = endTime - ahora;
  if (segundos <= 0) return "Cerrada";
  if (segundos < 3600) return `Cierra en ${Math.max(1, Math.round(segundos / 60))} min`;
  if (segundos < 86_400) return `Cierra en ${Math.round(segundos / 3600)} h`;
  return `Cierra en ${Math.round(segundos / 86_400)} días`;
}

export function MisOfertas({ address, refreshKey }: { address: string; refreshKey: number }) {
  const [ofertas, setOfertas] = useState<Oferta[] | null>(null);
  const [ahora, setAhora] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [auctions, bids, obras] = await Promise.all([readAuctions(), readBidsBy(address), leerCatalogo()]);
      const now = Math.floor(Date.now() / 1000);
      const maxBid = new Map<number, bigint>();
      for (const bid of bids) {
        if (bid.amount > (maxBid.get(bid.auctionId) ?? 0n)) maxBid.set(bid.auctionId, bid.amount);
      }
      const lista = auctions.flatMap((auction): Oferta[] => {
        const estado = clasificar(auction, address, maxBid.has(auction.id), now);
        if (!estado) return [];
        const miOferta = auction.highestBidder === address ? auction.highestBid : (maxBid.get(auction.id) ?? 0n);
        return [{ auction, obra: obras.find((obra) => obra.auctionId === auction.id), estado, miOferta }];
      });
      lista.sort((a, b) => ORDEN[a.estado] - ORDEN[b.estado] || a.auction.endTime - b.auction.endTime);
      setAhora(now);
      setOfertas(lista);
    } catch {
      setError("No pudimos leer tus ofertas. Probá de nuevo.");
    }
  }, [address]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load, refreshKey]);

  const activas = ofertas?.filter((oferta) => oferta.estado === "ganando" || oferta.estado === "superada").length ?? 0;

  return (
    <section aria-labelledby="mis-ofertas-titulo" className="rounded-sm border border-linea px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="mis-ofertas-titulo" className="etiqueta"><T>Mis ofertas</T></h2>
        {ofertas && activas > 0 && (
          <span className="rounded-full bg-cal-2 px-2.5 py-1 text-xs text-tinta-2">
            {activas} <T>{activas === 1 ? "activa" : "activas"}</T>
          </span>
        )}
      </div>

      {error ? (
        <div className="mt-3">
          <p className="text-sm text-malbec"><T>{error}</T></p>
          <button
            type="button"
            onClick={() => void load()}
            className="mt-2 inline-flex min-h-9 items-center rounded-full border border-malbec/30 px-3 text-xs font-medium text-malbec hover:bg-malbec/5"
          >
            <T>Reintentar</T>
          </button>
        </div>
      ) : ofertas === null ? (
        <TranslatedAttributes><div className="mt-3 grid gap-2" aria-label="Cargando tus ofertas">
          <div className="h-12 animate-pulse rounded-sm bg-linea/50 motion-reduce:animate-none" />
          <div className="h-12 animate-pulse rounded-sm bg-linea/40 motion-reduce:animate-none" />
        </div></TranslatedAttributes>
      ) : ofertas.length === 0 ? (
        <p className="mt-2 text-sm leading-relaxed text-tinta-2">
          <T>Todavía no ofertaste. Escaneá el QR de una obra o entrá a la muestra para hacer tu primera oferta.</T>
        </p>
      ) : (
        <ul className="mt-3 grid max-h-72 gap-2 overflow-y-auto overscroll-contain">
          {ofertas.map(({ auction, obra, estado, miOferta }) => {
            const { label, className } = ESTADOS[estado];
            const titulo = obra?.titulo ?? `Subasta #${auction.id}`;
            const contenido = (
              <>
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 truncate font-medium text-tinta">{titulo}</p>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${className}`}><T>{label}</T></span>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 text-xs text-tinta-2">
                  <span>
                    <T>Tu oferta:</T> <span className="tabular-nums text-tinta">{formatUsdc(miOferta)} USDC</span>
                    {estado === "superada" && (
                      <>
                        {" · "}<T>Va en</T> <span className="tabular-nums">{formatUsdc(auction.highestBid)}</span>
                      </>
                    )}
                  </span>
                  {(estado === "ganando" || estado === "superada") && <span><T>{cierre(auction.endTime, ahora)}</T></span>}
                </div>
                {estado === "superada" && (
                  <p className="mt-1 text-xs text-tinta-2"><T>Tu oferta anterior se reembolsa sola. Tocá para volver a ofertar.</T></p>
                )}
              </>
            );
            return (
              <li key={auction.id}>
                {obra ? (
                  <Link href={`/obra/${obra.slug}`} className="block rounded-sm border border-linea bg-papel px-3 py-2 transition-colors hover:bg-cal-2">
                    {contenido}
                  </Link>
                ) : (
                  <div className="rounded-sm border border-linea bg-papel px-3 py-2">{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
