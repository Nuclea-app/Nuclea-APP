import type { Metadata } from "next";

import texto from "@/public/textos/ayuda.json";
import { VistaDeDocumento } from "../(legal)/_componentes/documento";
import { MarcoDeTextos } from "../(legal)/_componentes/marco";

export const metadata: Metadata = {
  title: "Preguntas frecuentes — NÚCLEA",
  description: "Cómo funcionan las cápsulas, la entrega, los avisos y tu cuenta.",
};

/** /ayuda — Las mismas preguntas que enseña la app en Perfil → Ayuda. */
export default function AyudaPage() {
  return (
    <MarcoDeTextos>
      <VistaDeDocumento documento={texto} />
    </MarcoDeTextos>
  );
}
