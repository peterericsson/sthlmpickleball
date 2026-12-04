import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";

const secret = new Set(["duprId", "duprRating", "duprUpdated", "fullName", "sthlm", "seed"]);
const playersTable = process.env.PLAYERS_TABLE || "players";
const eventsTable = process.env.EVENTS_TABLE || "events";
const bucket = process.env.BUCKET;
const key = process.env.DATA_KEY || "sthlm/data/events.json";
const distribution = process.env.DISTRIBUTION_ID;

const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true },
});
const s3 = new S3Client({});
const cloudfront = new CloudFrontClient({});

function visible(value) {
  if (Array.isArray(value)) return value.map(visible);
  if (!value || typeof value !== "object") return value;
  const copy = {};
  for (const [name, item] of Object.entries(value)) {
    if (secret.has(name) || item == null) continue;
    copy[name] = visible(item);
  }
  return copy;
}

async function scan(table) {
  const items = [];
  let startKey;
  do {
    const page = await dynamo.send(new ScanCommand({ TableName: table, ExclusiveStartKey: startKey }));
    items.push(...(page.Items || []));
    startKey = page.LastEvaluatedKey;
  } while (startKey);
  return items;
}

async function publish() {
  if (!bucket) throw new Error("BUCKET is not set");
  const events = (await scan(eventsTable))
    .map(visible)
    .filter((event) => Array.isArray(event.matches) && event.matches.length > 0)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: JSON.stringify(events),
      ContentType: "application/json; charset=utf-8",
      CacheControl: "public, max-age=60",
    }),
  );
  if (distribution) {
    await cloudfront.send(
      new CreateInvalidationCommand({
        DistributionId: distribution,
        InvalidationBatch: {
          CallerReference: `events-${Date.now()}`,
          Paths: { Quantity: 1, Items: [`/${key}`] },
        },
      }),
    );
  }
  return { events: events.length, bucket, key };
}

export async function handler(event = {}) {
  const action = event.action || "publish";
  if (action === "putPlayer") {
    const player = event.player;
    if (!player?.name) throw new Error("player.name is required");
    await dynamo.send(new PutCommand({ TableName: playersTable, Item: player }));
    return { ok: true, name: player.name };
  }
  if (action === "putEvent") {
    const item = event.event;
    if (!item?.league || !item?.date) throw new Error("event.league and event.date are required");
    await dynamo.send(new PutCommand({ TableName: eventsTable, Item: item }));
    return { ok: true, ...(await publish()) };
  }
  if (action === "publish") return publish();
  throw new Error(`unknown action ${action}`);
}
