import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";
import { codesMatch, publicSeed } from "./gate.mjs";

const eventsTable = process.env.EVENTS_TABLE || "events";
const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({}));

function respond(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
    },
    body: body == null ? "" : JSON.stringify(body),
  };
}

function readBody(event) {
  if (!event.body) return {};
  const raw = event.isBase64Encoded ? Buffer.from(event.body, "base64").toString("utf8") : event.body;
  return JSON.parse(raw);
}

export async function handler(event = {}) {
  const method = event.requestContext?.http?.method || "POST";
  if (method === "OPTIONS") return respond(204, null);
  if (method !== "POST") return respond(405, { error: "method" });

  let body;
  try {
    body = readBody(event);
  } catch {
    return respond(400, { error: "body" });
  }

  if (!codesMatch(body.code, process.env.SEED_CODE || "")) return respond(401, { error: "code" });

  const date = String(body.date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return respond(404, { error: "missing" });

  const found = await dynamo.send(
    new GetCommand({ TableName: eventsTable, Key: { league: "red", date } }),
  );
  const view = publicSeed(found.Item);
  if (!view) return respond(404, { error: "missing" });
  return respond(200, view);
}
