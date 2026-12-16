import Link from "next/link";

import { CorreoSoporte, Destacado, Lista, MarcaPendiente, Seccion } from "./piezas";

/**
 * Pinta un documento de `public/textos/*.json`.
 *
 * LOS TEXTOS VIVEN EN UN JSON Y NO EN LA PÁGINA porque los leen dos sitios: esta
 * web, que los importa al compilar, y la app, que los pide a
 * `https://www.nuclea.app/textos/<documento>.json` para enseñarlos en una
 * pantalla suya. Dos copias del mismo texto legal acaban diciendo cosas
 * distintas, y entonces no se sabe cuál aceptó la gente.
 *
 * `version` es la que queda escrita al aceptar. Si un cambio es importante se
 * sube aquí Y en el servidor (`nuclea-servidor/lib/legal/consentimientos.ts`);
 * la app vuelve a pedir la aceptación. Una prueba del servidor las compara.
 *
 * Formato de las frases, el mismo en la app (`nuclea-app/lib/textos.ts`):
 *   **negrita**   [texto](enlace)   [[pendiente]]   {correo}
 */
export interface Bloque {
  p?: string;
  lista?: string[];
  destacado?: { titulo?: string; bloques: Bloque[] };
}

export interface Documento {
  titulo: string;
  version: string;
  actualizado: string;
  provisional: boolean;
  secciones: { id: string; titulo: string; bloques: Bloque[] }[];
}

const MARCAS = /(\*\*.+?\*\*|\[\[.+?\]\]|\[[^\]]+\]\([^)]+\)|\{correo\})/g;

const ENLACE =
  "font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";

export function Frase({ texto }: { texto: string }) {
  return texto.split(MARCAS).map((trozo, i) => {
    if (trozo === "{correo}") return <CorreoSoporte key={i} />;
    if (trozo.startsWith("**")) {
      return (
        <strong key={i}>
          <Frase texto={trozo.slice(2, -2)} />
        </strong>
      );
    }
    if (trozo.startsWith("[[")) return <MarcaPendiente key={i}>{trozo.slice(2, -2)}</MarcaPendiente>;
    const enlace = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(trozo);
    if (enlace) {
      return (
        <Link key={i} href={enlace[2]} className={ENLACE}>
          {enlace[1]}
        </Link>
      );
    }
    return trozo;
  });
}

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return bloques.map((b, i) => {
    if (b.destacado) {
      return (
        <Destacado key={i} titulo={b.destacado.titulo}>
          <Bloques bloques={b.destacado.bloques} />
        </Destacado>
      );
    }
    if (b.lista) {
      return (
        <Lista key={i}>
          {b.lista.map((punto) => (
            <li key={punto}>
              <Frase texto={punto} />
            </li>
          ))}
        </Lista>
      );
    }
    return (
      <p key={i}>
        <Frase texto={b.p ?? ""} />
      </p>
    );
  });
}

export function VistaDeDocumento({ documento }: { documento: Documento }) {
  return (
    <article className="space-y-12">
      <header>
        <h1 className="mb-3 font-serif text-4xl leading-tight text-foreground">
          {documento.titulo}
        </h1>
        <p className="font-sans text-[13px] text-foreground/50">
          Última actualización: {documento.actualizado}
        </p>
      </header>
      {documento.secciones.map((s) => (
        <Seccion key={s.id} id={s.id} titulo={s.titulo}>
          <Bloques bloques={s.bloques} />
        </Seccion>
      ))}
    </article>
  );
}
