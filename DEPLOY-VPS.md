# Deploying Synth to a VPS (Ubuntu 24.04)

Enough to start: 1–2 vCPU, **2 GB RAM**, 20 GB disk. One server runs the backend, Postgres and Caddy (HTTPS).

Run sections 2–8 **on the VPS** over SSH. Sections 1 and 4a run **on your laptop** (PowerShell).

## 1. DNS (at your registrar or Cloudflare)
An `A` record named `app` pointing to the VPS IP. On Cloudflare, keep the proxy **off** (grey cloud) until HTTPS works.

Check from your laptop: `nslookup app.example.com` must return the VPS IP.

## 2. Log in and secure the server
```bash
ssh root@VPS_IP
apt update && apt upgrade -y
adduser --disabled-password --gecos "" synth          # dedicated user that runs the backend
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable
```
Recommended: log in with an SSH key, then turn off password logins (`PasswordAuthentication no` in `/etc/ssh/sshd_config`).

## 3. Install Node 24, Postgres and Caddy
```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
apt install -y nodejs postgresql debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
apt update && apt install -y caddy
node -v    # must be v24.x
```

Database:
```bash
sudo -u postgres psql -c "CREATE USER synth WITH PASSWORD 'CHANGE_TO_A_LONG_PASSWORD';"
sudo -u postgres psql -c "CREATE DATABASE synth OWNER synth;"
```

## 4. Upload the code
### 4a. On your laptop (PowerShell, from the project folder)
```powershell
tar --exclude=node_modules --exclude=data --exclude=.env -czf synth.tgz .
scp synth.tgz root@VPS_IP:/tmp/
```
`.env` is left out on purpose: it is written on the server (step 5).

### 4b. On the VPS
```bash
mkdir -p /opt/synth && tar -xzf /tmp/synth.tgz -C /opt/synth && chown -R synth:synth /opt/synth
cd /opt/synth && sudo -u synth npm ci
```

## 5. Write `.env` on the server
Generate keys once and keep them **offline**: if lost, old chats can't be opened and Loop USDC is lost.
```bash
cd /opt/synth && sudo -u synth npm run keys
```
Then `sudo -u synth nano /opt/synth/.env`:
```
NETWORK=base
APP_ENV=mainnet
AUTH_MODE=privy
PRIVY_APP_ID=...
PRIVY_VERIFICATION_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
DATABASE_URL=postgres://synth:CHANGE_TO_A_LONG_PASSWORD@localhost:5432/synth
TREASURY_ADDRESS=0x...
OPENROUTER_API_KEY=sk-or-...
ANTHROPIC_API_KEY=sk-ant-...
SEAL_PRIVATE_KEY=...
LOOP_MNEMONIC=...
ADMIN_TOKEN=...                     # at least 32 random characters: openssl rand -hex 24
APP_ORIGIN=https://app.example.com
RPC_URL=https://...                 # a paid Base RPC (Alchemy, QuickNode)
STATIC_DIR=web/app                  # serve the app from the same origin
PORT=8787
```
```bash
chmod 600 /opt/synth/.env
```
Try testnet first (`NETWORK=base-sepolia`, `APP_ENV=testnet`), then move to mainnet.

## 6. Run as a service (always on, restarts on failure)
`nano /etc/systemd/system/synth.service`:
```ini
[Unit]
Description=Synth API
After=network.target postgresql.service

[Service]
User=synth
WorkingDirectory=/opt/synth
ExecStart=/usr/bin/npm start
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```
```bash
systemctl daemon-reload && systemctl enable --now synth
journalctl -u synth -f        # logs; if .env is incomplete the server refuses to start and names what is missing
```
Run **one** process only: the lease/rental jobs and the deposit scanner must not run twice.

## 7. HTTPS with Caddy
`nano /etc/caddy/Caddyfile` (replace its contents):
```
app.example.com {
    reverse_proxy localhost:8787
}
```
```bash
systemctl reload caddy
```
Caddy fetches the HTTPS certificate itself. After that you can turn on the Cloudflare proxy with SSL mode **Full (strict)**.

Add `https://app.example.com` to the allowed origins in the Privy dashboard.

## 8. Check
```bash
curl https://app.example.com/health
curl https://app.example.com/api/config      # every model "live": true
```

## Database backups (required: they hold user balances)
```bash
mkdir -p /var/backups/synth && chown postgres /var/backups/synth
echo '0 3 * * * postgres pg_dump synth | gzip > /var/backups/synth/synth-$(date +\%F).sql.gz && find /var/backups/synth -mtime +14 -delete' > /etc/cron.d/synth-backup
```
Copy backups off the server regularly (laptop, S3, etc.). A backup that only lives on the same VPS is lost with it.

## Updating later
Repeat 4a, then on the VPS:
```bash
tar -xzf /tmp/synth.tgz -C /opt/synth && chown -R synth:synth /opt/synth
cd /opt/synth && sudo -u synth npm ci && systemctl restart synth
```

## Landing page
`web/site` is a static site. Point a second Caddy site block (e.g. `example.com`) at it with `root * /var/www/synthnet` and `file_server`, and forward `/api/config` to `localhost:8787` for the price table.
