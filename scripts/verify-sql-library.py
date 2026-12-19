"""Exercise the actual file database, transaction boundaries and downloadable SQL."""
import json
import os
from contextlib import closing
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile
import zipfile

root = Path(__file__).resolve().parents[1]
files = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    'import {sqlLibraryFiles} from "./dist/sql-library-files.js"; console.log(JSON.stringify(sqlLibraryFiles));'],
    cwd=root, encoding='utf-8'))
archive = root / 'dist/sql-library-project.zip'
if '--build' in sys.argv:
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
        for name, text in files.items():
            bundle.writestr(name, text.encode('utf-8'))
with zipfile.ZipFile(archive) as bundle:
    assert set(bundle.namelist()) == set(files)
    for name, text in files.items():
        assert bundle.read(name).decode('utf-8') == text, 'Stale archive: ' + name

with tempfile.TemporaryDirectory(prefix='sql-library-', dir=os.environ.get('TEMP')) as scratch:
    folder = Path(scratch)
    with zipfile.ZipFile(archive) as bundle:
        bundle.extractall(folder)
    database = folder / 'library.db'

    def command(*args):
        return subprocess.run([sys.executable, '-X', 'utf8', 'run.py', *map(str, args)],
            cwd=folder, encoding='utf-8', capture_output=True, timeout=10)

    def query(sql):
        with closing(sqlite3.connect(database)) as connection:
            return connection.execute(sql).fetchall()

    created = command('--init', database)
    assert created.returncode == 0, created.stderr
    report = command(database, 'report.sql')
    assert report.returncode == 0 and report.stdout == '星空手册\t2\t1\n编程起步\t0\t3\n观测笔记\t1\t2\n海边来信\t0\t3\n', report.stderr
    committed = command(database, 'commit-price.sql')
    assert committed.returncode == 0 and committed.stdout == '2\t48\t50\n4\t18\t20\n', committed.stderr
    cancelled = command(database, 'rollback-price.sql')
    assert cancelled.returncode == 0 and cancelled.stdout == '32\t2\n', cancelled.stderr
    assert command(database, 'borrow.sql').returncode == 0
    assert query('SELECT book_id,student FROM loans WHERE id=4') == [(2, '新同学')]
    assert '编程起步\t1\t2\n' in command(database, 'report.sql').stdout
    before = query('SELECT * FROM books'), query('SELECT * FROM loans'), query('SELECT * FROM audit')
    assert command('--init', database).returncode == 1
    assert command(database, 'borrow.sql').returncode == 1
    assert (query('SELECT * FROM books'), query('SELECT * FROM loans'), query('SELECT * FROM audit')) == before

    invalid = ["INSERT INTO loans VALUES(5,99,'同学');", "UPDATE books SET price=-1 WHERE id=1;",
               "UPDATE books SET price=1.5 WHERE id=1;", "INSERT INTO loans VALUES(5,1,'   ');",
               "UPDATE books SET price=99 WHERE id=1; INSERT INTO loans VALUES(5,99,'同学');",
               "UPDATE books SET price=99 WHERE id=1; SELECT * FROM missing;",
               "UPDATE books SET price=99 WHERE id=1; SELECT 'unfinished'"]
    for operation in invalid:
        sql = 'BEGIN; ' + operation + (' COMMIT;' if operation.endswith(';') else '')
        (folder / 'invalid.sql').write_text(sql, encoding='utf-8')
        result = command(database, 'invalid.sql')
        assert result.returncode == 1 and not result.stdout, (sql, result.stdout, result.stderr)
        assert (query('SELECT * FROM books'), query('SELECT * FROM loans'), query('SELECT * FROM audit')) == before

    (folder / 'same.sql').write_text("BEGIN; UPDATE books SET price=32 WHERE id=1; COMMIT; SELECT COUNT(*) FROM audit; -- trailing comment", encoding='utf-8')
    assert command(database, 'same.sql').stdout == '2\n'
    (folder / 'literal.sql').write_text("SELECT 'a;b'; SELECT '引号''与分号;';", encoding='utf-8')
    assert command(database, 'literal.sql').stdout == "a;b\n引号'与分号;\n"
    missing = folder / 'not-created.db'
    assert command(missing, 'report.sql').returncode == 1 and not missing.exists()
    assert command().returncode == 2

    schema = files['schema.sql']
    wrong = schema.replace('WHEN OLD.price<>NEW.price ', '')
    assert wrong != schema
    mutant = folder / 'mutant.db'
    with closing(sqlite3.connect(mutant)) as connection:
        connection.executescript(wrong)
        connection.execute('UPDATE books SET price=32 WHERE id=1')
        assert connection.execute('SELECT COUNT(*) FROM audit').fetchone()[0] != 0

result = {'archive': archive.name, 'invalidTransactionCases': len(invalid),
          'crossProcessPersistence': True, 'zeroLoanRowsAndRanks': True,
          'rollbackPreservesEarlierAudit': True, 'existingDatabaseProtected': True,
          'noOpAuditMutationDetected': True}
(root / 'output/sql-library-verification-20261115.json').write_text(
    json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(result, ensure_ascii=False))
