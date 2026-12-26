export const SHOP_MAP_DESTINATION =
  'Carrera 3 #10-57, Local 2, Cartago, Valle del Cauca, Colombia'

/**
 * Construye una URL de Google Maps Directions sin clave de API.
 * Nota: confirmar el punto exacto con el negocio antes de publicar.
 */
export function buildDirectionsUrl(destination: string = SHOP_MAP_DESTINATION): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}
