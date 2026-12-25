import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.8:0',
  releaseNotes: {
    en_US:
      "MRR Command Center 1.7.8: webhooks as an optional third channel for every notice (ntfy, Discord or JSON), each with its own test button. With a read-only API key the rental audit no longer tries to reassign workers; rentals that share a worker show as shared instead of being measured with someone else's hashrate, with a calm note on how to fix it. MRR's address.mrr{#rnid} gives each rental its own worker without write permission.",
    es_ES:
      'MRR Command Center 1.7.8: webhooks como tercer canal opcional para todos los avisos (ntfy, Discord o JSON), cada uno con su botón de prueba. Con una clave API de solo lectura, el cotejo ya no intenta reasignar workers; los alquileres con worker compartido salen como compartidos, en vez de medirse con el hashrate de otros, con una nota tranquila que explica cómo arreglarlo. Con address.mrr{#rnid} de MRR, cada alquiler tiene su propio worker sin permiso de escritura.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
