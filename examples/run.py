"""Run the Actor on examples/input.json and print the first rows. Needs: pip install apify-client"""
import json
import os
from pathlib import Path

from apify_client import ApifyClient

ACTOR = "redfoxscout/ocr-pdf-image-text"

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = json.loads((Path(__file__).parent / "input.json").read_text("utf-8"))
run = client.actor(ACTOR).call(run_input=run_input)
rows = list(client.dataset(run["defaultDatasetId"]).iterate_items())
print(f"{len(rows)} rows, run {run['id']}, status {run['status']}")
print(json.dumps(rows[:3], indent=2, ensure_ascii=False))
