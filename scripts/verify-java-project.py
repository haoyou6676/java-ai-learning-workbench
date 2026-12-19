"""Build (--build) and independently exercise the Java course's actual download.

Usage: python scripts/verify-java-project.py <JDK-bin> [--build] [--report path.json]
"""
import argparse
import json
import os
from pathlib import Path
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument('bin', type=Path)
cli.add_argument('--build', action='store_true')
cli.add_argument('--report', type=Path, help='Optional report; otherwise print the results only')
args = cli.parse_args()
JAVA = args.bin.resolve()
SUFFIX = '.exe' if os.name == 'nt' else ''


def node_json(source):
    return json.loads(subprocess.check_output(
        ['node', '--input-type=module', '-e', source], cwd=ROOT, encoding='utf-8'))


files = node_json('import {projectFiles} from "./dist/java-project-files.js"; console.log(JSON.stringify(projectFiles));')
archive = ROOT / 'dist/java-task-project.zip'
if args.build:
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
        for name, content in files.items():
            bundle.writestr(zipfile.ZipInfo(name), content.encode('utf-8'), zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(archive) as bundle:
    assert set(bundle.namelist()) == set(files), 'Download must contain exactly the documented files'
    for name, content in files.items():
        assert bundle.read(name).decode('utf-8') == content, f'Stale download: {name}'


def compile_java(folder, names):
    result = subprocess.run([str(JAVA / ('javac' + SUFFIX)), '-encoding', 'UTF-8',
                             '--release', '17', *names], cwd=folder,
                            capture_output=True, encoding='utf-8', errors='replace', timeout=30)
    return result


def run_java(folder, *args, input_text=''):
    return subprocess.run([str(JAVA / ('java' + SUFFIX)), '-Dfile.encoding=UTF-8',
                           '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8',
                           '-Djava.io.tmpdir=' + str(folder), 'Main', *map(str, args)],
                          input=input_text, cwd=folder, capture_output=True,
                          encoding='utf-8', timeout=10)


checks = []
with tempfile.TemporaryDirectory(prefix='java-project-', dir=os.environ.get('TEMP')) as scratch:
    folder = Path(scratch)
    with zipfile.ZipFile(archive) as bundle:
        bundle.extractall(folder)  # Exact five trusted names were checked above.
    compiled = compile_java(folder, [name for name in files if name.endswith('.java')])
    assert compiled.returncode == 0, compiled.stderr
    data = folder / 'tasks.tsv'
    run = run_java(folder, data, input_text='add 阅读 集合\nadd\ndone abc\ndone 77\nunknown\nrename 1\nadd 写文件\ndone 1\ndone 1\nrename\t2\t复习 错题\nlist\nstats\nquit\n')
    assert run.returncode == 0 and not run.stderr, (run.stdout, run.stderr)
    assert run.stdout.count('输入有误：') == 5, run.stdout
    assert '1 [x] 阅读 集合\n2 [ ] 复习 错题\n完成：1/2\n' in run.stdout, run.stdout
    assert data.read_text(encoding='utf-8') == 'STAR-TASKS\t1\t3\n1\ttrue\t阅读 集合\n2\tfalse\t复习 错题\n'
    checks.append('mixed valid/invalid commands, tab separators, Unicode and idempotent completion')

    before = data.read_bytes()
    queried = run_java(folder, data, input_text='\nlist\nstats\n')  # EOF instead of quit.
    assert queried.returncode == 0 and '完成：1/2' in queried.stdout
    assert data.read_bytes() == before and '已保存' not in queried.stdout
    restarted = run_java(folder, data, input_text='remove 1\nquit\n')
    assert restarted.returncode == 0, restarted.stderr
    restarted = run_java(folder, data, input_text='add 验收重启\nlist\nremove 2\nremove 3\nquit\n')
    assert restarted.returncode == 0 and '3 [ ] 验收重启' in restarted.stdout
    restarted = run_java(folder, data, input_text='list\nadd 重启后新任务\nlist\nquit\n')
    assert restarted.returncode == 0 and '暂无任务' in restarted.stdout and '4 [ ] 重启后新任务' in restarted.stdout
    checks.append('separate process restart, read-only queries, EOF, deletion and no ID reuse after emptying')

    for bad in ['', 'WRONG\t1\t2\n', 'STAR-TASKS\t1\t0\n',
                'STAR-TASKS\t2\t2\n', 'STAR-TASKS\t1\t2\n1\tmaybe\t标题\n',
                'STAR-TASKS\t1\t2\n1\tfalse\t甲\n1\ttrue\t乙\n',
                'STAR-TASKS\t1\t2\n2\tfalse\t甲\n',
                'STAR-TASKS\t1\t2\n1\tfalse\t\n',
                'STAR-TASKS\t1\t2\n1\tfalse\t甲\t乙\n',
                'STAR-TASKS\t1\t2\n0\tfalse\t甲\n']:
        data.write_text(bad, encoding='utf-8')
        original = data.read_bytes()
        rejected = run_java(folder, data, input_text='add 不得写入\nquit\n')
        assert rejected.returncode == 1 and '数据文件损坏' in rejected.stderr, (bad, rejected.stdout, rejected.stderr)
        assert data.read_bytes() == original and '已保存' not in rejected.stdout
    checks.append('10 corrupt-file cases rejected without modifying original bytes')

    missing_parent = folder / 'not-created' / 'tasks.tsv'
    failed = run_java(folder, missing_parent, input_text='add 保存会失败\nlist\nquit\n')
    assert failed.returncode == 1 and '程序已停止' in failed.stderr
    assert '已保存' not in failed.stdout and not missing_parent.exists()
    assert not list(folder.glob('.star-tasks-*.tmp'))
    checks.append('save failure stops with no false success and no orphan temporary file')

    for invalid, where in [
        ('STAR-TASKS\t1\t2147483648\n', 1),
        ('STAR-TASKS\t1\t3\n1\ttrue\t甲\nx\tfalse\t乙\n', 3),
        ('STAR-TASKS\t1\t3\n1\tfalse\t合法\n2\tfalse\t   \n', 3),
        ('STAR-TASKS\t1\t3\n1\tfalse\t合法\n2\tTRUE\t乙\n', 3),
        ('STAR-TASKS\t1\t3\n1\tfalse\t合法\n1\tfalse\t' + 'x'*81 + '\n', 3),
        ('STAR-TASKS\t1\t3\n01\ttrue\t甲\n+1\tfalse\t乙\n', 3),
    ]:
        data.write_text(invalid, encoding='utf-8')
        original = data.read_bytes()
        result = run_java(folder, data, input_text='add 测试\nquit\n')
        assert result.returncode == 1 and f'第{where}行' in result.stderr, result.stderr
        assert data.read_bytes() == original and '已保存' not in result.stdout
    data.write_bytes(b'STAR-TASKS\t1\t5\n1\tfalse\t\xff\n')
    original = data.read_bytes()
    result = run_java(folder, data, input_text='add 不得写入\n')
    assert result.returncode == 1 and '已保存' not in result.stdout and data.read_bytes() == original
    checks.append('6 additional invalid rows report line numbers; malformed UTF-8 never overwrites data')

    # Build only from the four source files and relaunch from a second directory.
    built = compile_java(folder, ['-d', 'out', *[name for name in files if name.endswith('.java')]])
    assert built.returncode == 0, built.stderr
    jar = folder / 'tasks.jar'
    subprocess.run([str(JAVA / ('jar' + SUFFIX)), '--create', '--file', str(jar),
                    '--main-class', 'Main', '-C', 'out', '.'], cwd=folder, timeout=20, check=True)
    with zipfile.ZipFile(jar) as bundle:
        assert set(bundle.namelist()) == {'META-INF/', 'META-INF/MANIFEST.MF', 'Task.class', 'TaskBook.class', 'TaskStore.class', 'Main.class'}
        assert b'Main-Class: Main' in bundle.read('META-INF/MANIFEST.MF')
    other = folder / 'other location'
    other.mkdir()
    file = folder / '学习 记录.tsv'
    def launch(cwd, commands, *paths):
        result = subprocess.run([str(JAVA / ('java' + SUFFIX)), '-Dfile.encoding=UTF-8',
            '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', '-jar',str(jar),*map(str,paths)],
            input=commands, cwd=cwd, capture_output=True, encoding='utf8', timeout=10)
        assert result.returncode == 0 and not result.stderr, result.stderr
        return result.stdout
    assert launch(folder, 'add 记录\nadd 清单\nremove 2\ndone 1\nquit\n', file).count('已保存') == 4
    assert '暂无任务' in launch(other, 'list\n') and not (other / 'tasks.tsv').exists()
    assert '1 [x] 记录\n3 [ ] 追加\n完成：1/2' in launch(other, 'add 追加\nlist\nstats\nquit\n', file)
    checks.append('documented JAR manifest and exact contents; different working directory, absolute path, restart and Unicode')

    # Independent state assertions and real replacement failure, without the CLI output grader.
    probe = r'''public class Main {
        static void check(boolean ok) { if (!ok) throw new IllegalStateException(); }
        public static void main(String[] args) throws Exception {
            TaskBook book = new TaskBook();
            book.add("保留的任务");
            java.util.List<Task> snapshot = book.all();
            book.complete(1);
            check(!snapshot.get(0).done() && book.all().get(0).done());
            try { snapshot.clear(); throw new IllegalStateException(); }
            catch (UnsupportedOperationException expected) { }
            try { book.rename(1, " "); throw new IllegalStateException(); }
            catch (IllegalArgumentException expected) { }
            check(book.all().get(0).title().equals("保留的任务") && book.nextId() == 2);
            for (String title : new String[]{"\t开头", "结尾\t", "末行\n", "\r首行", "中\t间", "\0空", "😀".repeat(40) + "x"}) {
                try { book.add(title); throw new IllegalStateException("accepted invalid title"); }
                catch (IllegalArgumentException expected) { }
                check(book.nextId() == 2 && book.all().size() == 1);
            }
            check(book.add("  " + "😀".repeat(40) + " ").title().length() == 80);
            TaskBook exhausted = TaskBook.decode(java.util.List.of("STAR-TASKS\t1\t2147483647"));
            try { exhausted.add("编号用尽"); throw new IllegalStateException(); }
            catch (ArithmeticException expected) { }
            check(exhausted.all().isEmpty());
            java.nio.file.Path target = java.nio.file.Path.of("blocked");
            java.nio.file.Files.createDirectory(target);
            java.nio.file.Path sentinel = target.resolve("keep.txt");
            java.nio.file.Files.writeString(sentinel, "原内容");
            try { TaskStore.save(target, book); throw new IllegalStateException(); }
            catch (java.io.IOException expected) { }
            check(java.nio.file.Files.readString(sentinel).equals("原内容"));
            System.out.println("state and failure checks passed");
        }
    }'''
    (folder / 'Main.java').write_text(probe, encoding='utf-8')
    assert compile_java(folder, ['Main.java']).returncode == 0
    result = run_java(folder)
    assert result.returncode == 0 and result.stdout.strip() == 'state and failure checks passed', result.stderr
    assert not list(folder.glob('.star-tasks-*.tmp'))
    checks.append('immutable snapshots, rejected controls, UTF-16 length boundary, failed edits, ID exhaustion, failed replacement and cleanup')

    lessons = node_json('import {lessons} from "./dist/curriculum.js"; console.log(JSON.stringify(lessons.filter(l=>l.chapter===25)));')
    for lesson in lessons:
        case = folder / lesson['id']
        case.mkdir()
        (case / 'Main.java').write_text(lesson['checks'][0]['starter'], encoding='utf-8')
        wrong = compile_java(case, ['Main.java'])
        if wrong.returncode == 0:
            observed = run_java(case, input_text=lesson.get('exampleInput', ''))
            expected = lesson['checks'][0]['target'].strip()
            assert observed.returncode != 0 or observed.stdout.strip() != expected, lesson['id'] + ' broken example passed'
    checks.append('all 8 repair starters fail the required behavior before correction')

    # A compiler error or a crash outside the intended check is not a caught mutation.
    lesson = next(l for l in lessons if l['id'] == 'J25-7')
    case = folder / lesson['id']
    for key, source, wrong, label in [
        ('example', 'nextId = following;', 'nextId = 1;', '删除后编号不复用'),
        ('example', '.filter(Task::done)', '', '未完成的任务不能计数'),
        ('example', '.filter(Task::done)', '.filter(t -> !t.done())', '未完成的任务不能计数'),
        # Even if the initial all-pending count is specially handled, a mixed case must discriminate.
        ('example', '.filter(Task::done)', '.filter(t -> tasks.values().stream().anyMatch(Task::done) && !t.done())', '重复完成不重复计数'),
        ('example', 'return book;','book.nextId = 100; return book;', '编解码保留下一编号'),
        ('write', 'tasks.put(id, require(id).rename(title));','return;', '确实拒绝空标题')
    ]:
        good = lesson['example'] if key == 'example' else lesson['writing']['answer']
        assert good.count(source) == 1, (key,source)
        (case / 'Main.java').write_text(good.replace(source,wrong),encoding='utf-8')
        result = compile_java(case, ['Main.java'])
        assert result.returncode == 0, result.stderr
        broken = run_java(case)
        assert broken.returncode != 0 and ('未通过：'+label) in broken.stderr and '通过：' not in broken.stdout, (label,broken.stderr)
        (case / 'Main.java').write_text(good,encoding='utf-8')
        result = compile_java(case, ['Main.java'])
        assert result.returncode == 0, result.stderr
        fixed = run_java(case)
        assert fixed.returncode == 0 and '通过：' in fixed.stdout, fixed.stderr
    checks.append('6 deliberate regressions hit the exact checks and each passes again after restoring the implementation')

report = {'archive': archive.name, 'javaLessons': len(lessons), 'checks': checks}
text = json.dumps(report, ensure_ascii=False, indent=2)
if args.report:
    args.report.write_text(text + '\n', encoding='utf-8')
print(text)
