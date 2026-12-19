# 仰望星空：小游戏生成与深度教学微调准备包

状态：本地数据与脚本准备，尚未训练权重，尚未替换网站的 DeepSeek 服务。

## 两个任务

| 专家 | 输入和输出 | 首次验证重点 |
|---|---|---|
| 教学小游戏生成 | 当前知识点、学生基础、教材节选 → 有操作、有因果反馈、有迁移题的结构化互动方案 | 与本节对应、规则正确、可以实际操作、操作能帮助理解 |
| 深度教学导师 | 学习目标、实际材料、作答记录 → 零基础解释、分步例题、答疑或有证据的诊断 | 通俗且准确、解释完整、引用可核对、不凭一次作答判断整体能力 |

这两个专家都属于深度学习语言模型。第一阶段选择同一个开源基座，分别训练两个独立 LoRA 适配器；不同时装载两份完整基座。候选为 [Qwen3-4B-Instruct-2507](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507)，Apache-2.0，已将具体提交号固定在 `config.json`。它是可重复试验的候选，不代表已经优于当前 DeepSeek。训练方法使用 [TRL SFTTrainer](https://huggingface.co/docs/trl/sft_trainer) 与 [PEFT LoRA](https://huggingface.co/docs/peft/quicktour)，4位量化参考 [bitsandbytes 文档](https://huggingface.co/docs/bitsandbytes/installation)。

本机检查结果：RTX 5060 Laptop，8151 MiB 总显存；检查时约5429 MiB空闲。8GB是否能完成指定上下文长度的4B微调，仍需实际测量显存、CUDA与量化内核兼容性。当前没有安装训练依赖或下载模型。学校 GPU 信息到位后再决定基座大小和上下文长度。不要把模型参数大小或训练损失当成教学效果证据。

## 训练前约定

- 产品目标是让学生理解并独立应用当前知识。小游戏在对应知识点之后出现，再接本节练习。
- `examples.json` 是12条项目自编流程示例，两种角色各6条；每种角色的训练、验证、测试各2条。所有条目明确标为 `review: demo`。它们只检验流程，不能支撑正式模型能力结论。
- 同知识点/同教材家族必须在同一个集合中，包括两种角色之间；禁止把同一例题的改写分到训练和测试两边。脚本检查家族隔离和精确重复，语义改写仍需人工审核。
- 正式条目必须保留来源、训练授权、审核状态与审核人。学生记录与教辅全文不会自动导入；只采纳有明确权限并完成必要去标识的材料。密钥、联系方式和身份信息不进入训练包。当前检测仅是辅助，不能替代审核。
- 教学目标、正确知识与因果反馈由人审核。学生点“喜欢”、通关、用时短都不是正确标签，也不是学习效果。
- 小游戏先输出受控活动方案（choice/sequence/parameter）。这个训练数据协议尚未接到网站的游戏渲染器；任意模型代码不得直接在网站主页面执行。扩大到代码生成时，另加隔离运行和可复跑的验收。

## 本地现在可运行：不需要GPU或训练库

在网站项目目录运行：

```powershell
py -3.10 training/test_pipeline.py
py -3.10 training/prepare.py --demo --out output/training-demo-20261106
py -3.10 training/train.py --role game --data output/training-demo-20261106
py -3.10 training/train.py --role tutor --data output/training-demo-20261106
```

输出包含两个角色各自的聊天格式训练、验证和独立测试集、校验清单、原始来源索引，以及留空的人工盲评表。目录是不可覆盖的快照；重做时改用新的输出目录。`train.py` 默认仅检查配置与数据，不导入训练库、下载权重或启动训练。示例数据未经正式审核时，去掉 `--demo` 的数据导出会拒绝执行。

## 服务器就绪后的训练

1. 使用独立的 Python 3.11+ 环境，根据实际 GPU 与驱动，从 [PyTorch 官方安装页](https://pytorch.org/get-started/locally/) 选择 CUDA 版本；先用真实 GPU 小运算确认支持。RTX 50 系列涉及的 CUDA/量化编译目标需核对官方支持表。
2. 在独立环境安装 `requirements.txt`。这些是本次查询到的直接依赖版本，尚未在 GPU 环境集成验证；实际验证后冻结完整环境，禁止直接安装到网站现有运行环境。
3. 用示例数据先运行最多1至5步，只检验模型载入、标签掩码、反向传播、保存和重新载入。不能用这次运行声称模型已专业化。

```bash
# 显式 --run 才会下载模型并使用GPU。请在训练环境运行。
python training/train.py --role game --data output/training-demo-20261106 \
  --run --demo --max-steps 2 --output output/models/game-smoke-001
python training/train.py --role tutor --data output/training-demo-20261106 \
  --run --demo --max-steps 2 --output output/models/tutor-smoke-001
```

4. 通过小试后，补充经过审核的正式样本，生成非演示快照，再分别训练两个适配器。真实样本数量按错误类型、学科覆盖和学习曲线决定，不承诺少量例子就覆盖全部学科。
5. 每次运行保存基座提交号、数据/配置摘要、依赖版本、GPU和训练/验证指标。仅对助手回复计算损失；训练前检查长度，过长样本拒绝静默截断。独立测试集不参与训练或调参。

## 独立评测与上线条件

先用相同测试提示分别采集“原始基座”“微调版”“现有DeepSeek”的回答，保存为每行 `{"id":"样本编号","text":"模型原始回答"}` 的JSONL。采集时只提供测试提示，不把参考答案提供给模型。两个模型文件分别按角色评测：

```bash
python training/evaluate.py --role game --data output/training-demo-20261106 --predictions output/game-predictions.jsonl
python training/evaluate.py --role tutor --data output/training-demo-20261106 --predictions output/tutor-predictions.jsonl
```

自动报告只检查覆盖范围、输出格式和小游戏必要字段，明确标记教学内容需人工审核、学习效果尚未测量。填写快照中的 `human-review.csv`，盲评知识准确性、零基础可理解性、教材依据、操作规则与迁移题；教学诊断还需核对实际作答证据。小游戏需要另外在渲染器中实际试玩，不能以JSON解析成功替代。

候选需在独立题目上稳定优于或补充现有方案，再对学生进行有对照的学习验证，包含新题应用和延迟复测。部署前还要测服务延迟、显存、失败回退和站点响应格式兼容性。所有当前报告都保持 `promotion_approved: false`；脚本不会把模型自动发布到学生网站。
