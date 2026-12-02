#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
bucket="rabbiteye-placeholder-pickleplay-se"
distribution="E1USNBQCCFMCP2"
function_name="pickleplay-routes"
account="$(aws sts get-caller-identity --query Account --output text)"
function_arn="arn:aws:cloudfront::${account}:function/${function_name}"

cd "$root"

docker compose exec -T web npm run build:site -w @sthlm/web

aws s3 sync apps/web/dist "s3://${bucket}/sthlm/" --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "index.html" \
  --exclude "data/*"
aws s3 cp apps/web/dist/index.html "s3://${bucket}/sthlm/index.html" \
  --cache-control "public,max-age=60" \
  --content-type "text/html; charset=utf-8"

aws s3 cp - "s3://${bucket}/index.html" \
  --cache-control "public,max-age=60" \
  --content-type "text/html; charset=utf-8" <<'EOF'
<!doctype html>
<html lang="sv">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=/sthlm/" />
    <link rel="canonical" href="https://pickleplay.se/sthlm/" />
    <title>Pickleplay</title>
    <script>location.replace("/sthlm/")</script>
  </head>
  <body>
    <p><a href="/sthlm/">STHLM Pickleball</a></p>
  </body>
</html>
EOF

tmp="$(mktemp)"
code="$(mktemp)"
cp "$root/scripts/cloudfront-routes.js" "$code"

if aws cloudfront describe-function --name "$function_name" >/dev/null 2>&1; then
  etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
  aws cloudfront update-function \
    --name "$function_name" \
    --if-match "$etag" \
    --function-config "Comment=Routes for pickleplay.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${code}" >/dev/null
else
  aws cloudfront create-function \
    --name "$function_name" \
    --function-config "Comment=Routes for pickleplay.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${code}" >/dev/null
fi

etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
aws cloudfront publish-function --name "$function_name" --if-match "$etag" >/dev/null

aws cloudfront get-distribution-config --id "$distribution" >"$tmp"
etag="$(python3 - "$tmp" "$function_arn" <<'PY'
import json
import sys

path, arn = sys.argv[1], sys.argv[2]
data = json.load(open(path))
config = data["DistributionConfig"]
behavior = config["DefaultCacheBehavior"]
items = behavior.get("FunctionAssociations", {}).get("Items", [])
current = next((item for item in items if item.get("EventType") == "viewer-request"), None)
if current and current.get("FunctionARN") == arn:
    raise SystemExit(0)
behavior["FunctionAssociations"] = {
    "Quantity": 1,
    "Items": [{"FunctionARN": arn, "EventType": "viewer-request"}],
}
config["Comment"] = "pickleplay.se"
json.dump(config, open(path + ".config", "w"))
print(data["ETag"])
PY
)"
if [[ -f "${tmp}.config" ]]; then
  aws cloudfront update-distribution \
    --id "$distribution" \
    --if-match "$etag" \
    --distribution-config "file://${tmp}.config" >/dev/null
fi

aws cloudfront create-invalidation --distribution-id "$distribution" --paths "/*" >/dev/null
rm -f "$tmp" "$code" "${tmp}.config"
echo "Deployed https://pickleplay.se/sthlm/"
