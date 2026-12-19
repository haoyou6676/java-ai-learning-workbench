"""Default: inspect a dataset without downloads. --run explicitly starts a separate LoRA adapter."""
import argparse
import hashlib
import importlib.metadata
import json
import random
import sys
from pathlib import Path
from prepare import ROOT, canonical, digest, validate_rows


def inspect(data, role):
    config = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
    manifest = json.loads((data / "manifest.json").read_text(encoding="utf-8"))
    if manifest.get("schema") != 1 or manifest.get("config_sha256") != digest(config):
        raise ValueError("Dataset/config changed; prepare a new snapshot")
    reference = json.loads((data / "reference.json").read_text(encoding="utf-8"))
    if not isinstance(manifest.get("demo_only"), bool) or digest(reference) != manifest.get("source_sha256"):
        raise ValueError("Reference snapshot/approval flag changed")
    validate_rows(reference, allow_demo=manifest["demo_only"])
    if manifest["demo_only"] != any(row["provenance"]["review"] == "demo" for row in reference):
        raise ValueError("Demo flag is inconsistent with source review status")
    for split in ("train", "validation", "test"):
        relative = f"{role}/{split}.jsonl"
        if hashlib.sha256((data / relative).read_bytes()).hexdigest() != manifest["files"][relative]:
            raise ValueError("Dataset snapshot checksum failed: " + relative)
    return config, manifest


def run(args, config, manifest):
    if args.max_steps != -1 and args.max_steps < 1:
        raise ValueError("max-steps must be -1 or a positive integer")
    if sys.version_info < (3, 11):
        raise ValueError("GPU training dependencies require Python 3.11+. Dry runs work on Python 3.10.")
    if manifest["demo_only"] and (not args.demo or not 1 <= args.max_steps <= 5):
        raise ValueError("Demo data only permits an explicit --demo --max-steps 1..5 smoke run")
    if args.output is None or args.output.exists():
        raise ValueError("Choose a new --output directory for each adapter run")
    import torch
    from datasets import Dataset
    from peft import LoraConfig, prepare_model_for_kbit_training
    from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig, set_seed
    from trl import SFTConfig, SFTTrainer

    if not torch.cuda.is_available():
        raise ValueError("No working CUDA PyTorch. Install a matching GPU build before downloading model weights.")
    # Exercise an actual GPU kernel; nvidia-smi alone does not prove this PyTorch build supports the GPU.
    torch.ones(2, device="cuda").sum().item()
    set_seed(config["seed"])
    random.seed(config["seed"])
    tokenizer = AutoTokenizer.from_pretrained(config["base_model"], revision=config["revision"], trust_remote_code=False)
    datasets = {}
    for split in ("train", "validation"):
        items = [json.loads(line) for line in (args.data / args.role / f"{split}.jsonl").read_text(encoding="utf-8").splitlines() if line]
        for item in items:
            tokens = tokenizer.apply_chat_template(item["prompt"] + item["completion"], tokenize=True, add_generation_prompt=False)
            if len(tokens) > config["max_length"]:
                raise ValueError("Sample exceeds max_length; shorten/split it explicitly rather than silently truncating the answer")
        datasets[split] = Dataset.from_list(items)
    dtype = torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16
    model = AutoModelForCausalLM.from_pretrained(config["base_model"], revision=config["revision"], trust_remote_code=False, device_map={"": 0}, torch_dtype=dtype, attn_implementation="sdpa", quantization_config=BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_use_double_quant=True, bnb_4bit_compute_dtype=dtype))
    model.config.use_cache = False
    model = prepare_model_for_kbit_training(model, use_gradient_checkpointing=True)
    trainer = SFTTrainer(model=model, processing_class=tokenizer, train_dataset=datasets["train"], eval_dataset=datasets["validation"], peft_config=LoraConfig(r=config["lora_rank"], lora_alpha=config["lora_rank"] * 2, target_modules="all-linear", lora_dropout=0.05, bias="none", task_type="CAUSAL_LM"), args=SFTConfig(output_dir=str(args.output), seed=config["seed"], max_length=config["max_length"], packing=False, completion_only_loss=True, per_device_train_batch_size=1, per_device_eval_batch_size=1, gradient_accumulation_steps=config["gradient_accumulation_steps"], gradient_checkpointing=True, learning_rate=config["learning_rate"], num_train_epochs=config["epochs"], max_steps=args.max_steps, bf16=dtype == torch.bfloat16, fp16=dtype == torch.float16, report_to="none", save_strategy="no", logging_steps=1, eos_token="<|im_end|>"))
    result = trainer.train()
    metrics = trainer.evaluate()  # Validation only; the independent test set is never used for training/model selection.
    trainer.save_model(str(args.output))
    tokenizer.save_pretrained(str(args.output))
    versions = {name: importlib.metadata.version(name) for name in ("torch", "transformers", "trl", "peft", "bitsandbytes", "datasets", "accelerate")}
    report = {"status": "completed_smoke" if manifest["demo_only"] else "completed_training", "role": args.role, "base_model": config["base_model"], "revision": config["revision"], "dataset_sha256": manifest["source_sha256"], "config_sha256": digest(config), "versions": versions, "gpu": torch.cuda.get_device_name(0), "training_metrics": result.metrics, "validation_metrics": metrics, "promotion_approved": False}
    (args.output / "training-run.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(canonical(report))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--role", choices=("game", "tutor"), required=True)
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--run", action="store_true")
    parser.add_argument("--demo", action="store_true")
    parser.add_argument("--max-steps", type=int, default=-1)
    args = parser.parse_args()
    try:
        config, manifest = inspect(args.data, args.role)
        if args.run:
            run(args, config, manifest)
        else:
            print(json.dumps({"status": "dry_run_only", "role": args.role, "model": config["base_model"], "revision": config["revision"], "demo_only": manifest["demo_only"], "counts": manifest["counts"], "max_length": config["max_length"], "quantization": "NF4 QLoRA", "downloads_started": False, "weights_trained": False}, ensure_ascii=False, indent=2))
    except (ValueError, OSError, ImportError) as error:
        parser.exit(2, str(error) + "\n")
