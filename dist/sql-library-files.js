import { sqlSeed } from './programming-courses.js';
import { sqlCore } from './course-sql-core.js';
const lessons=sqlCore.flatMap(([,items])=>items);
const report=lessons.find(item=>item.title==='完成借阅分析报表');
const audit=lessons.find(item=>item.title==='事务与审计形成闭环');
const boundary=audit?.example.indexOf(' BEGIN;');
const commitStart=audit?.write[1].indexOf(' BEGIN;');
if(!(boundary>0 && commitStart>0))throw new Error('SQL project must reuse the course trigger and transaction.');
const seed=sqlSeed.replace('price INTEGER NOT NULL','price INTEGER NOT NULL CHECK(typeof(price)=\'integer\' AND price>=0)')
    .replace('student TEXT NOT NULL','student TEXT NOT NULL CHECK(length(trim(student))>0)');
export const sqlLibraryFiles={
    'schema.sql':'PRAGMA foreign_keys=ON;\nBEGIN;\n'+seed+'\n'+audit.example.slice(0,boundary)+'\nCOMMIT;\n',
    'report.sql':report.example+'\n',
    'commit-price.sql':audit.write[1].slice(commitStart+1)+'\n',
    'rollback-price.sql':audit.example.slice(boundary+1)+'\n',
    'borrow.sql':"BEGIN;\nINSERT INTO loans(id,book_id,student) VALUES(4,2,'新同学');\nCOMMIT;\nSELECT book_id,student FROM loans WHERE id=4;\n",
    'run.py':String.raw`"""A small local SQL driver; edit the .sql files to practise SQL, not Python."""
from pathlib import Path
import sqlite3
import sys


def run(connection, source):
    output, buffer = [], ""
    def execute(statement):
        cursor = connection.execute(statement)
        if cursor.description:
            output.extend("\t".join("NULL" if cell is None else str(cell) for cell in row)
                          for row in cursor)
    for character in source:
        buffer += character
        if character == ";" and sqlite3.complete_statement(buffer):
            execute(buffer)
            buffer = ""
    if buffer.strip():
        execute(buffer)  # SQLite also accepts a final statement or trailing comment.
    if connection.in_transaction:
        raise ValueError("事务尚未结束：请明确 COMMIT 或 ROLLBACK")
    return output


def main(args):
    if len(args) != 2:
        print("用法：python -X utf8 run.py --init library.db\n或：python -X utf8 run.py library.db report.sql", file=sys.stderr)
        return 2
    initialize = args[0] == "--init"
    path = Path(args[1] if initialize else args[0]).resolve()
    connection = None
    try:
        source_path = Path(__file__).with_name("schema.sql") if initialize else Path(args[1])
        source = source_path.read_text(encoding="utf-8")
        if initialize:
            with path.open("xb"):
                pass  # Exclusive creation: an existing database is never reset.
        connection = sqlite3.connect(path.as_uri() + "?mode=rw", uri=True, isolation_level=None)
        connection.execute("PRAGMA foreign_keys=ON")
        output = run(connection, source)
        if initialize:
            print("已创建：" + str(path))
        for line in output:
            print(line)
        return 0
    except (OSError, UnicodeError, ValueError, sqlite3.Error) as error:
        if connection is not None and connection.in_transaction:
            connection.rollback()
        print("执行失败：" + str(error), file=sys.stderr)
        return 1
    finally:
        if connection is not None:
            connection.close()


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
`,
    'README.md':`# 图书馆报表与事务 · SQL课程工程

对应sql-34—36，复用课堂的图书种子、报表、审计触发器与提交/回滚SQL。另在本地表中增加非负整数价格和非空借阅人约束。Python仅作为已写好的SQLite运行器，不要求先学Python。

## 依次运行
安装Python 3（内置SQLite需3.25或更新版本），在解压目录的终端执行：

python -X utf8 run.py --init library.db

python -X utf8 run.py library.db report.sql

python -X utf8 run.py library.db commit-price.sql

python -X utf8 run.py library.db rollback-price.sql

python -X utf8 run.py library.db borrow.sql

python -X utf8 run.py library.db report.sql

## 核对真实结果
初始报表四行：星空手册次数2排名1、编程起步0排名3、观测笔记1排名2、海边来信0排名3。结果按书号展示，排名按次数计算；零借阅图书也保留。
提交改价后，书2从48变50、书4从18变20，审计有两条对应记录。取消脚本只取消本次把书1改成99的操作，书1仍为32，先前已提交的两条审计仍保留，所以查询应是32和2，不是32和0。
新增借阅后，书2次数从0变1，排名也会变化。退出终端再运行report.sql仍有这次借阅，才证明使用的是文件库；网页在线练习每次重建内存种子，不保留前一次执行。

## 文件与输入边界
schema.sql只用于新库；已有文件会被拒绝，绝不先删库或清表。初始化失败时可能保留一个未完成的新文件，应自行检查或换一个新名字，不会自动删除它。
report.sql只查询；其余修改脚本用明确的BEGIN和COMMIT/ROLLBACK。每个连接在事务前打开外键；书号99的借阅不能成功，负数、非整数价格和空借阅人也不能成功。
借阅示例id=4只能新增一次，重复执行会因主键冲突失败；自行更换编号时要重新检查预期，不要为了消除错误而删除旧记录。
运行器逐条交给SQLite识别完整语句，支持触发器体里的分号和文字里的分号，最后才显示查询结果。报错时回滚仍在进行的事务；已经COMMIT的历史操作不能靠后续错误撤销。因此希望整批原子完成时，所有修改应放在同一事务里，验证完再提交。
这是本机小数据练习，不是接收陌生SQL的安全沙箱，也没有数据库账号、多人权限或防篡改审计。

## 自己完成一次验收
1. 新建库后记录初始报告；修改borrow.sql，新增另一位同学的一条借阅，手算次数和名次后再查。
2. 用数据副本把借阅书号改成99，检查外键失败后没有新增借阅；把一次事务的第二个操作故意写错，检查第一个操作也没有留在库里。
3. 在取消脚本中确认价格与审计同时恢复；改为COMMIT后两者同时存在。同价UPDATE不应增加审计。
4. 再次尝试--init已有库，确认被拒绝且数据不变；关闭进程后重新查询同一库。
5. 独立写一份只看未借出过图书的报表，再用一份有借阅和一份零借阅的数据验证。不要用WHERE把LEFT JOIN保留的零记录意外过滤掉。
`
};
