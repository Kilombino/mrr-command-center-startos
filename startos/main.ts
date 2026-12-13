import { FileHelper, T, z } from '@start9labs/start-sdk'
import { mkdir } from 'fs/promises'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  DatumApp,
  dataSubpath,
  datumApps,
  datumMount,
  datumUrl,
  mnt,
  passwordHint,
  uiPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting MRR Command Center'))

  await mkdir(sdk.volumes.main.subpath(dataSubpath), { recursive: true })

  // Reset password writes a new one: .const() restarts the dashboard with it.
  const password = await storeJson
    .read((s) => s.dashboardPassword)
    .const(effects)
  if (!password) throw new Error(i18n('The service has not been set up yet'))

  // 1.7.0: every installed DATUM package (all optional). .const() restarts main when one is
  // installed or removed, or its UI address moves.
  const found: DatumApp[] = []
  for (const app of Object.values(datumApps)) {
    const there = await sdk
      .getServiceManifest(effects, app.id, (m) => m != null)
      .const()
    if (there) found.push(app)
  }

  let mounts = sdk.Mounts.of().mountVolume({
    volumeId: 'main',
    subpath: dataSubpath,
    mountpoint: mnt.data,
    readonly: false,
  })
  for (const app of found) {
    // its config, read-only: the dashboard takes the API's admin password from it
    mounts = mounts.mountDependency<T.SDKManifest>({
      dependencyId: app.id,
      volumeId: app.volumeId,
      subpath: app.subpath,
      mountpoint: datumMount(app),
      readonly: true,
    })
  }

  const sub = await sdk.SubContainer.eager(
    effects,
    { imageId: 'mrr-command-center' },
    mounts,
    'mrr-command-center',
  )

  // What the dashboard is told about each one (MRR_DATUM_HINTS_JSON): it checks the page
  // and the stratum itself, offers them in "Tus gateways" and uses the only one. A password
  // change (DATUM's Reset Password action) restarts main through .const().
  const rootfs = await sub.rootfs
  const hints = []
  for (const app of found) {
    const url = await datumUrl(effects, app)
    const password = await FileHelper.json(
      `${rootfs}${datumMount(app)}/${app.file}`,
      z.looseObject({}).catch({}),
    )
      .read((j) => app.password(j) ?? '')
      .const(effects)
      .catch(() => '')
    hints.push({
      id: app.id,
      name: app.name,
      chain: 'blake2b',
      stratum_port: app.stratumPort,
      api_url: url ?? '',
      user: 'admin',
      password: password ?? '',
    })
  }

  const env: Record<string, string> = {
    MRR_DATA_DIR: mnt.data,
    MRR_PACKAGED: '1',
    MRR_PORT: String(uiPort),
    MRR_DASHBOARD_PASSWORD: password,
    MRR_PASSWORD_HINT: passwordHint,
    MRR_DATUM_HINTS_JSON: JSON.stringify(hints),
  }

  return (
    sdk.Daemons.of(effects)
      // The image runs as uid 1000: hand it /data (a new volume is root's).
      .addOneshot('chown', {
        subcontainer: sub,
        exec: {
          command: [
            'sh',
            '-c',
            `chown -R 1000:1000 ${mnt.data} && chmod 700 ${mnt.data}`,
          ],
          user: 'root',
        },
        requires: [],
      })
      .addDaemon('dashboard', {
        subcontainer: sub,
        exec: { command: sdk.useEntrypoint(), env },
        ready: {
          display: i18n('Web Interface'),
          // Any answer counts: the root is the sign-in page, served with 401.
          fn: () =>
            sdk.healthCheck.checkWebUrl(
              effects,
              `http://127.0.0.1:${uiPort}/`,
              {
                successMessage: i18n('The dashboard is ready'),
                errorMessage: i18n('The dashboard is not ready'),
              },
            ),
        },
        requires: ['chown'],
      })
  )
})
