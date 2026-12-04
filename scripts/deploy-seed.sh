#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
region="eu-north-1"
account="$(aws sts get-caller-identity --query Account --output text)"
name="sthlm-seed"
role_name="sthlm-seed"
role_arn="arn:aws:iam::${account}:role/${role_name}"
src="${root}/lambda/seed"
zip="${src}/function.zip"
code="$(tr -d '[:space:]' < "${root}/.seed-code")"

if [[ ! "$code" =~ ^[0-9]{4}$ ]]; then
  echo "Seed code file must contain 4 digits" >&2
  exit 1
fi

cd "$root"
docker compose exec -T web npm install --omit=dev --prefix lambda/seed
cd "$src"
rm -f "$zip"
zip -qr "$zip" index.mjs gate.mjs package.json package-lock.json node_modules

if ! aws iam get-role --role-name "$role_name" >/dev/null 2>&1; then
  aws iam create-role \
    --role-name "$role_name" \
    --assume-role-policy-document '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"},"Action":"sts:AssumeRole"}]}' \
    >/dev/null
fi

aws iam put-role-policy \
  --role-name "$role_name" \
  --policy-name seed \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"dynamodb:GetItem\"],
        \"Resource\": \"arn:aws:dynamodb:${region}:${account}:table/events\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"logs:CreateLogGroup\", \"logs:CreateLogStream\", \"logs:PutLogEvents\"],
        \"Resource\": \"arn:aws:logs:${region}:${account}:*\"
      }
    ]
  }"

cors='{"AllowOrigins":["https://pickleplay.se","https://www.pickleplay.se","http://127.0.0.1:5173","http://localhost:5173"],"AllowMethods":["POST"],"AllowHeaders":["content-type"],"MaxAge":600}'

if aws lambda get-function --region "$region" --function-name "$name" >/dev/null 2>&1; then
  aws lambda update-function-code --region "$region" --function-name "$name" --zip-file "fileb://${zip}" >/dev/null
  aws lambda wait function-updated --region "$region" --function-name "$name"
  aws lambda update-function-configuration \
    --region "$region" \
    --function-name "$name" \
    --runtime nodejs22.x \
    --handler index.handler \
    --timeout 10 \
    --memory-size 128 \
    --environment "Variables={EVENTS_TABLE=events,SEED_CODE=${code}}" >/dev/null
else
  for _ in 1 2 3 4 5 6; do
    if aws lambda create-function \
      --region "$region" \
      --function-name "$name" \
      --runtime nodejs22.x \
      --role "$role_arn" \
      --handler index.handler \
      --timeout 10 \
      --memory-size 128 \
      --environment "Variables={EVENTS_TABLE=events,SEED_CODE=${code}}" \
      --zip-file "fileb://${zip}" >/dev/null
    then
      break
    fi
    sleep 5
  done
fi

if ! aws lambda get-function --region "$region" --function-name "$name" >/dev/null 2>&1; then
  echo "Seed function was not created" >&2
  exit 1
fi

aws lambda wait function-active --region "$region" --function-name "$name"

if aws lambda get-function-url-config --region "$region" --function-name "$name" >/dev/null 2>&1; then
  aws lambda update-function-url-config \
    --region "$region" \
    --function-name "$name" \
    --auth-type NONE \
    --cors "$cors" >/dev/null
else
  aws lambda create-function-url-config \
    --region "$region" \
    --function-name "$name" \
    --auth-type NONE \
    --cors "$cors" >/dev/null
fi

aws lambda add-permission \
  --region "$region" \
  --function-name "$name" \
  --statement-id FunctionURLAllowPublicAccess \
  --action lambda:InvokeFunctionUrl \
  --principal "*" \
  --function-url-auth-type NONE >/dev/null 2>&1 || true

aws lambda add-permission \
  --region "$region" \
  --function-name "$name" \
  --statement-id FunctionURLInvokeAllowPublic \
  --action lambda:InvokeFunction \
  --principal "*" \
  --invoked-via-function-url >/dev/null 2>&1 || true

aws lambda get-function-url-config --region "$region" --function-name "$name" --query FunctionUrl --output text
