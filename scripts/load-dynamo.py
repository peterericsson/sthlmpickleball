#!/usr/bin/env python3
"""Load data/players.json and data/sundays into DynamoDB.

Tables: players (key name), events (key league + date).
Re-running replaces the same items. Seed is stored only when an event already has it.
"""

import json
import os
import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGION = "eu-north-1"
PLAYERS = ROOT / "data" / "players.json"
SUNDAYS = ROOT / "data" / "sundays"


def attr(value):
    if isinstance(value, bool):
        return {"BOOL": value}
    if isinstance(value, (int, float)):
        return {"N": format(value, "f").rstrip("0").rstrip(".") if isinstance(value, float) else str(value)}
    if isinstance(value, str):
        return {"S": value}
    if isinstance(value, list):
        return {"L": [attr(item) for item in value]}
    if isinstance(value, dict):
        return {"M": {key: attr(item) for key, item in value.items() if item is not None}}
    raise TypeError(type(value))


def item(document):
    return {key: attr(value) for key, value in document.items() if value is not None}


def aws(*args, input_json=None):
    command = ["aws", "--region", REGION, *args]
    temporary = None
    if input_json is not None:
        temporary = tempfile.NamedTemporaryFile("w", delete=False, suffix=".json")
        json.dump(input_json, temporary)
        temporary.close()
        command.extend(["--cli-input-json", f"file://{temporary.name}"])
    try:
        result = subprocess.run(command, text=True, capture_output=True, check=False)
    finally:
        if temporary is not None:
            os.unlink(temporary.name)
    if result.returncode != 0:
        raise SystemExit(result.stderr.strip() or result.stdout.strip())
    if not result.stdout.strip():
        return None
    return json.loads(result.stdout)


def ensure_table(name, attributes, keys):
    existing = aws("dynamodb", "list-tables", "--output", "json")["TableNames"]
    if name not in existing:
        aws(
            "dynamodb",
            "create-table",
            "--table-name",
            name,
            "--billing-mode",
            "PAY_PER_REQUEST",
            "--attribute-definitions",
            *attributes,
            "--key-schema",
            *keys,
            "--output",
            "json",
        )
    while True:
        status = aws("dynamodb", "describe-table", "--table-name", name, "--output", "json")["Table"]["TableStatus"]
        if status == "ACTIVE":
            return
        time.sleep(2)


def write(table, documents):
    for document in documents:
        aws("dynamodb", "put-item", "--table-name", table, "--output", "json", input_json={"Item": item(document)})


def main():
    ensure_table(
        "players",
        ["AttributeName=name,AttributeType=S"],
        ["AttributeName=name,KeyType=HASH"],
    )
    ensure_table(
        "events",
        ["AttributeName=league,AttributeType=S", "AttributeName=date,AttributeType=S"],
        ["AttributeName=league,KeyType=HASH", "AttributeName=date,KeyType=RANGE"],
    )
    players = json.loads(PLAYERS.read_text())
    events = [json.loads(path.read_text()) for path in sorted(SUNDAYS.glob("*.json"))]
    write("players", players)
    write("events", events)
    print(f"players {len(players)}")
    print(f"events {len(events)}")


if __name__ == "__main__":
    main()
