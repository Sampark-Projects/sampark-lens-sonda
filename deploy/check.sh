#!/bin/sh
# Checks a running Sampark Lens website.   sh deploy/check.sh [address]
url=${1:-http://localhost:8080}; bad=0
for p in /healthz / /introduction /getting-started /configuration /bundlers/vite /features/json-report /demo.html /sample_data.json /logo.svg /licenses; do
	code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$url$p")
	if [ "$code" = 200 ]; then echo "ok    $p"; else echo "FAIL  $p ($code)"; bad=1; fi
done
if curl -s -m 15 "$url/" "$url/licenses" "$url/sitemap.xml" | grep -qE 'TODO_|lens\.example\.com'; then echo "FAIL  an example address is still on the site: fix deploy/.env and build again"; bad=1; fi
[ $bad = 0 ] && echo "All checks passed." || echo "Something failed."
exit $bad
