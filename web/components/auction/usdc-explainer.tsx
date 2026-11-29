"use client";

import { T } from "@/components/language-switch";
import { formatUsdc } from "@/lib/format";
import { ONBOARDING_TARGET_STROOPS } from "@/lib/onboarding";

// Short, plain-language answer to "what is USDC and where do I get it", shown wherever the bidder sees amounts or balance.
export function UsdcExplainer({ className = "" }: { className?: string }) {
  const testAmount = formatUsdc(ONBOARDING_TARGET_STROOPS);
  return (
    <details className={`group rounded-sm border border-linea bg-papel/70 text-sm leading-relaxed text-tinta-2 ${className}`}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3 font-medium text-tinta marker:hidden [&::-webkit-details-marker]:hidden">
        <span><T>¿Qué es USDC?</T></span>
        <span aria-hidden className="font-serif text-lg text-malbec transition-transform group-open:rotate-45">+</span>
      </summary>
      <ul className="space-y-2 border-t border-linea px-3 pb-3 pt-3">
        <li><T>USDC es un dólar digital: 1 USDC equivale a 1 dólar.</T></li>
        <li><T>Tu oferta queda guardada en el contrato de la subasta, no en una cuenta de Artemi. Si alguien te supera, vuelve sola a tu cuenta.</T></li>
        <li>
          <span className="font-medium text-tinta"><T>¿Cómo consigo USDC?</T></span>{" "}
          <T>Se compra en un proveedor de activos virtuales registrado ante la CNV (PSAV). Artemi no vende USDC ni cambia pesos por USDC.</T>
        </li>
        <li><T>{`En esta demo usamos la red de prueba: tu cuenta nueva recibe ${testAmount} USDC de prueba para ofertar. No son plata real.`}</T></li>
      </ul>
    </details>
  );
}
