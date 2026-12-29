import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.9:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.9: the market table of the manual rental card now shows the price per TH and day first, then price per hour with the fee, hashrate, hours, RPI, recent performance, the 24 h graph and the region; the rig comes last, in a narrower column (long names are cut and shown whole on hover). The most TH·h, blacklist and filtered-out tags now sit under the price.',
    es_ES:
      'MRR Command Center 1.7.9: la tabla del mercado (alquilar a mano) enseña primero el precio por TH y día, luego el precio por hora con la comisión, hashrate, horas, RPI, rendimiento reciente, la gráfica de 24 h y la región; el rig va al final, en una columna más estrecha (los nombres largos se cortan y salen enteros al pasar el ratón). Las etiquetas «más TH·h», lista negra y descartado van ahora bajo el precio.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
