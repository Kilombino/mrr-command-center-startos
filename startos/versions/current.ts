import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.8:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.6.8: the cheap-hashrate alerts card has "Probar Nostr" and "Probar Telegram", which test each channel on its own (with the npub as typed, and Telegram without ticking its box). Includes 1.6.7 (a rental\'s worker kept at the end, lost ones repaired, automatic notice in the ticket column), 1.6.6 and 1.6.5 (audit.db corruption fix with runtime self-recovery, Telegram alerts, automatic rentals off/simulating by default, hide data, big rent confirmations, cancel unpaid PyBLØCK orders).',
    es_ES:
      'MRR Command Center 1.6.8: la tarjeta de avisos de hashrate barato tiene «Probar Nostr» y «Probar Telegram», que prueban cada canal por separado (con la npub tal como está escrita, y Telegram sin marcar su casilla). Incluye la 1.6.7 (el worker del alquiler se conserva al final, los perdidos se reparan, aviso automático en la columna Ticket), la 1.6.6 y la 1.6.5 (arreglo de audit.db dañado con autorrecuperación, avisos por Telegram, alquiler automático apagado y simulando por defecto, ocultar datos, confirmaciones grandes, cancelar pedidos de PyBLØCK sin pagar).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
