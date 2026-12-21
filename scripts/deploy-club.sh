#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
bucket="rabbiteye-placeholder-pickleplay-se"
distribution="E1USNBQCCFMCP2"
function_name="pickleplay-club"
account="$(aws sts get-caller-identity --query Account --output text)"
function_arn="arn:aws:cloudfront::${account}:function/${function_name}"
dest="s3://${bucket}/sthlm-pickleball-club/legacy/"

if [[ "$dest" != "s3://${bucket}/sthlm-pickleball-club/legacy/" ]]; then
  echo "Refusing to upload the club page outside its own prefix" >&2
  exit 1
fi

cd "$root"

tmp_src="$(mktemp -d)"
trap 'rm -rf "$tmp_src"' EXIT
cp -R apps/club/. "$tmp_src/"
python3 - "$tmp_src" <<'LEGACY_PY'
import pathlib
import sys

root = pathlib.Path(sys.argv[1])
for name in ("index.html", "app.js", "manifest.webmanifest"):
    path = root / name
    if not path.exists():
        continue
    text = path.read_text()
    text = text.replace('"/sthlm-pickleball-club"', "__CLUB_LEGACY__")
    text = text.replace("/sthlm-pickleball-club/", "/sthlm-pickleball-club/legacy/")
    text = text.replace("__CLUB_LEGACY__", '"/sthlm-pickleball-club/legacy"')
    path.write_text(text)
LEGACY_PY

aws s3 cp ${tmp_src}/index.html "${dest}index.html" \
  --cache-control "public,max-age=60" \
  --content-type "text/html; charset=utf-8"
aws s3 cp ${tmp_src}/app.js "${dest}app.js" \
  --cache-control "public,max-age=60" \
  --content-type "text/javascript; charset=utf-8"
aws s3 cp ${tmp_src}/rank.js "${dest}rank.js" \
  --cache-control "public,max-age=60" \
  --content-type "text/javascript; charset=utf-8"
aws s3 cp ${tmp_src}/brand.svg "${dest}brand.svg" \
  --cache-control "public,max-age=300" \
  --content-type "image/svg+xml"
aws s3 cp ${tmp_src}/mark.svg "${dest}mark.svg" \
  --cache-control "public,max-age=300" \
  --content-type "image/svg+xml"
aws s3 cp ${tmp_src}/logo.png "${dest}logo.png" \
  --cache-control "public,max-age=300" \
  --content-type "image/png"
aws s3 cp ${tmp_src}/icon-192.png "${dest}icon-192.png" \
  --cache-control "public,max-age=300" \
  --content-type "image/png"
aws s3 cp ${tmp_src}/icon-512.png "${dest}icon-512.png" \
  --cache-control "public,max-age=300" \
  --content-type "image/png"
aws s3 cp ${tmp_src}/icon-maskable-512.png "${dest}icon-maskable-512.png" \
  --cache-control "public,max-age=300" \
  --content-type "image/png"
aws s3 cp ${tmp_src}/manifest.webmanifest "${dest}manifest.webmanifest" \
  --cache-control "public,max-age=300" \
  --content-type "application/manifest+json; charset=utf-8"
for image in tournament-2027-01-02.jpg tournament-2027-01-09.jpg red-doubles.jpg; do
  aws s3 cp "${tmp_src}/${image}" "${dest}${image}" \
    --cache-control "public,max-age=300" \
    --content-type "image/jpeg"
done
aws s3 cp ${tmp_src}/feature.jpg "${dest}feature.jpg" \
  --cache-control "public,max-age=300" \
  --content-type "image/jpeg"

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

tmp="$(mktemp)"
aws cloudfront get-distribution-config --id "$distribution" >"$tmp"
etag="$(python3 - "$tmp" "$function_arn" <<'PY'
import json
import sys

path, club_arn = sys.argv[1:]
data = json.load(open(path))
config = data["DistributionConfig"]
cache = config.get("CacheBehaviors") or {"Quantity": 0, "Items": []}
items = list(cache.get("Items") or [])
pattern = "/sthlm-pickleball-club*"
wanted = {
    "Quantity": 1,
    "Items": [{"FunctionARN": club_arn, "EventType": "viewer-request"}],
}
current = next((item for item in items if item.get("PathPattern") == pattern), None)
if current and current.get("FunctionAssociations") == wanted:
    raise SystemExit(0)
behavior = json.loads(json.dumps(config["DefaultCacheBehavior"]))
behavior["PathPattern"] = pattern
behavior["FunctionAssociations"] = wanted
items = [item for item in items if item.get("PathPattern") != pattern]
items.insert(0, behavior)
config["CacheBehaviors"] = {"Quantity": len(items), "Items": items}
json.dump(config, open(path + ".config", "w"))
print(data["ETag"])
PY
)"
if [[ -f "${tmp}.config" ]]; then
  aws cloudfront update-distribution \
    --id "$distribution" \
    --if-match "$etag" \
    --distribution-config "file://${tmp}.config" >/dev/null
  aws cloudfront wait distribution-deployed --id "$distribution"
fi
rm -f "$tmp" "${tmp}.config"

aws cloudfront create-invalidation \
  --distribution-id "$distribution" \
  --paths "/sthlm-pickleball-club/legacy" "/sthlm-pickleball-club/legacy/*" >/dev/null
echo "Deployed https://pickleplay.se/sthlm-pickleball-club/legacy/"
