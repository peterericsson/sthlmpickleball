#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
bucket="rabbiteye-placeholder-pickleplay-se"
distribution="E1USNBQCCFMCP2"
function_name="pickleplay-club"
account="$(aws sts get-caller-identity --query Account --output text)"
function_arn="arn:aws:cloudfront::${account}:function/${function_name}"
dest="s3://${bucket}/sthlm-pickleball-club/"

if [[ "$dest" != "s3://${bucket}/sthlm-pickleball-club/" ]]; then
  echo "Refusing to upload the club web app outside its own prefix" >&2
  exit 1
fi

cd "$root"

api_url="${VITE_CASPER_API_URL:-https://api.casperplay.app}"
publish_token="${VITE_CASPER_PUBLISH_TOKEN:-sthlm-stage-dev-token}"

docker compose run --rm --no-deps   -e VITE_CASPER_API_URL="$api_url"   -e VITE_CASPER_PUBLISH_TOKEN="$publish_token"   club-web sh -lc "npm run build:app -w @sthlm/club-web"

aws s3 sync apps/club-web/dist "$dest" --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "legacy/*" \
  --exclude "index.html" \
  --exclude "manifest.webmanifest"
aws s3 cp apps/club-web/dist/index.html "${dest}index.html" \
  --cache-control "public,max-age=0,must-revalidate" \
  --content-type "text/html; charset=utf-8"
if [[ -f apps/club-web/dist/manifest.webmanifest ]]; then
  aws s3 cp apps/club-web/dist/manifest.webmanifest "${dest}manifest.webmanifest" \
    --cache-control "public,max-age=300" \
    --content-type "application/manifest+json; charset=utf-8"
fi

tmpcode="$(mktemp)"
cp "$root/scripts/cloudfront-club.js" "$tmpcode"
if aws cloudfront describe-function --name "$function_name" >/dev/null 2>&1; then
  etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
  aws cloudfront update-function \
    --name "$function_name" \
    --if-match "$etag" \
    --function-config "Comment=Club page for pickleplay.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${tmpcode}" >/dev/null
else
  aws cloudfront create-function \
    --name "$function_name" \
    --function-config "Comment=Club page for pickleplay.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${tmpcode}" >/dev/null
fi
etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
aws cloudfront publish-function --name "$function_name" --if-match "$etag" >/dev/null
rm -f "$tmpcode"

aws cloudfront create-invalidation \
  --distribution-id "$distribution" \
  --paths "/sthlm-pickleball-club" "/sthlm-pickleball-club/*" >/dev/null
echo "Deployed https://pickleplay.se/sthlm-pickleball-club/"
"$root/scripts/deploy-sthlmpickleball-web.sh"
