import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.8.2:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.8.2: the face, the %, the verdict, the ticket offer and the blacklist now come from one judgement (happy at 100 % or more, sad only when clearly short and under 95 %), so no rental over 100 % shows a sad or straight face and no ticket is offered at 96-99 %. Finished rentals get star and thumbs-down buttons for their rig. The automatic rental notice starts with what it cost and the MRR balance left. Bigger folds, and an open tab offers a reload after an update.',
    es_ES:
      'MRR Command Center 1.8.2: la carita, el %, el veredicto, el ticket y la lista negra salen ahora de un solo juicio (contenta al 100 % o más, triste solo si claramente falta y está por debajo del 95 %), así que ningún alquiler por encima del 100 % sale con cara triste o seria y no se ofrece ticket al 96-99 %. Los alquileres terminados tienen botones de favorito y lista negra para su rig. El aviso del alquiler automático empieza por lo que te costó y el saldo que te queda en MRR. Desplegables más grandes, y una pestaña abierta ofrece recargar tras una actualización.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
