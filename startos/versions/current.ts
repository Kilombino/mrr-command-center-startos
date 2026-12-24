import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.6:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.6: more refusals from MRR are recognised as such. MRR sometimes answers a rental with a generic "Error creating rental - code 103" and puts the real reason ("This rig is no longer available. It may have been rented by someone else.") in a separate field; the panel now reads that field too and treats "Error creating rental" as a clear refusal, so the automatic rentals skip that rig and go on with the next one instead of switching themselves off.',
    es_ES:
      'MRR Command Center 1.7.6: se reconocen más rechazos de MRR. A veces MRR contesta un alquiler con un genérico «Error creating rental - code 103» y pone el motivo real («This rig is no longer available. It may have been rented by someone else.») en otro campo; el panel ahora también lee ese campo y trata «Error creating rental» como un rechazo claro, así que el alquiler automático salta ese rig y sigue con el siguiente en vez de apagarse.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
