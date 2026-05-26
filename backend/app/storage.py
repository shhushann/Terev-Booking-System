from __future__ import annotations

import json
import os
import tempfile
from pathlib import Path
from typing import Any

from .seed import DEMO_REQUESTS


DEFAULT_STORE_PATH = Path(__file__).resolve().parents[1] / "data" / "requests.json"
STORE_PATH = Path(os.getenv("TEREV_REQUEST_STORE", DEFAULT_STORE_PATH))


def load_requests() -> list[dict[str, Any]]:
    if not STORE_PATH.exists():
        return [request.copy() for request in DEMO_REQUESTS]

    try:
        with STORE_PATH.open("r", encoding="utf-8") as store:
            data = json.load(store)
    except (OSError, json.JSONDecodeError):
        return [request.copy() for request in DEMO_REQUESTS]

    if not isinstance(data, list):
        return [request.copy() for request in DEMO_REQUESTS]

    return [request for request in data if isinstance(request, dict)]


def save_requests(requests: list[dict[str, Any]]) -> None:
    STORE_PATH.parent.mkdir(parents=True, exist_ok=True)
    fd, temp_name = tempfile.mkstemp(
        dir=STORE_PATH.parent,
        prefix=f".{STORE_PATH.name}.",
        suffix=".tmp",
    )

    with os.fdopen(fd, "w", encoding="utf-8") as temp_file:
        json.dump(requests, temp_file, ensure_ascii=False, indent=2)
        temp_file.write("\n")

    Path(temp_name).replace(STORE_PATH)
