import { pythonCore } from './course-python-core.js';

// Reuse the taught implementation, so the delivered tool cannot silently diverge.
const lesson = pythonCore.flatMap(([,lessons])=>lessons).find(item=>item.title==='综合项目：学习记录报告');
const boundary = lesson?.example.indexOf('\ndata = ');
if (!(boundary > 0)) throw new Error('Python report example must expose its reusable function before the sample input.');
const core = lesson.example.slice(0, boundary);
export const reportFiles = {
    'report.py': core + '\n\n' + String.raw`import sys
from pathlib import Path


def main(args=None):
    args = sys.argv[1:] if args is None else args
    if len(args) > 1:
        print("用法：python -X utf8 report.py [记录文件.json]", file=sys.stderr)
        return 2
    path = Path(args[0]) if args else Path(__file__).with_name("records.json")
    try:
        # ponytail: 少量本地记录一次读入；大批数据改为分批读取并保留逐条校验。
        records = json.loads(path.read_text(encoding="utf-8"))
        lines = build_report(records)
    except (OSError, UnicodeError, ValueError) as error:
        print("输入无效：" + str(error), file=sys.stderr)
        return 1
    for line in lines:
        print(line)
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
    'records.json': JSON.stringify([{subject:'C',minutes:10},{subject:'Python',minutes:20},{subject:'C',minutes:15}],null,2)+'\n',
    'test_report.py': String.raw`import copy
import io
import json
from contextlib import redirect_stdout, redirect_stderr
from pathlib import Path
import tempfile
import unittest
from report import build_report, main


class ReportTests(unittest.TestCase):
    def test_empty_and_zero(self):
        self.assertEqual(build_report([]), [])
        self.assertEqual(build_report([{"subject": "Python", "minutes": 0}]), ["Python:0"])

    def test_sum_sort_and_preserve_input(self):
        records = [{"subject": " Python ", "minutes": 5},
                   {"subject": "C", "minutes": 10}, {"subject": "Python", "minutes": 7}]
        before = copy.deepcopy(records)
        self.assertEqual(build_report(records), ["C:10", "Python:12"])
        self.assertEqual(records, before)

    def test_invalid_records(self):
        cases = [None, {}, [None], [12], [{}], [{"subject": "C"}],
                 [{"subject": "", "minutes": 1}], [{"subject": "  ", "minutes": 1}],
                 [{"subject": 2, "minutes": 1}], [{"subject": "C", "minutes": True}],
                 [{"subject": "C", "minutes": -1}], [{"subject": "C", "minutes": 1.5}],
                 [{"subject": "C", "minutes": "5"}]]
        for records in cases:
            with self.subTest(records=records), self.assertRaises(ValueError):
                build_report(records)

    def test_real_file_and_no_partial_report(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "中文记录.json"
            text = json.dumps([{"subject": "算法", "minutes": 8}], ensure_ascii=False)
            path.write_text(text, encoding="utf-8")
            output = io.StringIO()
            with redirect_stdout(output):
                self.assertEqual(main([str(path)]), 0)
            self.assertEqual(output.getvalue(), "算法:8\n")
            self.assertEqual(path.read_text(encoding="utf-8"), text)
            path.write_text('[{"subject":"C","minutes":1},{}]', encoding="utf-8")
            output, errors = io.StringIO(), io.StringIO()
            with redirect_stdout(output), redirect_stderr(errors):
                self.assertEqual(main([str(path)]), 1)
            self.assertEqual(output.getvalue(), "")
            self.assertIn("输入无效", errors.getvalue())

    def test_read_failures_and_usage(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "records.json"
            for content in [b"[", b"\xff", b'[{"minutes":false}]']:
                path.write_bytes(content)
                output, errors = io.StringIO(), io.StringIO()
                with redirect_stdout(output), redirect_stderr(errors):
                    self.assertEqual(main([str(path)]), 1)
                self.assertEqual(path.read_bytes(), content)
                self.assertEqual(output.getvalue(), "")
            with redirect_stderr(io.StringIO()):
                self.assertEqual(main([str(Path(folder) / "missing.json")]), 1)
                self.assertEqual(main(["one", "two"]), 2)


if __name__ == "__main__":
    unittest.main()
`,
    'README.md': `# 学习记录报告 · Python 课程交付工程

对应 python-36 综合项目，统计函数与网页示例共用同一份实现。仅用 Python 标准库，无第三方依赖。

## 先运行
在解压后的目录执行：

\`python -X utf8 report.py\`

应输出 C:25、Python:20，各占一行。修改 records.json 中的分钟数，再运行核对总量是否随真实数据改变。
读取另一份记录：\`python -X utf8 report.py "你的记录.json"\`。相对路径按启动目录解释；不传参数时读取 report.py 旁的 records.json。

## 输入契约
最外层是 JSON 数组，每条是对象：subject 为非空文字，minutes 为非负整数。布尔值、数字文字、小数和负数均不作为分钟数。
主题去掉首尾空白后合并，按主题固定排序。0分钟仍应保留。任何一条记录不合法，整份报告不输出，提示输入错误并以非零状态退出；原 JSON 不会被修改。
主题请使用单行名称；输出是供人阅读的文字，不是 CSV 或其他程序的数据接口。本工具只处理能一次放进内存的小批量学习记录。

## 看懂程序
- build_report：验证并计算，返回文字列表，不读文件、不打印、不改输入。
- main：确定路径、以 UTF-8 读文件、解析 JSON、调用统计、最后统一打印。
- sys.argv[1:]：取得脚本名后面的参数；sys.exit(main()) 用返回值表示成功或失败。
- 主入口保护：直接运行时调用 main；测试 import report 时只定义函数，不启动文件读取。

## 验证与独立扩展
执行 \`python -X utf8 -m unittest -v\`：检查空数组、0分钟、合并排序、非法字段、真实文件、错误编码和原文件不变。
再把一份输入换成你自己的三天学习记录，人工加总后核对报告。独立把统计单位改成读书页数时，先写清新字段和测试，再改逻辑；不能只把屏幕上的标题改掉。
这是基础课程的小型命令行交付，不包含数据采集、网页界面或多人同步。
`
};
