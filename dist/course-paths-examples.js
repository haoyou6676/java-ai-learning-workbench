export const workedFiles = {
  "让一次任务可以停下来再继续": [
    ["retry.py · 回执丢失后的第二次提交", `import sqlite3

# 单账号练习。两次请求使用同一个数据库，任务编号是唯一键。
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE plans (task_id TEXT PRIMARY KEY, minutes INTEGER NOT NULL)")

def save_plan(task_id, minutes):
    with db:
        db.execute(
            "INSERT INTO plans VALUES (?, ?) ON CONFLICT(task_id) DO NOTHING",
            (task_id, minutes),
        )
        saved = db.execute(
            "SELECT minutes FROM plans WHERE task_id = ?", (task_id,)
        ).fetchone()[0]
        if saved != minutes:
            raise ValueError("同一任务编号不能改成不同的计划")
        return saved

save_plan("plan-07", 20)  # 已保存，模拟客户端没拿到这次回执
print(save_plan("plan-07", 20))  # 重试读到原来的 20 分钟
print(db.execute("SELECT COUNT(*) FROM plans").fetchone()[0])  # 仍是 1 条
db.close()`],
  ],
  "让关键词和语义召回各起作用": [
    ["search.py · 观察两种问法的候选", `# 每页的索引词已人工列好，以便专门观察查找与合并的规则。
pages = {2: ["过拟合", "验证集"], 5: ["验证集", "模型选择"]}
index = {}
for page, terms in pages.items():
    for term in terms:
        index.setdefault(term, []).append(page)

print(index.get("验证集", []))  # [2, 5]
print(index.get("训练特别准、测验较差", []))  # []，原词不在索引里

# 固定一份语义检索返回值，单独验证候选合并，无需连接模型。
keyword_pages = index.get("过拟合", [])
semantic_pages = [2, 5]
candidates = list(dict.fromkeys(keyword_pages + semantic_pages))
print(candidates)  # [2, 5]，第 2 页只出现一次；支持哪条结论还要回看原文。`],
  ],
  "给工具调用加类型、权限和可重复的测试": [
    ["tool-check.py · 本地校验输入", `def find_day(day):
    days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
    if day not in days:
        raise ValueError("需要有效的星期")
    return {"day": day, "courses": []}

print(find_day("周三"))
try:
    find_day("周九")
except ValueError as error:
    print(error)`]
  ],
  "在 Dify 做批量摘要并找回失败条目": [
    ["Dify · 代码节点（参数 rows 为对象数组，输出 titles 为字符串数组）", `def main(rows: list) -> dict:
    ordered = sorted(rows, key=lambda row: row["number"])
    return {"titles": [row["title"] for row in ordered]}

# 输入 [{"number": 2, "title": "再练习"}, {"number": 1, "title": "先阅读"}]
# 输出 titles 为 ["先阅读", "再练习"]`]
  ],
  "在 n8n 跟踪每个 item 的字段与来源": [
    ["n8n · Code 节点（Run Once for All Items）", `const records = $input.all();
return records.map(({ json }) => ({
  json: { id: json.id, passed: Number(json.score) >= 60 }
}));
// 用两个已校验的数值 59 和 60 测试，输出依次是 false 和 true。`]
  ],
  "手算召回率与倒数排名，定位检索失败": [
    ["retrieval.py · 比较两次输出", `relevant = {"B", "D"}
for hits in [["A", "B", "C"], ["D", "B", "A"]]:
    recall = len(set(hits) & relevant) / len(relevant)
    rr = next((1 / rank for rank, doc in enumerate(hits, 1) if doc in relevant), 0)
    print(recall, rr)`]
  ],
  "估算量化权重、上下文和并发的内存": [
    ["memory.py · 裸权重估算", `for bits in (16, 8, 4):
    weight_bytes = 7_000_000_000 * bits / 8
    print(bits, "位:", weight_bytes / 1e9, "GB")
# 未包含上下文缓存、量化比例系数与推理缓冲区。`]
  ],
  "从 Checkpoint 到交付可复现的工作流": [
    ["文生图的最小连线 · 在节点画布核对端口", `Load Checkpoint.MODEL → KSampler.model
Load Checkpoint.CLIP → 两个 CLIP Text Encode.clip
两个编码器的 CONDITIONING → KSampler.positive / negative
Empty Latent Image.LATENT → KSampler.latent_image
KSampler.LATENT → VAE Decode.samples
Load Checkpoint.VAE → VAE Decode.vae
VAE Decode.IMAGE → Save Image.images`]
  ],
  "从 HTTP 请求追到控制器、服务和仓库": [
    ["CourseController.java · 放在已启动的 Spring Web 项目扫描包中", `import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
class CourseController {
    @GetMapping("/courses/{id}")
    ResponseEntity<String> course(@PathVariable("id") int id) {
        if (id == 7) return ResponseEntity.ok("Java");
        return ResponseEntity.notFound().build();
    }
}
// 用浏览器访问 /courses/7 与 /courses/8，对照状态码 200、404。`]
  ],
  "在小程序处理 setData 与异步生命周期": [
    ["pages/list/list.wxml", `<button wx:for="{{courses}}" wx:key="id" data-id="{{item.id}}" bindtap="selectCourse">
  {{item.name}}
</button>
<text>已选：{{selected}}</text>`],
    ["pages/list/list.js", `Page({
  data: { courses: [{ id: 7, name: "Java" }], selected: "" },
  selectCourse(event) {
    this.setData({ selected: String(event.currentTarget.dataset.id) });
  }
});`]
  ],
  "追踪 Server Component、交互和写入边界": [
    ["app/favorite.tsx · 在页面中导入此交互组件", `"use client";
import { useState } from "react";

export default function Favorite() {
  const [saved, setSaved] = useState(false);
  return <button onClick={() => setSaved(value => !value)}>
    {saved ? "已收藏" : "收藏"}
  </button>;
}
// 刷新会重置。真正跨设备保存，还要补服务端写入。`]
  ],
  "把 ArkUI 状态、列表标识和页面返回连起来": [
    ["Index.ets · ArkUI 第一代状态管理的页面示例", `@Entry
@Component
struct Index {
  @State count: number = 0

  build() {
    Column() {
      Text('已复习 ' + this.count + ' 题')
      Button('完成一题').onClick(() => { this.count += 1 })
    }
  }
}`]
  ],
  "让生成的 Excel 工作簿在软件里经得起检查": [
    ["class-report.py · 在装有 openpyxl 的空练习目录运行", `from openpyxl import Workbook

book = Workbook()
sheet = book.active
for row in [("班级", "人数"), ("一班", 12), ("二班", 18), ("三班", 15)]:
    sheet.append(row)
sheet.auto_filter.ref = "A1:B4"
sheet["D6"] = "=SUBTOTAL(109,B2:B4)"
book.save("班级人数.xlsx")   # 在 Excel 打开，筛选前后核对 D6：45 → 18`]
  ],
  "读懂 Power BI 中的筛选上下文": [
    ["Power BI · 在“新建度量值”中输入", `通过率 = DIVIDE(SUM('成绩'[通过人数]), SUM('成绩'[参考人数]))
// 表“成绩”含班级、通过人数、参考人数三列。
// 把通过率格式设为百分比，再按班级切片。`]
  ],
  "调度、探针、滚动更新与配置": [
    ["只读命令 · 在自己的练习命名空间运行", `kubectl config current-context
kubectl -n study get deployments,pods
kubectl -n study describe deployment lesson
kubectl -n study rollout status deployment/lesson --timeout=60s
# 先核对命名空间和工作负载名，观察期望副本、就绪副本及事件。`]
  ],
  "把构建、测试、审批与回滚串成流水线": [
    [".github/workflows/check.yml · 仓库含 package-lock.json 与 test 脚本", `name: check
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
      - run: npm ci
      - run: npm test`]
  ],
  "手算一次数据清洗、分类与算法评价": [
    ["baseline.py · 核对多数类基线", `labels = ["课程"] * 8 + ["紧急"] * 2
guesses = ["课程"] * len(labels)
correct = sum(a == b for a, b in zip(labels, guesses))
urgent_hits = sum(a == b == "紧急" for a, b in zip(labels, guesses))
print(correct / len(labels), urgent_hits / labels.count("紧急"))`]
  ],
  "地址规划、路由与名称解析": [
    ["subnets.py · 用标准库核对两个地址块", `from ipaddress import ip_network

for cidr in ("192.0.2.0/26", "192.0.2.64/27"):
    net = ip_network(cidr)
    usable = list(net.hosts())
    print(usable[0], usable[-1], net.broadcast_address)`]
  ],
  "逐行读懂父子进程的管道与退出": [
    ["pipe.py · 在 Linux 中观察管道读结束", `import os

read_end, write_end = os.pipe()
os.write(write_end, b"A")
os.close(write_end)
print(os.read(read_end, 16))  # b'A'
print(os.read(read_end, 16))  # b'' 表示写端全部关闭
os.close(read_end)`]
  ],
  "手算梯度、训练误差和正则化的第一步": [
    ["step.py · 手算后再核对", `w = 1.0
for _ in range(2):
    w -= 0.1 * 2 * (w - 3)
    print(round(w, 2), round((w - 3) ** 2, 4))`]
  ],
  "给分类器选对验收指标": [
    ["metrics.py · 读混淆矩阵", `tp, fp, fn = 8, 4, 2
print("精确率", round(tp / (tp + fp), 3))
print("召回率", round(tp / (tp + fn), 3))`]
  ],
  "在虚拟机规划持久化存储": [
    ["Linux · 仅读取实际状态", `lsblk -f
findmnt
df -h
# 依次核对“设备与文件系统”“挂载关系”“已挂载容量”。`]
  ],
  "做一份可复核的测验蓝图": [
    ["item.py · 小样本题目复盘", `high, low, n = 8, 3, 10
print("两组合并通过率", (high + low) / (2 * n))
print("高低组差", high / n - low / n)`]
  ],
  "计算变化差、报告不确定性与失访": [
    ["effect.py · 两组变化差", `a_before, a_after = 60, 76
b_before, b_after = 62, 70
print((a_after - a_before) - (b_after - b_before))`]
  ],
  "从量尺、反向题到缺失值计分": [
    ["scoring.py · 对照计分键", `raw = [4, 2, 5]
scored = [raw[0], 6 - raw[1], raw[2]]
print(scored, sum(scored), round(sum(scored) / len(scored), 2))`]
  ],
};
