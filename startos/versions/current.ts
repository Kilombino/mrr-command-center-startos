import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.8.1:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.8.1: under the box with how long your bought hashrate lasts, a fold lists every rental in the order it ends, with a positive column counting down what you have left after each machine ends, and a projected step chart until the last one ends. The panel now says bought hashrate (only the machines are rented) and calls the rig owners and sellers hashmakers, in every text and notice.',
    es_ES:
      'MRR Command Center 1.8.1: bajo la caja de cuánto te dura el hashrate comprado, un desplegable lista los alquileres según van acabando, con una columna positiva que baja con lo que te queda tras cada máquina, y una gráfica proyectada hasta que acaba el último. El panel dice ahora hashrate comprado (lo que se alquila son las máquinas) y llama hashmakers a los dueños y vendedores de rigs, en todos los textos y avisos.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
