# EcoWise Backend

Express 5 API with MySQL 8.4 (via `mysql2`) and JWT authentication.
MySQL runs in a **Podman container**, so the project works the same on any computer.

## Setup on a new computer

Needs: Node.js, pnpm, Podman, and podman-compose.

```sh
# Fedora (other distros: install podman + podman-compose with your package manager)
sudo dnf install podman podman-compose
```

```sh
cd ecowise-bankend
cp .env.example .env      # then edit the passwords / JWT_SECRET
pnpm install
pnpm db:up                # downloads MySQL 8.4 the first time, creates the DB, user and tables
pnpm dev
```

The server logs `connected to MySQL database "ecowise"` when everything works.
MySQL needs ~20 seconds on its very first start; if `pnpm dev` says ECONNREFUSED, wait and retry.

## Database commands

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `pnpm db:up`      | Start MySQL (container `ecowise-mysql`)             |
| `pnpm db:down`    | Stop MySQL (data is kept)                           |
| `pnpm db:logs`    | Show MySQL logs (Ctrl+C to exit)                    |
| `pnpm db:shell`   | Open a MySQL prompt inside the `ecowise` database   |
| `pnpm db:init`    | Re-apply `src/db/schema.sql` (safe to run any time) |
| `pnpm db:backup`  | Export all data to `ecowise-backup.sql`             |
| `pnpm db:restore` | Import `ecowise-backup.sql`                         |

## Where the data lives

Data is stored in the Podman volume `ecowise_mysql-data`, **not** in the project folder.
Rootless Podman keeps it under `~/.local/share/containers/storage/volumes/`.
`podman volume inspect ecowise_mysql-data` shows the exact path.

It survives `pnpm db:down`, restarts, and reboots. It is deleted only by
`podman compose down -v` or `podman volume rm ecowise_mysql-data`.

### Moving the data to another computer

Copying the project folder copies the **setup**, not the **users**. To move users too:

```sh
# old computer
pnpm db:backup                 # creates ecowise-backup.sql (git-ignored, contains user data)

# new computer, after `pnpm db:up`
pnpm db:restore
```

## Schema changes

`src/db/schema.sql` runs automatically only when the volume is **empty** (first start).
After editing it on an existing database, run `pnpm db:init`.

Dashboard tips live in `src/db/seed.sql`. Edit or add tips there and run `pnpm db:init`;
existing tips are updated by title, so nothing is duplicated.

## API

| Method | Path                  | Auth         | Body                                            | Response                                              |
| ------ | --------------------- | ------------ | ----------------------------------------------- | ----------------------------------------------------- |
| POST   | `/api/auth/register`  | -            | `{ name, email, password }`                     | `201 { token, user }`                                 |
| POST   | `/api/auth/login`     | -            | `{ email, password }`                           | `200 { token, user }`                                 |
| GET    | `/api/auth/me`        | Bearer token | -                                               | `200 { user }`                                        |
| PATCH  | `/api/auth/me`        | Bearer token | `{ name, location }` (empty location clears it) | `200 { user }`                                        |
| POST   | `/api/scans`          | Bearer token | `{ itemName, quantity }` (whole number 1-10000) | `201 { scan }`                                        |
| GET    | `/api/scans?limit=50` | Bearer token | -                                               | `200 { scans }` newest first (max 200)                |
| GET    | `/api/scans/stats`    | Bearer token | -                                               | `200 { stats }` totals, last 6 months, 5 recent scans |
| GET    | `/api/scans/export`   | Bearer token | -                                               | `200` CSV download of all scans                       |
| DELETE | `/api/scans/:id`      | Bearer token | -                                               | `204`, or `404` if not found / not yours              |
| GET    | `/api/tips`           | Bearer token | -                                               | `200 { tips }` 3 tips based on your scans, weekly     |
| GET    | `/api/items`          | -            | -                                               | `200 { items }` products with a known emission factor |
| POST   | `/api/calculate`      | -            | `{ itemName, quantity }`                        | `200 { success, data }` (not saved)                   |
