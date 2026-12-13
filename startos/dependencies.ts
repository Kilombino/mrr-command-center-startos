import { datumBlake2bDescription, datumDescription } from './manifest/i18n'
import { sdk } from './sdk'
import { datumApps } from './utils'

// 1.7.0: no DATUM is required any more. Each DATUM package the dashboard knows is an
// optional dependency, enabled while it is installed: then the dashboard mounts its
// config read-only (the API's admin password), reaches its web UI over the bridge, and
// offers it in "Tus gateways" with its stratum port, using it on its own when it is the
// only one. Without any, the gateway is set by hand in the dashboard.
const installed =
  (id: string) =>
  async ({
    effects,
  }: {
    effects: Parameters<typeof sdk.getServiceManifest>[0]
  }) =>
    sdk.getServiceManifest(effects, id, (m) => m != null).const()

const datum = sdk.Dependency.optional(datumApps.datum.id, {
  description: datumDescription,
  metadata: {
    title: 'Datum Gateway',
    icon: 'https://raw.githubusercontent.com/Horizon-btc/datum-gateway-startos/master/icon.svg',
  },
  kind: 'exists',
  versionRange: '*',
  enabled: installed(datumApps.datum.id),
})

const datumBlake2b = sdk.Dependency.optional(datumApps.datumBlake2b.id, {
  description: datumBlake2bDescription,
  metadata: {
    title: 'Datum (BLAKE2b) Companion',
    icon: 'https://raw.githubusercontent.com/paulscode/datum-blake2b-startos/master/icon.png',
  },
  kind: 'exists',
  versionRange: '*',
  enabled: installed(datumApps.datumBlake2b.id),
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(datum)
  .addDependency(datumBlake2b)
