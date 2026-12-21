import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.3:0',
  releaseNotes: {
    en_US:
      "MRR Command Center 1.7.3: the price alerts can be turned on with only Telegram (with the bot set up and no npub it was refused, because the check did not see the bot's settings). The mid-rental warning to the owner now waits for half the rental by default (it was a quarter); when it goes out and what counts as short are set next to its switch, and each running rental can have it switched off or its own point. The MRR API key card folds like the other cards, folded once a key is linked.",
    es_ES:
      'MRR Command Center 1.7.3: los avisos de precio se pueden activar solo con Telegram (con el bot configurado y sin npub se negaba, porque la comprobación no veía los ajustes del bot). El aviso al dueño a medio alquiler espera ahora por defecto a la mitad del alquiler (antes, un cuarto); cuándo sale y qué cuenta como corto se ajustan junto a su interruptor, y cada alquiler en marcha puede tenerlo apagado o con su propio punto. La tarjeta de la clave API de MRR se pliega como las demás, plegada cuando ya hay clave.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
