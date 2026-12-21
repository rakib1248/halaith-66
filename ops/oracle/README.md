# Oracle deployment

The workflow deploys pushes to `main` for `balady-gov-sa-eservice-haelth.com`. The Oracle host uses Node.js 22, Nginx, systemd, and the existing Neon database adapter.

Before the first push, add these repository Actions secrets:

- `ORACLE_SSH_KEY`: private SSH key whose public key is authorized for `ubuntu@145.241.153.44`.
- `DATABASE_URL`: pooled Neon PostgreSQL URL.
- `DIRECT_DATABASE_URL`: direct Neon PostgreSQL URL for Prisma migrations.
- `NEXTAUTH_SECRET`: existing production auth secret.
- `TOKEN_ENCRYPTION_KEY`: existing base64 encoded 32-byte key. Keep the existing value if records already use it.

The workflow writes the runtime values to `/etc/hotel/hotel.env` with restricted permissions, deploys a versioned release, runs Prisma migrations and builds the app, then restarts the systemd service. It does not include `.env` files in the uploaded source archive.

Cloudflare DNS should point the apex A record at `145.241.153.44` and `www` at the apex. The unknown-host HTTP and HTTPS defaults reject requests so the old BackHome host cannot serve this app.

After issuing the certificate, install `nginx-reject-unknown-ssl.conf` as an enabled Nginx site so unmatched HTTPS hostnames are rejected too.

After the first successful deployment, create the first OWNER account using the project's secure owner provisioning process. Do not put production values in the repository.
