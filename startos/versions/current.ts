import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.6:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.6.6: opening the panel\'s login address while already signed in (a bookmark or a password manager such as Bitwarden) now takes you to the panel instead of answering "not found"; no more TypeError traceback in the log for HEAD requests. Includes 1.6.5: fixes audit.db getting damaged while running (a Nostr/TLS connection closed from another thread could write into the database; now shut down safely, and a damaged database is recreated on the fly), cheap-hashrate alerts also by Telegram, automatic rentals (off and simulating by default; budget limits required), hide-data button, big rent confirmations, cancel unpaid PyBLØCK orders.',
    es_ES:
      'MRR Command Center 1.6.6: abrir la dirección de inicio de sesión con la sesión ya abierta (un marcador o un gestor de contraseñas como Bitwarden) lleva al panel en vez de responder «not found»; se acabó el traceback TypeError en el log con peticiones HEAD. Incluye la 1.6.5: arregla que audit.db se dañara con el panel en marcha (una conexión Nostr/TLS cerrada desde otro hilo podía escribir en la base de datos; ahora se cierra de forma segura y una base dañada se recrea al momento), avisos de hashrate barato también por Telegram, alquiler automático (apagado y simulando por defecto; pide límites de presupuesto), botón «ocultar datos», confirmaciones de alquiler grandes y cancelar pedidos de PyBLØCK sin pagar.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
