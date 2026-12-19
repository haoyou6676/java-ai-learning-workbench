"""Validate original/authorized examples and prepare two isolated fine-tuning datasets. Stdlib only."""
import argparse
import csv
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SPLITS = ("train", "validation", "test")


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def digest(value):
    return hashlib.sha256(canonical(value).encode()).hexdigest()


def validate_game(value, knowledge_point):
    required = {"schema", "knowledgePoint", "objective", "type", "actions", "challenge", "feedback", "transfer"}
    if not isinstance(value, dict) or set(value) != required:
        raise ValueError("Game must have exactly the learning-game-v1 fields")
    if value["schema"] != "learning-game-v1" or value["knowledgePoint"] != knowledge_point:
        raise ValueError("Game knowledge point/schema mismatch")
    if value["type"] not in ("choice", "sequence", "parameter"):
        raise ValueError("Unsupported interaction type")
    if not isinstance(value["actions"], list) or not 1 <= len(value["actions"]) <= 8:
        raise ValueError("Game needs 1..8 student actions")
    if any(not isinstance(item, str) or not item.strip() for item in value["actions"]):
        raise ValueError("Actions must be plain text")
    for field in ("objective", "challenge"):
        if not isinstance(value[field], str) or not value[field].strip():
            raise ValueError("Game missing " + field)
    for field in ("feedback", "transfer"):
        keys = {"correct", "incorrect", "why"} if field == "feedback" else {"question", "answer"}
        if not isinstance(value[field], dict) or set(value[field]) != keys or any(not isinstance(v, str) or not v.strip() for v in value[field].values()):
            raise ValueError("Incomplete " + field)
    if len(value["feedback"]["why"]) < 15:
        raise ValueError("Feedback must explain the underlying knowledge")


def validate_rows(rows, allow_demo=False):
    if not isinstance(rows, list) or not rows:
        raise ValueError("Expected a non-empty JSON array")
    ids, families, questions = set(), {}, {}
    for row in rows:
        if not isinstance(row, dict) or set(row) != {"id", "role", "family", "split", "input", "reference", "provenance"}:
            raise ValueError("Unexpected sample fields")
        if not isinstance(row["id"], str) or not re.fullmatch(r"[a-z0-9-]{3,80}", row["id"]) or row["id"] in ids:
            raise ValueError("Invalid/duplicate sample ID")
        ids.add(row["id"])
        if row["role"] not in ("game", "tutor") or row["split"] not in SPLITS:
            raise ValueError("Invalid role/split")
        if not isinstance(row["family"], str) or not row["family"].strip():
            raise ValueError("Missing concept/textbook family")
        prior = families.setdefault(row["family"], row["split"])
        if prior != row["split"]:
            raise ValueError("Concept/textbook family leaks between splits: " + row["family"])
        source = row["provenance"]
        if not isinstance(source, dict) or source.get("training_allowed") is not True or not isinstance(source.get("source"), str) or not source["source"].strip():
            raise ValueError("Missing training authorization/source: " + row["id"])
        if source.get("review") == "demo":
            if not allow_demo:
                raise ValueError("Demo examples are not approved training data; use --demo for pipeline checks")
        elif source.get("review") != "approved" or not isinstance(source.get("reviewer"), str) or not source["reviewer"].strip():
            raise ValueError("Sample needs a named content reviewer")
        if not isinstance(row["input"], dict) or not isinstance(row["input"].get("knowledgePoint"), str) or not row["input"].get("request"):
            raise ValueError("Missing current knowledge point/request")
        # This catches exact duplicates, not semantic paraphrases: family review remains necessary.
        fingerprint = digest({k: v for k, v in row["input"].items() if k not in ("task",)})
        if questions.setdefault(fingerprint, row["split"]) != row["split"]:
            raise ValueError("Repeated question across splits")
        text = canonical(row)
        if re.search(r"\bsk-[A-Za-z0-9_-]{16,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\b1[3-9]\d{9}\b", text):
            raise ValueError("Possible secret/contact information; review and remove before export")
        if row["role"] == "game":
            validate_game(row["reference"], row["input"]["knowledgePoint"])
        elif not isinstance(row["reference"], str) or len(row["reference"].strip()) < 40:
            raise ValueError("Tutor reference must contain a substantive explanation")
    for role in ("game", "tutor"):
        for split in SPLITS:
            if not any(r["role"] == role and r["split"] == split for r in rows):
                raise ValueError(f"Missing {role}/{split}")
    return rows


def prepare(source, destination, allow_demo=False):
    rows = validate_rows(json.loads(Path(source).read_text(encoding="utf-8")), allow_demo)
    config = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
    destination = Path(destination)
    # Immutable snapshots: an interrupted write cannot silently become an accepted dataset.
    destination.mkdir(parents=True, exist_ok=False)
    files, counts = {}, {}
    for role in ("game", "tutor"):
        folder = destination / role
        folder.mkdir()
        for split in SPLITS:
            selected = sorted((r for r in rows if r["role"] == role and r["split"] == split), key=lambda r: r["id"])
            examples = []
            for row in selected:
                completion = canonical(row["reference"]) if role == "game" else row["reference"]
                examples.append({"prompt": [{"role": "system", "content": config["roles"][role]}, {"role": "user", "content": canonical(row["input"])}], "completion": [{"role": "assistant", "content": completion}]})
            relative = f"{role}/{split}.jsonl"
            content = "".join(canonical(item) + "\n" for item in examples)
            (destination / relative).write_bytes(content.encode("utf-8"))
            files[relative] = hashlib.sha256(content.encode()).hexdigest()
            counts[relative] = len(examples)
        with (folder / "human-review.csv").open("w", encoding="utf-8-sig", newline="") as handle:
            writer = csv.writer(handle)
            writer.writerow(["sample_id", "blind_model_label", "knowledge_correct", "clear_for_novice", "aligned_to_lesson", "interactive_playtest", "transfer_check", "reviewer", "notes"])
            for row in rows:
                if row["role"] == role and row["split"] == "test":
                    writer.writerow([row["id"]] + [""] * 8)
    (destination / "reference.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")
    manifest = {"schema": 1, "source_sha256": digest(rows), "config_sha256": digest(config), "demo_only": any(r["provenance"]["review"] == "demo" for r in rows), "counts": counts, "files": files, "promotion_approved": False}
    (destination / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=ROOT / "examples.json")
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--demo", action="store_true")
    args = parser.parse_args()
    try:
        print(json.dumps(prepare(args.source, args.out, args.demo), ensure_ascii=False, indent=2))
    except (ValueError, OSError) as error:
        parser.exit(2, str(error) + "\n")
