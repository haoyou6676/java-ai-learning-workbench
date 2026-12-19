"""Run with Python 3.10+; no ML libraries, credentials, GPU or downloads needed."""
import copy
import json
import tempfile
from pathlib import Path
from prepare import ROOT, prepare, validate_rows
from train import inspect
from evaluate import evaluate

rows = json.loads((ROOT / "examples.json").read_text(encoding="utf-8"))


def rejected(value, **options):
    try:
        validate_rows(value, **options)
    except ValueError:
        return
    raise AssertionError("Invalid data accepted")


rejected(rows)
validate_rows(rows, allow_demo=True)
bad = copy.deepcopy(rows)
bad[1]["split"] = "test"
rejected(bad, allow_demo=True)
bad = copy.deepcopy(rows)
bad[0]["provenance"]["training_allowed"] = False
rejected(bad, allow_demo=True)
bad = copy.deepcopy(rows)
bad[0]["reference"]["script"] = "arbitrary execution"
rejected(bad, allow_demo=True)
bad = copy.deepcopy(rows)
bad[0]["input"]["request"] = "email sample@example.com"
rejected(bad, allow_demo=True)
with tempfile.TemporaryDirectory() as directory:
    destination = Path(directory) / "snapshot"
    manifest = prepare(ROOT / "examples.json", destination, allow_demo=True)
    assert manifest["demo_only"] and not manifest["promotion_approved"]
    try:
        prepare(ROOT / "examples.json", destination, allow_demo=True)
    except FileExistsError:
        pass
    else:
        raise AssertionError("Existing snapshot overwritten")
    for role in ("game", "tutor"):
        inspect(destination, role)
        predictions = [{"id": r["id"], "text": json.dumps(r["reference"], ensure_ascii=False) if role == "game" else r["reference"]} for r in rows if r["role"] == role and r["split"] == "test"]
        report = evaluate(rows, predictions, role)
        assert report["format_valid_count"] == report["total"] and not report["promotion_approved"]
        predictions[0]["text"] = ""
        assert evaluate(rows, predictions, role)["format_valid_count"] < report["total"]
    changed = dict(manifest, demo_only=False)
    (destination / "manifest.json").write_text(json.dumps(changed), encoding="utf-8")
    try:
        inspect(destination, "game")
    except ValueError:
        pass
    else:
        raise AssertionError("Demo data promoted by changing one manifest flag")
    (destination / "manifest.json").write_text(json.dumps(manifest), encoding="utf-8")
    (destination / "game/train.jsonl").write_text("tampered", encoding="utf-8")
    try:
        inspect(destination, "game")
    except ValueError:
        pass
    else:
        raise AssertionError("Tampered snapshot accepted")
print("Passed: split isolation, authorization, demo-only gate, output contract, immutable snapshot, tamper detection and honest evaluation reports. No model was trained.")
