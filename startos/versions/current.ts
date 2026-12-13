import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.0:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.0: DATUM is no longer a required dependency. Datum Gateway and Datum (BLAKE2b) Companion are optional: the dashboard finds the installed ones with their stratum port and status page, uses the only one (or the only one with miners) and offers the others in "Tus gateways" to use or save; without any, set your gateway by hand. New card with the expected earnings of the hashrate reaching your gateway, and per rental against its cost, from mempool.kilombino.com (configurable). The interface is in English, Spanish, Portuguese, French, German and Italian, from your browser or chosen at the top.',
    es_ES:
      'MRR Command Center 1.7.0: DATUM ya no es una dependencia obligatoria. Datum Gateway y Datum (BLAKE2b) Companion son opcionales: el panel encuentra los instalados con su puerto stratum y su página de estado, usa el único (o el único con mineros) y ofrece los demás en "Tus gateways" para usarlos o guardarlos; sin ninguno, pon tu gateway a mano. Tarjeta nueva con lo que se espera que gane el hashrate que llega a tu gateway, y cada alquiler frente a su coste, con mempool.kilombino.com (configurable). La interfaz está en inglés, español, portugués, francés, alemán e italiano, según el navegador o elegido arriba.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
