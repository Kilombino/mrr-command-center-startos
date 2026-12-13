import { T, utils } from '@start9labs/start-sdk'
import { sdk } from './sdk'

/** The dashboard's own port (MRR_PORT), the StartOS interface's internal port. */
export const uiPort = 7160
export const uiHostId = 'ui'
export const uiInterfaceId = 'ui'

/** Mountpoints in the dashboard's subcontainer. */
export const mnt = {
  /** The 'main' volume's `data` folder: config.json, state, audit.db (MRR_DATA_DIR). */
  data: '/data',
  /** The DATUM packages' configs, read-only, one folder each (datumMount). */
  datum: '/datum',
} as const

/** The 'main' volume's subpath mounted at /data. The volume root keeps store.json. */
export const dataSubpath = 'data'

// The DATUM packages the dashboard can read (1.7.0: all optional). For each: its id, the
// volume and subpath mounted read-only to read the API's admin password, the file there
// and how to read the password from it, its web UI/API binding, and its stratum port.
export const datumApps = {
  // Horizon's Datum Gateway (any flavor, ours #kilombino included)
  datum: {
    id: 'datum',
    name: 'Datum Gateway',
    volumeId: 'main',
    subpath: 'data',
    file: 'datum_gateway_config.json',
    password: (j: any) => j?.api?.admin_password as string | undefined,
    uiHostId: 'main',
    uiPort: 7152,
    stratumPort: 23334,
  },
  // Paul's Datum (BLAKE2b) Companion: password in its store.json
  datumBlake2b: {
    id: 'datum-blake2b',
    name: 'Datum (BLAKE2b) Companion',
    volumeId: 'main',
    subpath: null,
    file: 'store.json',
    password: (j: any) => j?.adminPassword as string | undefined,
    uiHostId: 'ui',
    uiPort: 7153,
    stratumPort: 23336,
  },
} as const

export type DatumApp = (typeof datumApps)[keyof typeof datumApps]

/** Where each DATUM package's config is mounted in the dashboard's subcontainer. */
export const datumMount = (app: DatumApp) => `/datum/${app.id}`

// Shown on the sign-in page, in the browser's language (the dashboard knows this key).
export const passwordHint = 'startos'

export const newPassword = () =>
  utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 24 })

/**
 * A DATUM package's web UI/API over the LXC bridge, as `http://host:port`. `.const()`
 * restarts main only when that address changes. `undefined` while it publishes none.
 */
export const datumUrl = async (effects: T.Effects, app: DatumApp) => {
  const bridge = await sdk.host
    .getBridgeAddress(effects, {
      packageId: app.id,
      hostId: app.uiHostId,
      internalPort: app.uiPort,
      ssl: false,
    })
    .const()
  return bridge == null ? undefined : `http://${bridge}`
}
