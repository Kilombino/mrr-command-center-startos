import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.1:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.1: far fewer calls to the MRR API, so it no longer runs into MRR\'s 100 calls a minute ("API Limit Reached"): your rentals are read in one call, the balance every 5 minutes (at once after renting), pools every 15 minutes, and every call goes through one budget with priorities. "Actualizar mercado" really reads MRR again and replaces the table; if MRR fails, the card says how old the listing is. New read-only TideHash box in the market card: minimum bid, free capacity, top bids and how it compares with the cheapest MRR rig plus fee.',
    es_ES:
      'MRR Command Center 1.7.1: muchas menos llamadas a la API de MRR, así que ya no choca con su límite de 100 por minuto ("API Limit Reached"): tus alquileres se leen en una llamada, el saldo cada 5 minutos (al momento tras alquilar), los pools cada 15 minutos, y todas las llamadas pasan por un presupuesto con prioridades. "Actualizar mercado" vuelve a leer MRR de verdad y sustituye la tabla; si MRR falla, la tarjeta dice de cuándo es el listado. Caja nueva de TideHash (solo lectura) en el mercado: puja mínima, capacidad libre, mejores pujas y la comparación con el rig más barato de MRR con su comisión.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
