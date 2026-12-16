const CLAVE = "nuclea-aviso-cookies";
const oyentes = new Set<() => void>();
/** Por si el navegador no deja escribir (modo privado): vale para esta visita. */
let cerradoAqui = false;

export function suscribir(alCambiar: () => void): () => void {
  oyentes.add(alCambiar);
  return () => oyentes.delete(alCambiar);
}

export function avisoDeCookiesCerrado(): boolean {
  if (cerradoAqui) return true;
  try {
    return localStorage.getItem(CLAVE) !== null;
  } catch {
    return false;
  }
}

export function cerrarAvisoDeCookies(): void {
  cerradoAqui = true;
  try {
    localStorage.setItem(CLAVE, "visto");
  } catch {
    // Sin almacenamiento se volverá a enseñar en la próxima visita.
  }
  oyentes.forEach((o) => o());
}
