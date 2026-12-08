import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.9:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.6.9: new page order (comparison, market, finished rentals, active rentals, gateways, ASICs, alerts, automatic rentals, logs) with every section folding, all closed except the market. The cheap-hashrate alerts take the filters of the automatic rentals (minimum RPI, price, per-hour maximum, TH/s and hours ranges, 24 h and 30 min performance, regions; empty = no filter); new rigs without RPI are left out unless ticked. The Telegram box of the price alerts saves itself and is no longer unticked by the refresh. Includes 1.6.8 (test Nostr and Telegram separately), 1.6.7, 1.6.6 and 1.6.5 (audit.db corruption fix with runtime self-recovery, Telegram alerts, automatic rentals off/simulating by default, hide data, big rent confirmations, cancel unpaid PyBLØCK orders).',
    es_ES:
      'MRR Command Center 1.6.9: orden nuevo de la página (cotejo, mercado, terminados, alquileres en marcha, gateways, ASICs, avisos, alquiler automático, logs) con todas las secciones plegables, cerradas salvo el mercado. Los avisos de hashrate barato usan los filtros del alquiler automático (RPI mínimo, precio, máximo por hora, rangos de TH/s y horas, rendimiento 24 h y 30 min, regiones; vacío = sin filtro); los rigs nuevos sin RPI quedan fuera salvo que se marque la casilla. La casilla de Telegram de los avisos de precio se guarda sola y la recarga ya no la desmarca. Incluye la 1.6.8 (probar Nostr y Telegram por separado), la 1.6.7, la 1.6.6 y la 1.6.5 (arreglo de audit.db dañado con autorrecuperación, avisos por Telegram, alquiler automático apagado y simulando por defecto, ocultar datos, confirmaciones grandes, cancelar pedidos de PyBLØCK sin pagar).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
