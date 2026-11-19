/**
 * DÓNDE SE DESCARGA LA APP.
 *
 * Las fichas de App Store y Google Play las abre Andrea con sus cuentas de
 * desarrolladora; hasta entonces no hay enlace que poner. Van en variables de
 * entorno para encender la recepción en la app sin tocar código:
 *
 *   NEXT_PUBLIC_APP_STORE_URL   https://apps.apple.com/…
 *   NEXT_PUBLIC_PLAY_STORE_URL  https://play.google.com/store/apps/details?id=…
 */

export function urlDeAppStore(): string | null {
  return process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() || null;
}

export function urlDeGooglePlay(): string | null {
  return process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim() || null;
}

/**
 * La recepción vive en la app (decisión de la Fase 3) en cuanto se puede
 * descargar en los dos sistemas. Mientras falte alguna tienda, el enlace del
 * correo sigue abriendo la cápsula en la web: cerrarla antes dejaría sin su
 * cápsula a quien no puede instalar la app.
 */
export function recepcionEnLaApp(): boolean {
  return !!urlDeAppStore() && !!urlDeGooglePlay();
}
