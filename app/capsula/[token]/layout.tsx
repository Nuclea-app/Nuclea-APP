import { EntregaProvider } from "@/components/entrega/EntregaProvider";
import { PantallaDeDescarga } from "@/components/nuclea/PantallaDeDescarga";
import { recepcionEnLaApp } from "@/lib/tiendas";

/**
 * La puerta va AQUÍ, una sola vez para las seis páginas de la cápsula: ninguna
 * subpágina se puede abrir escribiendo su dirección sin haber pasado antes por
 * el nombre y el código del correo.
 */
export default async function CapsuleTokenLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  // FASE 3: la cápsula se abre en la app, con cuenta, y esta página pasa a ser
  // la pantalla de descarga (guía §6). Solo cuando la app se puede descargar
  // en los dos sistemas: hasta entonces se sigue abriendo aquí.
  if (recepcionEnLaApp()) {
    return (
      <PantallaDeDescarga
        abrirEnLaApp="nuclea://recibir/digital"
        explicacion="Cuando tengas la app, crea tu cuenta, entra en «He recibido una cápsula» y escribe el código que viene en el correo."
      />
    );
  }

  return (
    <main className="flex min-h-screen w-full justify-center bg-background">
      <div className="relative w-full max-w-[430px] flex flex-col">
        <EntregaProvider token={token}>{children}</EntregaProvider>
      </div>
    </main>
  );
}
