import type { Metadata } from "next";

import texto from "@/public/textos/privacidad.json";
import { VistaDeDocumento } from "../_componentes/documento";

export const metadata: Metadata = {
  title: "Política de privacidad — NÚCLEA",
  description:
    "Qué datos trata NÚCLEA, para qué, cuánto tiempo y qué no te prometemos sobre el cifrado. Borrador pendiente de revisión jurídica.",
};

/**
 * /privacidad
 *
 * URL fijada por nuclea-app/app/(auth)/register.tsx:19, que hasta hoy
 * devolvía 404.
 *
 * El apartado 4 es el motivo de que este documento no se pueda copiar de una
 * plantilla. NÚCLEA conserva las claves a propósito, porque sin ellas no
 * podría entregar la cápsula el día que su dueña ya no esté, que es justo lo
 * que la gente compra. Decir aquí lo contrario —o dejarlo ambiguo— es la
 * conducta exacta que la FTC sancionó a Zoom en 2020 sin que hubiera ninguna
 * brecha: lo sancionable fue la frase, no un fallo técnico.
 *
 * La redacción del apartado 4 sale literal de
 * info/NUCLEA_Cifrado_y_Privacidad.md §4 y §3.1, y no se toca sin volver a
 * ese documento. El 16/12 se corrigió la parte del texto sin cifrar: los
 * mensajes futuros y la carta ya llevan sobre; las notas y los títulos, no.
 */
export default function PrivacidadPage() {
  return <VistaDeDocumento documento={texto} />;
}
