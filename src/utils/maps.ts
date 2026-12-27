/**
 * URL exacta de la ficha de Floristería Rossi en Google Maps.
 * Definida en una única fuente de verdad (`vite.config.ts`) e inyectada sin recodificar.
 */
export const SHOP_MAPS_URL: string = __SHOP_MAPS_URL__

export function buildDirectionsUrl(): string {
  return SHOP_MAPS_URL
}
