import type { Metadata } from "next";

import { PantallaDeDescarga } from "@/components/nuclea/PantallaDeDescarga";

export const metadata: Metadata = {
  title: "Tu cápsula NUCLEA",
  robots: { index: false, follow: false },
};

/**
 * A DONDE LLEVA EL QR DE LA CÁPSULA FÍSICA: `https://www.nuclea.app/q/<id>`.
 *
 * Quien lo escanea con la cámara del móvil, sin la app, llega aquí: descargar
 * la app, y después volver a escanear el QR desde ella y escribir la clave
 * secreta (guía de Fase 3, §6). Con la app ya instalada, «Abrir la app» lleva
 * directo a la clave: nuclea://q/<id>.
 *
 * Esta página NO consulta nada ni dice si el QR es válido: eso lo comprueba el
 * servidor desde la app, con la cuenta de quien lo abre. Aquí el id solo se
 * pasa de un sitio a otro.
 */
export default async function QrDeCapsulaFisicaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const limpio = id.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);

  return (
    <PantallaDeDescarga
      abrirEnLaApp={`nuclea://q/${limpio}`}
      explicacion="Cuando tengas la app, crea tu cuenta, entra en «He recibido una cápsula», vuelve a escanear este QR y escribe la clave secreta que viene en la tarjeta."
    />
  );
}
