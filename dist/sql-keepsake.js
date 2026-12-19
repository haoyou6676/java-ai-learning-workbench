import {projectHistory} from './project-history.js';
import {zipText} from './text-zip.js';
import {sqlSeed} from './programming-courses.js';
export function keepsake(lessons,courses) {
  const {rows,count,last,linked,complete}=projectHistory(lessons,courses);
  const files=[];
  rows.forEach(({id,snapshot},i)=>{ if(snapshot) files.push([`versions/${String(i+1).padStart(2,'0')}-${id}/lesson.sql`,snapshot.code]); });
  const source=last>=0?rows[last].snapshot?.code||'':'';
  files.unshift(['README.txt',`仰望星空 · 我的 SQL 图书借阅库\n${complete?'结课纪念':'阶段纪念'}\n已通过 ${count}/${rows.length} 课，从第一课连续接写 ${linked} 课。\n\n运行：用 Python 3.12+ 执行 run_library.py，脚本会在本目录生成 library.db；也可用 sqlite3 打开 library.db。\n数据库会从 seed.sql 重新建立，重复运行不会覆盖你另存的数据库。\n版本目录保留每节课通过时的完整 SQL；请先读 README 再分享，检查是否含个人信息。\n`],['lesson.sql',source],['seed.sql',sqlSeed],['run_library.py',`from pathlib import Path\nimport sqlite3\nroot=Path(__file__).parent\ndb_path=root/'library.db'\nif db_path.exists():\n    print('library.db 已存在；为避免覆盖，请先删除它再重新生成。')\n    raise SystemExit(2)\nconn=sqlite3.connect(db_path)\nconn.executescript((root/'seed.sql').read_text(encoding='utf-8'))\nsource=(root/'lesson.sql').read_text(encoding='utf-8')\nconn.executescript(source)\nfor row in conn.execute("SELECT title, price FROM books ORDER BY id"):\n    print(f'{row[0]}\\t{row[1]}')\nconn.close()\nprint('已生成', db_path.name)\n`],['学习足迹.txt',rows.map((r,i)=>`${String(i+1).padStart(2,'0')} ${lessons[i].title} ${r.status}`).join('\r\n')]);
  return {name:`仰望星空-SQL图书借阅库-${complete?'结课':'阶段'}纪念.zip`,blob:zipText(files)};
}
