import Image from "next/image";
import Link from "next/link";

import { SparkIcon } from "@/components/nuclea/SparkIcon";
import { urlDeAppStore, urlDeGooglePlay } from "@/lib/tiendas";

/**
 * LA PANTALLA WEB DE ACCESO (guía de Fase 3, §6).
 *
 * La misma para quien llega desde el enlace del correo y para quien escanea el
 * QR de la cápsula física con la cámara del móvil: la frase de marca, la
 * cápsula, descargar en iPhone, descargar en Android y, pequeño, «Ya tengo
 * NUCLEA · Abrir la app». Nunca pide pagos ni datos bancarios.
 *
 * Mientras una tienda no tenga ficha, su botón dice «Muy pronto» y no lleva a
 * ninguna parte (lib/tiendas.ts).
 */
export function PantallaDeDescarga({
  abrirEnLaApp,
  explicacion,
}: {
  /** El enlace nuclea://… que abre la app en el paso que toca. */
  abrirEnLaApp: string;
  /** Qué hacer después de instalarla, para quien llega por este camino. */
  explicacion: string;
}) {
  const appStore = urlDeAppStore();
  const googlePlay = urlDeGooglePlay();

  return (
    <main className="flex min-h-screen w-full justify-center bg-background px-6">
      <div className="flex w-full max-w-[430px] flex-col items-center py-12 text-center">
        <SparkIcon className="mb-6 text-sm opacity-60" />
        <h1 className="mb-8 max-w-[300px] font-serif text-[34px] leading-tight text-foreground">
          Somos las historias que recordamos.
        </h1>

        <div className="relative mb-10 flex h-36 w-full items-center justify-center">
          <div className="absolute h-36 w-60 rounded-full border border-border/60" />
          <Image
            src="/capsula-nuclea.png"
            alt="La cápsula NUCLEA"
            width={200}
            height={67}
            className="relative h-[67px] w-[200px] object-contain"
            priority
          />
        </div>

        <p className="mb-8 max-w-[320px] text-[15px] leading-6 text-foreground/70">
          Alguien te ha enviado una cápsula. Se abre en la app de NUCLEA: descárgala gratis.
        </p>

        <div className="flex w-full flex-col gap-3">
          <BotonDeTienda url={appStore} texto="Descargar en iPhone" />
          <BotonDeTienda url={googlePlay} texto="Descargar en Android" />
        </div>

        <a
          href={abrirEnLaApp}
          className="mt-6 text-[13px] tracking-wide text-foreground/70 underline underline-offset-4"
        >
          Ya tengo NUCLEA · Abrir la app
        </a>

        <p className="mt-8 max-w-[320px] text-[13px] leading-6 text-foreground/55">{explicacion}</p>
        <p className="mt-3 max-w-[320px] text-[12px] leading-5 text-foreground/45">
          Recibir una cápsula es gratis. Nunca te pediremos datos bancarios para abrirla.
        </p>

        <Link href="/" className="mt-10 flex items-center gap-2 text-[10px] tracking-[0.3em] opacity-30">
          <SparkIcon />
          <span>NUCLEA</span>
        </Link>
      </div>
    </main>
  );
}

function BotonDeTienda({ url, texto }: { url: string | null; texto: string }) {
  const clases =
    "flex w-full items-center justify-center rounded-sm px-6 py-4 text-sm font-semibold uppercase tracking-wider";
  if (!url) {
    return (
      <span aria-disabled="true" className={`${clases} border border-border text-foreground/40`}>
        {texto} · Muy pronto
      </span>
    );
  }
  return (
    <a
      href={url}
      className={`${clases} bg-foreground text-white transition-all hover:opacity-90 active:scale-[0.98]`}
    >
      {texto}
    </a>
  );
}
