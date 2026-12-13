#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
bucket="rabbiteye-placeholder-pickleplay-se"
distribution="E1USNBQCCFMCP2"
function_name="pickleplay-routes"
account="$(aws sts get-caller-identity --query Account --output text)"
function_arn="arn:aws:cloudfront::${account}:function/${function_name}"

cd "$root"

seed_url="$(aws lambda get-function-url-config --function-name sthlm-seed --query FunctionUrl --output text)"
if [[ -z "$seed_url" || "$seed_url" == "None" ]]; then
  echo "Seed function URL is missing" >&2
  exit 1
fi
docker compose exec -T -e VITE_SEED_URL="$seed_url" web npm run build:site -w @sthlm/web

aws s3 sync apps/web/dist "s3://${bucket}/sthlm/" --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "index.html" \
  --exclude "data/*"
aws s3 cp apps/web/dist/index.html "s3://${bucket}/sthlm/index.html" \
  --cache-control "public,max-age=60" \
  --content-type "text/html; charset=utf-8"
aws s3 cp "$root/scripts/robots.txt" "s3://${bucket}/robots.txt" \
  --cache-control "public,max-age=300" \
  --content-type "text/plain; charset=utf-8"

aws s3 cp - "s3://${bucket}/index.html" \
  --cache-control "public,max-age=60" \
  --content-type "text/html; charset=utf-8" <<'EOF'
<!doctype html>
<html lang="sv">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=/sthlm-pickleball-club" />
    <link rel="canonical" href="https://pickleplay.se/sthlm-pickleball-club" />
    <title>Pickleplay</title>
    <script>location.replace("/sthlm-pickleball-club")</script>
  </head>
  <body>
    <p><a href="/sthlm-pickleball-club">STHLM Pickleball Club</a></p>
  </body>
</html>
EOF

publish_function() {
  local name="$1"
  local file="$2"
  local comment="$3"
  local tmpcode
  tmpcode="$(mktemp)"
  cp "$file" "$tmpcode"
  if aws cloudfront describe-function --name "$name" >/dev/null 2>&1; then
    local etag
    etag="$(aws cloudfront describe-function --name "$name" --query ETag --output text)"
    aws cloudfront update-function \
      --name "$name" \
      --if-match "$etag" \
      --function-config "Comment=${comment},Runtime=cloudfront-js-2.0" \
      --function-code "fileb://${tmpcode}" >/dev/null
  else
    aws cloudfront create-function \
      --name "$name" \
      --function-config "Comment=${comment},Runtime=cloudfront-js-2.0" \
      --function-code "fileb://${tmpcode}" >/dev/null
  fi
  local etag
  etag="$(aws cloudfront describe-function --name "$name" --query ETag --output text)"
  aws cloudfront publish-function --name "$name" --if-match "$etag" >/dev/null
  rm -f "$tmpcode"
}

# The club page is a separate object and cache behavior. Publishing the ranking
# routes must not happen unless that behavior is already live, because main's
# route file does not mention the club address.
python3 - "$distribution" <<'PY'
import json
import subprocess
import sys

distribution = sys.argv[1]
raw = subprocess.check_output([
    "aws", "cloudfront", "get-distribution-config", "--id", distribution,
])
config = json.loads(raw)["DistributionConfig"]
behaviors = (config.get("CacheBehaviors") or {}).get("Items") or []
if not any("sthlm-pickleball-club" in (item.get("PathPattern") or "") for item in behaviors):
    raise SystemExit("Club cache behavior is missing. Refusing to publish ranking routes.")
PY

publish_function "$function_name" "$root/scripts/cloudfront-routes.js" "Routes for pickleplay.se"
publish_function "pickleplay-robots" "$root/scripts/cloudfront-robots.js" "noindex for the seed page"
robots_arn="arn:aws:cloudfront::${account}:function/pickleplay-robots"

tmp="$(mktemp)"
aws cloudfront get-distribution-config --id "$distribution" >"$tmp"
etag="$(python3 - "$tmp" "$function_arn" "$robots_arn" <<'PY'
import json
import sys

path, request_arn, response_arn = sys.argv[1:]
data = json.load(open(path))
config = data["DistributionConfig"]
behaviors = (config.get("CacheBehaviors") or {}).get("Items") or []
if not any("sthlm-pickleball-club" in (item.get("PathPattern") or "") for item in behaviors):
    raise SystemExit("Club cache behavior is missing. Refusing to update CloudFront.")
behavior = config["DefaultCacheBehavior"]
items = behavior.get("FunctionAssociations", {}).get("Items", [])
wanted = [
    {"FunctionARN": request_arn, "EventType": "viewer-request"},
    {"FunctionARN": response_arn, "EventType": "viewer-response"},
]
if items == wanted:
    raise SystemExit(0)
behavior["FunctionAssociations"] = {"Quantity": len(wanted), "Items": wanted}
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

aws s3api head-object --bucket "$bucket" --key "sthlm-pickleball-club/index.html" >/dev/null
aws cloudfront create-invalidation --distribution-id "$distribution" --paths "/*" >/dev/null
rm -f "$tmp" "${tmp}.config"
echo "Deployed https://pickleplay.se/sthlm/"
