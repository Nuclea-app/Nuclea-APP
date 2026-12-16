import type { Metadata } from "next";

import texto from "@/public/textos/condiciones.json";
import { VistaDeDocumento } from "../_componentes/documento";

export const metadata: Metadata = {
  title: "Condiciones de uso — NÚCLEA",
  description:
    "Condiciones de uso del servicio NÚCLEA. Borrador pendiente de revisión jurídica.",
};

/**
 * /condiciones
 *
 * Esta URL la fija la pantalla de registro de la app
 * (nuclea-app/app/(auth)/register.tsx:18) y hasta hoy devolvía 404: el alta
 * obligaba a marcar una casilla que enlazaba a un documento inexistente.
 *
 * Regla que gobierna todo el texto: describe lo que el producto hace HOY.
 * Lo que está construido a medias se dice que está a medias. Prometer aquí
 * una función que todavía no se ejecuta convierte una carencia técnica en un
 * incumplimiento contractual.
 */
export default function CondicionesPage() {
  return <VistaDeDocumento documento={texto} />;
}
