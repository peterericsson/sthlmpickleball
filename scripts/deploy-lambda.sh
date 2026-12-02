#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
region="eu-north-1"
account="$(aws sts get-caller-identity --query Account --output text)"
name="sthlm-publish"
role_name="sthlm-publish"
role_arn="arn:aws:iam::${account}:role/${role_name}"
bucket="rabbiteye-placeholder-pickleplay-se"
distribution="E1USNBQCCFMCP2"
src="${root}/lambda/publish"
zip="${src}/function.zip"

cd "$root"
docker compose exec -T web npm install --omit=dev --prefix lambda/publish
cd "$src"
rm -f "$zip"
zip -qr "$zip" index.mjs package.json package-lock.json node_modules

if ! aws iam get-role --role-name "$role_name" >/dev/null 2>&1; then
  aws iam create-role \
    --role-name "$role_name" \
    --assume-role-policy-document '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"lambda.amazonaws.com"},"Action":"sts:AssumeRole"}]}' \
    >/dev/null
fi

aws iam put-role-policy \
  --role-name "$role_name" \
  --policy-name publish \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"dynamodb:GetItem\", \"dynamodb:PutItem\", \"dynamodb:Scan\", \"dynamodb:Query\"],
        \"Resource\": [
          \"arn:aws:dynamodb:${region}:${account}:table/players\",
          \"arn:aws:dynamodb:${region}:${account}:table/events\"
        ]
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"s3:PutObject\"],
        \"Resource\": \"arn:aws:s3:::${bucket}/sthlm/data/*\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"cloudfront:CreateInvalidation\"],
        \"Resource\": \"arn:aws:cloudfront::${account}:distribution/${distribution}\"
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"logs:CreateLogGroup\", \"logs:CreateLogStream\", \"logs:PutLogEvents\"],
        \"Resource\": \"arn:aws:logs:${region}:${account}:*\"
      }
    ]
  }"

env_json="Variables={PLAYERS_TABLE=players,EVENTS_TABLE=events,BUCKET=${bucket},DATA_KEY=sthlm/data/events.json,DISTRIBUTION_ID=${distribution}}"

if aws lambda get-function --region "$region" --function-name "$name" >/dev/null 2>&1; then
  aws lambda update-function-code --region "$region" --function-name "$name" --zip-file "fileb://${zip}" >/dev/null
  aws lambda wait function-updated --region "$region" --function-name "$name"
  aws lambda update-function-configuration \
    --region "$region" \
    --function-name "$name" \
    --runtime nodejs22.x \
    --handler index.handler \
    --timeout 30 \
    --memory-size 256 \
    --environment "$env_json" >/dev/null
else
  for _ in 1 2 3 4 5 6; do
    if aws lambda create-function \
      --region "$region" \
      --function-name "$name" \
      --runtime nodejs22.x \
      --role "$role_arn" \
      --handler index.handler \
      --timeout 30 \
      --memory-size 256 \
      --environment "$env_json" \
      --zip-file "fileb://${zip}" >/dev/null
    then
      break
    fi
    sleep 5
  done
fi

aws lambda wait function-active --region "$region" --function-name "$name"
echo "Lambda ${name} is ready"
