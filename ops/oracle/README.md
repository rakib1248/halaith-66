# Oracle deployment

The workflow deploys pushes to `main` for `balady-gov-sa-eservice-haelth.com`. The Oracle host uses Node.js 22, Nginx, systemd, and the existing Neon database adapter.

Before the first push, add these repository Actions secrets:

- `ORACLE_SSH_KEY`: private SSH key whose public key is authorized for `ubuntu@145.241.153.44`.
- `DATABASE_URL`: pooled Neon PostgreSQL URL.
- `DIRECT_DATABASE_URL`: direct Neon PostgreSQL URL for Prisma migrations.
- `NEXTAUTH_SECRET`: existing production auth secret.
- `TOKEN_ENCRYPTION_KEY`: existing base64 encoded 32-byte key. Keep the existing value if records already use it.

The workflow writes the runtime values to `/etc/hotel/hotel.env` with restricted permissions, deploys a versioned release, runs Prisma migrations and builds the app, then restarts the systemd service. It does not include `.env` files in the uploaded source archive.

Before public traffic can reach Oracle, update Cloudflare DNS: replace the apex A records `216.198.79.1` and `64.29.17.1` with `145.241.153.44`; replace the `www` CNAME to Vercel with a proxied CNAME to the apex. Use Cloudflare SSL/TLS mode `Full (strict)`. The current Nginx site on Oracle is disabled until these records point to the VPS and a certificate can be issued for the new name.

After the first successful deployment, create the first OWNER account using the project's secure owner provisioning process. Do not put production values in the repository.
