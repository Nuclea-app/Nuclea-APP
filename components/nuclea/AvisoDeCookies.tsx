"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

import { avisoDeCookiesCerrado, cerrarAvisoDeCookies, suscribir } from "@/lib/avisoDeCookies";

/**
 * El aviso de cookies.
 *
 * INFORMA Y NO PREGUNTA, a propósito. La web solo guarda lo técnico (la sesión,
 * la caché de la PWA y qué avisos se han cerrado), que no necesita
 * consentimiento: un botón de «Rechazar» que no rechaza nada sería mentira.
 *
 * SI ALGÚN DÍA SE AÑADE ANALÍTICA o cualquier cosa de terceros, esto deja de
 * valer: hay que preguntar ANTES de cargarla, con «Rechazar» tan a mano como
 * «Aceptar», y cambiar el apartado de cookies de public/textos/privacidad.json.
 */
export function AvisoDeCookies() {
  // En el servidor se da por cerrado: así no parpadea para quien ya lo cerró.
  const cerrado = useSyncExternalStore(suscribir, avisoDeCookiesCerrado, () => true);
  if (cerrado) return null;

  return (
    <aside
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-100 mx-auto flex max-w-[560px] items-center gap-4 rounded-2xl border border-border bg-background p-4 shadow-lg"
    >
      <p className="flex-1 font-sans text-[13px] leading-relaxed text-foreground/70">
        Solo usamos las cookies necesarias para que la web funcione. Nada de publicidad ni de
        seguimiento.{" "}
        <Link
          href="/privacidad#cookies"
          className="font-semibold text-foreground underline decoration-border underline-offset-4"
        >
          Más información
        </Link>
      </p>
      <button
        type="button"
        onClick={cerrarAvisoDeCookies}
        className="shrink-0 rounded-full bg-foreground px-5 py-2.5 font-sans text-[13px] font-semibold text-background"
      >
        Entendido
      </button>
    </aside>
  );
}
