# Sampark Lens, step by step

**The quick way: one command**

```
git clone --branch release/qa https://github.com/Sampark-Projects/sampark-lens-sonda.git
cd sampark-lens-sonda
sh deploy/deploy.sh
```

It asks for the website address and the support email, then builds, starts and checks the site. Afterwards do step 5 (HTTPS). The steps below do the same by hand.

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
| `BIND` | `127.0.0.1` lets only a proxy on this server reach the site. Use `0.0.0.0` if the proxy runs on another machine, and limit access with your firewall |
| `TAG` | Version of the image, for example `0.14.0` |

The address and email are built into the pages. After changing them, build again.

**3. Build and start**

```
docker compose -f deploy/docker-compose.yml up -d --build
```

**4. Check it**

```
sh deploy/check.sh
docker compose -f deploy/docker-compose.yml ps
```

The script must end with `All checks passed.` and the container must show `healthy` after about 30 seconds.

**5. Put HTTPS in front.** For nginx on the same server:

```
sudo cp deploy/nginx-https.example.conf /etc/nginx/conf.d/sampark-lens.conf
sudo nano /etc/nginx/conf.d/sampark-lens.conf   # name, certificate paths, port
sudo nginx -t && sudo systemctl reload nginx
sh deploy/check.sh https://lens.example.com     # your own address
```

**6. Build the plugin package for developers**

```
docker compose -f deploy/docker-compose.yml run --rm --build packages
```

This creates `deploy/packages/sampark-lens-0.14.0.tgz`. Developers install it with `npm install -D ./sampark-lens-0.14.0.tgz`. You can also upload it to your private npm registry. Do not publish it to the public npm registry without Ashutosh's approval. Until it is published, the command `npm install -D sampark-lens` shown on the website does not work.

Updates, rollback, problems and what was tested are in the full deployment guide. Ask Ashutosh for it.
