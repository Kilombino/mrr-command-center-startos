import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.7:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.7: the expected earnings no longer drop to 0 sats a day. Some mempool builds for Bitcoin BLAKE2b report the current difficulty as hashes per block (2^32 times the usual value), so the estimate came out as 0; the panel now takes the difficulty from the bits of the latest block, which mean the same everywhere, and only falls back to the reported value (divided by 2^32 when it is in hashes).',
    es_ES:
      'MRR Command Center 1.7.7: las ganancias esperadas ya no caen a 0 sats al día. Algunas mempool de Bitcoin BLAKE2b dan la dificultad actual en hashes por bloque (2^32 veces el valor normal) y la estimación salía 0; el panel ahora toma la dificultad de los bits del último bloque, que significan lo mismo en todas partes, y solo usa el valor que da la mempool como respaldo (dividido entre 2^32 cuando viene en hashes).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
