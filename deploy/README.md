# Sampark Lens, step by step

**1. Get the code**

```
git clone --branch release/qa https://github.com/Sampark-Projects/sampark-lens-sonda.git
cd sampark-lens-sonda
```

**2. Fill in the settings**

```
cp deploy/.env.example deploy/.env
nano deploy/.env
```

| Setting | Meaning |
|---|---|
| `SITE_URL` | Public address, starting with `https://` and without a slash at the end |
| `SUPPORT_EMAIL` | Address shown for support |
| `PORT` | Port on this server. The default is 8080 |
| `TAG` | Version of the image, for example `0.14.0` |

The address and email are built into the pages. After changing them, build again.

**3. Build and start**

```
docker compose -f deploy/docker-compose.yml up -d --build
```

**4. Check it**

```
curl http://localhost:8080/healthz
```

The answer must be `ok`. Then open `/`, `/getting-started` and `/demo.html` in a browser.

**5. Put HTTPS in front.** Block port 8080 from outside in the firewall. Example for nginx on the same server:

```
server {
    listen 80;
    server_name lens.example.com;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl;
    server_name lens.example.com;
    ssl_certificate     /etc/ssl/lens/fullchain.pem;
    ssl_certificate_key /etc/ssl/lens/privkey.pem;
    add_header Strict-Transport-Security "max-age=31536000" always;
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
    }
}
```

Test and load it with `sudo nginx -t && sudo systemctl reload nginx`.

**6. Build the plugin package for developers**

```
set -a; . deploy/.env; set +a
docker build -f deploy/Dockerfile --target packages \
  --build-arg SITE_URL="$SITE_URL" --build-arg SUPPORT_EMAIL="$SUPPORT_EMAIL" \
  --output deploy/packages .
```

This creates `deploy/packages/sampark-lens-0.14.0.tgz`. Developers install it with `npm install -D ./sampark-lens-0.14.0.tgz`. You can also upload it to your private npm registry. Do not publish it to the public npm registry without Ashutosh's approval. Until it is published, the command `npm install -D sampark-lens` shown on the website does not work.

Updates, rollback, problems and what was tested are in the full deployment guide. Ask Ashutosh for it.
