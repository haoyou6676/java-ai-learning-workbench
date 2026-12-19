"""Check independently produced test outputs. Format checks do not establish teaching quality."""
import argparse
import json
from pathlib import Path
from prepare import validate_game
from train import inspect


def evaluate(reference, predictions, role):
    expected = {row["id"]: row for row in reference if row["role"] == role and row["split"] == "test"}
    actual = {}
    for row in predictions:
        if set(row) != {"id", "text"} or row["id"] in actual or row["id"] not in expected or not isinstance(row["text"], str):
            raise ValueError("Unknown/duplicate prediction ID or invalid fields")
        actual[row["id"]] = row["text"]
    if set(expected) != set(actual) or not expected:
        raise ValueError("Predictions must cover exactly this role's independent test set")
    checks = []
    for key, target in expected.items():
        error = None
        try:
            if role == "game":
                validate_game(json.loads(actual[key]), target["input"]["knowledgePoint"])
            elif not actual[key].strip():
                raise ValueError("Empty tutor response")
        except (ValueError, TypeError) as failure:
            error = type(failure).__name__
        checks.append({"id": key, "format_valid": error is None, "error": error})
    return {"role": role, "checks": checks, "format_valid_count": sum(item["format_valid"] for item in checks), "total": len(checks), "content_quality": "requires_blind_human_review", "learning_effectiveness": "not_measured", "promotion_approved": False}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--predictions", type=Path, required=True)
    parser.add_argument("--role", choices=("game", "tutor"), required=True)
    args = parser.parse_args()
    try:
        inspect(args.data, args.role)
        reference = json.loads((args.data / "reference.json").read_text(encoding="utf-8"))
        predictions = [json.loads(line) for line in args.predictions.read_text(encoding="utf-8").splitlines() if line]
        print(json.dumps(evaluate(reference, predictions, args.role), ensure_ascii=False, indent=2))
    except (ValueError, OSError) as error:
        parser.exit(2, str(error) + "\n")
