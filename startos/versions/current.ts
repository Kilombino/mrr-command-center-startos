import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.7.5:0',
  releaseNotes: {
    en_US:
      'MRR Command Center 1.7.5: when MRR clearly refuses an automatic rental ("This rig is presently unavailable": someone else took the rig), nothing was rented, so that rig is skipped without counting it and the automatic rentals go on with the next one; only a doubtful answer (timeout, lost connection, server error) still switches them off. The automatic-rental fields save themselves when you leave them (while renting for real, never half-typed), with an unsaved / saving / saved ✓ note and the wrong field in red; turning on real renting still asks first. Simulate now uses the values in the form without saving them, and it never rents. Bigger Save and Simulate now buttons, in a bar that stays at hand while editing, also on a phone.',
    es_ES:
      'MRR Command Center 1.7.5: cuando MRR rechaza claramente un alquiler automático («This rig is presently unavailable»: otro se llevó el rig), no se ha alquilado nada, así que ese rig se salta sin contarlo y el alquiler automático sigue con el siguiente; solo una respuesta dudosa (tiempo agotado, conexión perdida, error del servidor) lo sigue apagando. Los campos del alquiler automático se guardan solos al salir de ellos (alquilando de verdad, nunca a medio escribir), con aviso de cambios sin guardar / guardando / guardado ✓ y el campo erróneo en rojo; encender el alquiler de verdad sigue pidiendo confirmación. Simular ahora usa los valores del formulario sin guardarlos y nunca alquila. Botones Guardar y Simular ahora más grandes, en una barra que queda a mano mientras editas, también en el móvil.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
