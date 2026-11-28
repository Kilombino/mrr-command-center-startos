import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.5:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.6.5: fixes audit.db getting damaged while running ("file is not a database" until a restart): a Nostr relay connection (TLS) closed from another thread could write into the database; now it is shut down safely, and a database found damaged is moved aside and recreated on the fly. New: cheap-hashrate alerts also by Telegram; automatic rentals on MRR (off and simulating by default; renting for real needs a daily budget, a maximum per rental, a price ceiling and hours); a hide-data button for screenshots; big centred rent confirmations; cancel an unpaid PyBLØCK order; the invoice\'s copy button now shows it copied.',
    es_ES:
      'MRR Command Center 1.6.5: arregla que audit.db se dañara con el panel en marcha («file is not a database» hasta reiniciar): una conexión a un relay Nostr (TLS) cerrada desde otro hilo podía escribir dentro de la base de datos; ahora se cierra de forma segura, y si la base aparece dañada se aparta y se crea otra al momento. Novedades: avisos de hashrate barato también por Telegram; alquiler automático en MRR (apagado y simulando por defecto; para alquilar de verdad pide presupuesto diario, máximo por alquiler, precio máximo y horas); botón «ocultar datos» para capturas; confirmaciones de alquiler grandes y centradas; cancelar un pedido de PyBLØCK sin pagar; el botón de copiar la factura ya muestra que se copió.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
