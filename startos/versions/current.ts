import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.2:0',
  releaseNotes: {
    en_US:
      "MRR Command Center 1.7.2: the panel now sees all your running rentals (MRR hands them out 25 at a time and only the first 25 were read, so the count, the hashrate paid for, the audit and the automatic rentals missed the rest). Renting several rigs in a row no longer fails with the panel's own API budget message. Automatic rentals react as soon as a fresh MRR listing comes in, and can re-rent on the fly (off by default) the rigs whose last finished rental delivered at least a set % of what was paid, as soon as they are back on the market. Continent regions show their name instead of a globe.",
    es_ES:
      'MRR Command Center 1.7.2: el panel ve ya todos tus alquileres en marcha (MRR los da de 25 en 25 y solo se leían los 25 primeros, así que el recuento, el hashrate pagado, la auditoría y el automático se saltaban el resto). Alquilar varios rigs seguidos ya no falla con el aviso del presupuesto de API del propio panel. El alquiler automático reacciona en cuanto llega un listado nuevo de MRR y puede re-alquilar al vuelo (apagado por defecto) los rigs cuyo último alquiler terminado dio al menos un % de lo pagado, en cuanto vuelven al mercado. Las regiones de continente muestran su nombre en vez de un globo.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
