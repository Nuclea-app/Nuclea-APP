import { MarcoDeTextos } from "./_componentes/marco";
import { AvisoBorrador } from "./_componentes/piezas";

/**
 * Envoltorio de los dos documentos legales.
 *
 * El aviso de borrador se renderiza AQUÍ y no dentro de cada página para que
 * no se pueda publicar uno de los dos textos sin él: cualquier página nueva
 * que caiga en este grupo de rutas lo hereda.
 */
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <MarcoDeTextos>
      <AvisoBorrador />
      {children}
    </MarcoDeTextos>
  );
}
