#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
bucket="rabbiteye-placeholder-sthlmpickleball-se"
distribution="E1IUSY736AFY49"
function_name="sthlmpickleball-club"

cd "$root"

api_url="${VITE_CASPER_API_URL:-https://api.casperplay.app}"
publish_token="${VITE_CASPER_PUBLISH_TOKEN:-sthlm-stage-dev-token}"

docker compose run --rm --no-deps \
  -e VITE_CASPER_API_URL="$api_url" \
  -e VITE_CASPER_PUBLISH_TOKEN="$publish_token" \
  club-web sh -lc "npm run build -w @sthlm/club-web"

aws s3 sync apps/club-web/dist "s3://${bucket}/" --delete \
  --cache-control "public,max-age=31536000,immutable" \
  --exclude "index.html" \
  --exclude "manifest.webmanifest" \
  --exclude "robots.txt"
aws s3 cp apps/club-web/dist/index.html "s3://${bucket}/index.html" \
  --cache-control "public,max-age=0,must-revalidate" \
  --content-type "text/html; charset=utf-8"
aws s3 cp apps/club-web/dist/manifest.webmanifest "s3://${bucket}/manifest.webmanifest" \
  --cache-control "public,max-age=300" \
  --content-type "application/manifest+json; charset=utf-8"
aws s3 cp apps/club-web/dist/robots.txt "s3://${bucket}/robots.txt" \
  --cache-control "public,max-age=300" \
  --content-type "text/plain; charset=utf-8"

tmpcode="$(mktemp)"
cp "$root/scripts/cloudfront-sthlmpickleball.js" "$tmpcode"
if aws cloudfront describe-function --name "$function_name" >/dev/null 2>&1; then
  etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
  aws cloudfront update-function \
    --name "$function_name" \
    --if-match "$etag" \
    --function-config "Comment=Club page for sthlmpickleball.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${tmpcode}" >/dev/null
else
  aws cloudfront create-function \
    --name "$function_name" \
    --function-config "Comment=Club page for sthlmpickleball.se,Runtime=cloudfront-js-2.0" \
    --function-code "fileb://${tmpcode}" >/dev/null
fi
etag="$(aws cloudfront describe-function --name "$function_name" --query ETag --output text)"
aws cloudfront publish-function --name "$function_name" --if-match "$etag" >/dev/null
rm -f "$tmpcode"

aws cloudfront create-invalidation \
  --distribution-id "$distribution" \
  --paths "/*" >/dev/null
echo "Deployed https://sthlmpickleball.se/"
