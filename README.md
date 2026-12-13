# MRR Command Center for StartOS

[MRR Command Center](https://github.com/Kilombino/mrr-command-center) packaged for StartOS 0.4. A dashboard to rent BLAKE2b hashrate on MiningRigRentals by hand (a button and a confirmation, no bot) and check each rental's delivered hashrate against your own DATUM gateway.

## Credits

- Built on [MarcanoFilms](https://github.com/MarcanoFilms)' mrr-blake2b-bot (MIT).
- The audit, manual renting and the Umbrel/StartOS packaging are by [Kilombino](https://github.com/Kilombino).

## How it works

- **Image:** `ghcr.io/kilombino/mrr-command-center:1.0.0` (amd64 + arm64), built from the upstream repo's `Dockerfile`: `python:3.13-slim`, standard library only, runs as uid 1000, `CMD python3 -I /app/dashboard.py`. One daemon, `dashboard`, preceded by a `chown` oneshot (as root) that gives `/data` to uid 1000.
- **Interface:** `ui` (type ui) on port 7160. The dashboard has its own sign-in; the root answers with the login page and HTTP 401. The health check is an HTTP fetch of `http://127.0.0.1:7160/` and any response counts.
- **Volume `main`:**
  - `store.json` (volume root, not visible to the app): the sign-in password, generated on install.
  - `data/` mounted at `/data` (`MRR_DATA_DIR`): `config.json` (the linked MRR key, the pool profile, settings), state, `audit.db`.
- **Dependencies (1.7.0: optional):** DATUM Gateway (`datum`, any flavor such as `#kilombino:0.5.0:0`) and Paul's Datum (BLAKE2b) Companion (`datum-blake2b`), each enabled while it is installed. The config of each installed one is mounted read-only at `/datum/<id>` (`datum`: volume `main`, subpath `data`, `datum_gateway_config.json`; `datum-blake2b`: volume `main`, `store.json`).
- **Environment:**

| Variable | Value |
| --- | --- |
| `MRR_DATA_DIR` | `/data` |
| `MRR_PACKAGED` | `1` |
| `MRR_PORT` | `7160` |
| `MRR_DASHBOARD_PASSWORD` | the password in `store.json` |
| `MRR_PASSWORD_HINT` | `startos` (the sign-in page shows where the password is, in the browser's language) |
| `MRR_DATUM_HINTS_JSON` | one entry per installed DATUM package: id, name, stratum port (23334 / 23336), `http://<bridge address>` of its web UI (`sdk.host.getBridgeAddress`) and its admin password; the dashboard checks each page and stratum, uses the only one and offers the rest in *Tus gateways* |

  main restarts when the password changes, or a DATUM package is installed or removed, or its bridge address or admin password change.
- **MRR API key:** linked from inside the dashboard after sign-in; nothing to configure in StartOS.

## Actions

- **Show password:** the dashboard's sign-in password.
- **Reset password:** makes a new one and restarts the dashboard with it. The linked MRR key and settings are kept.

## Backups

The whole `main` volume: password, MRR key, settings, state and audit database.

## Diagnosing

- *Gateway unreachable* in the dashboard: the DATUM package must be running (or set your gateway by hand in *Tus gateways*); check that its API (port 7152) answers and that its admin password is set (DATUM's Reset Password action).
- Rentals deliver nothing: the MRR pool profile must point at DATUM's stratum from the internet (public IP/domain and the stratum port forwarded on the router).

## License

MIT, the upstream application's license (see `LICENSE`).
