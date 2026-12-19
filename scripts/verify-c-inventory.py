"""Compile and exercise the exact C course download with Zig/GCC/Clang."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

root = Path(__file__).resolve().parents[1]
compiler = Path(sys.argv[1])
files = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    'import {inventoryFiles} from "./dist/c-inventory-files.js"; console.log(JSON.stringify(inventoryFiles));'],
    cwd=root, encoding='utf-8'))
archive = root / 'dist/c-inventory-project.zip'
if '--build' in sys.argv:
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
        for name, text in files.items():
            bundle.writestr(name, text.encode('utf-8'))
with zipfile.ZipFile(archive) as bundle:
    assert set(bundle.namelist()) == set(files)
    for name, text in files.items():
        assert bundle.read(name).decode('utf-8') == text, 'Stale download: ' + name

with tempfile.TemporaryDirectory(prefix='c-inventory-', dir=os.environ.get('TEMP')) as scratch:
    folder = Path(scratch)
    env = {**os.environ, 'ZIG_GLOBAL_CACHE_DIR': str(folder / 'zig-global'),
           'ZIG_LOCAL_CACHE_DIR': str(folder / 'zig-local')}
    with zipfile.ZipFile(archive) as bundle:
        bundle.extractall(folder)

    def compile_program(entry, name):
        command = [str(compiler), *(['cc'] if compiler.name.startswith('zig') else []),
                   '-std=c11', '-Wall', '-Wextra', '-Werror', entry, 'inventory.c', '-o', name]
        result = subprocess.run(command, cwd=folder, env=env, capture_output=True,
                                encoding='utf-8', timeout=120)
        assert result.returncode == 0, result.stderr

    def run(name, *args):
        return subprocess.run([str(folder / name), *map(str, args)], cwd=folder,
                              env=env, capture_output=True, encoding='utf-8', timeout=5)

    compile_program('main.c', 'inventory.exe')
    compile_program('check.c', 'check.exe')
    result = run('check.exe')
    assert result.returncode == 0 and result.stdout == 'inventory checks passed\n', result.stderr
    result = run('inventory.exe')
    assert result.returncode == 0 and result.stdout == 'total:20\nempty:1\n', result.stderr
    data = folder / 'case.tsv'
    valid = [(b'', 'total:0\nempty:0\n'),
             ('中文\t5\r\nbook\t0\r\nother\t4'.encode(), 'total:9\nempty:1\n'),
             (b'max\t2147483647\n', 'total:2147483647\nempty:0\n')]
    for content, output in valid:
        data.write_bytes(content)
        result = run('inventory.exe', data)
        assert result.returncode == 0 and result.stdout == output, (result.stdout, result.stderr)
        assert data.read_bytes() == content
    invalid = [b'\n', b'no separator\n', b'a\t1\textra\n', b'\t1\n', b'a\t\n',
               b'a\t-1\n', b'a\t+1\n', b'a\t1x\n', b'a\t1.5\n', b'a\t 1\n',
               b'a\t1 \n', b'a\t1\x00hidden\n', b'a\t2147483648\n',
               b'x'*64+b'\t1\n', b'a\t1\n'*101,
               b'a\t2147483647\nb\t1\n', b'x'*256+b'\t1\n',
               b'a\rb\t1\n', b'   \t1\n', b'valid\t1\nbad\tno\n']
    for content in invalid:
        data.write_bytes(content)
        result = run('inventory.exe', data)
        assert result.returncode != 0 and result.stderr and not result.stdout, (content, result.stdout, result.stderr)
        assert data.read_bytes() == content
    result = run('inventory.exe', folder / 'missing.tsv')
    assert result.returncode == 1 and not result.stdout
    assert run('inventory.exe', 'one', 'two').returncode == 2

    source = (folder / 'inventory.c').read_text(encoding='utf-8')
    for wrong in [source.replace('items[i].count == 0', 'items[i].count != 0'),
                  source.replace('*out_total = total;', '*out_total = 0;')]:
        assert wrong != source
        (folder / 'inventory.c').write_text(wrong, encoding='utf-8')
        compile_program('check.c', 'wrong.exe')
        assert run('wrong.exe').returncode != 0, 'Self-check accepted a broken implementation'

report = {'archive': archive.name, 'validFileCases': 4, 'invalidFileCases': len(invalid),
          'coreContractChecks': True, 'inputPreserved': True, 'mutationsDetected': 2}
(root / 'output/c-inventory-verification-20261115.json').write_text(
    json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False))
