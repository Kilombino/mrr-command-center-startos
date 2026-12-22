import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.4:0',
  releaseNotes: {
    en_US:
      "MRR Command Center 1.7.4: the blacklist can be exported and imported by rig ID. Export shows it as rig IDs, one per line with the rig's name and why it is there after a #, to copy or download; import takes pasted or uploaded rig IDs or MRR rig links, shows how many are new, already there or not valid before saving, and adds them without taking anything off (replacing the whole list asks for a confirmation first). Automatic rentals at once: up to 1000 (it was 50); the daily budget, the maximum per rental and the price ceiling still limit the spending.",
    es_ES:
      'MRR Command Center 1.7.4: la lista negra se puede exportar e importar por ID de rig. Exportar la muestra como IDs de rig, uno por línea con el nombre del rig y por qué está tras un #, para copiar o descargar; importar acepta IDs o enlaces de rigs de MRR pegados o en un archivo, enseña cuántos son nuevos, ya estaban o no son válidos antes de guardar, y los añade sin quitar nada (reemplazar la lista entera pide confirmación antes). Alquileres automáticos a la vez: hasta 1000 (antes 50); el gasto lo siguen limitando el presupuesto diario, el máximo por alquiler y el precio máximo.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
