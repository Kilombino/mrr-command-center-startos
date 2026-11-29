import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.7:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.6.7: a rental\'s worker is no longer lost when MRR stops giving its pool around the end of the rental (finished rentals showed "sin worker" and no verdict); finished rentals saved that way are re-measured when the app starts. The ticket column now shows the automatic notice next to a manual mark, and why no notice was sent. Includes 1.6.6 (/login while signed in goes to the panel) and 1.6.5 (audit.db corruption fix with runtime self-recovery, Telegram alerts, automatic rentals off/simulating by default, hide data, big rent confirmations, cancel unpaid PyBLØCK orders).',
    es_ES:
      'MRR Command Center 1.6.7: ya no se pierde el worker de un alquiler cuando MRR deja de dar su pool al final (los terminados salían «sin worker» y sin veredicto); los guardados así se vuelven a medir al arrancar. La columna Ticket muestra el aviso automático junto a la marca manual y por qué no se mandó aviso. Incluye la 1.6.6 (/login con la sesión abierta lleva al panel) y la 1.6.5 (arreglo de audit.db dañado con autorrecuperación, avisos por Telegram, alquiler automático apagado y simulando por defecto, ocultar datos, confirmaciones grandes, cancelar pedidos de PyBLØCK sin pagar).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
