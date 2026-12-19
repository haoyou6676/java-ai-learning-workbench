"""Execute available course examples in one isolated process; no remote models or user data."""
import contextlib
import io
import json
import os
from pathlib import Path
import shutil
import tempfile
import traceback
import subprocess

project = Path(__file__).resolve().parent.parent
cases = json.loads((project / 'output/library-python-cases-20261113.json').read_text(encoding='utf-8'))
subject = __import__('sys').argv[1] if len(__import__('sys').argv)>1 else ''
if subject:
    cases = [item for item in cases if item['course']==subject]
report = {'executed': 0, 'exact_outputs': 0, 'failures': [], 'subjects': {}}
images = project / 'output/library-plot-checks'
images.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory(prefix='xingkong-library-') as temporary:
    original = Path.cwd()
    os.chdir(temporary)
    try:
        for item in cases:
            captured = io.StringIO()
            try:
                if item['course'] == 'django':
                    source = Path('lesson.py')
                    source.write_text(item['code'],encoding='utf-8')
                    child = subprocess.run([__import__('sys').executable,str(source)],capture_output=True,text=True,encoding='utf-8',timeout=20)
                    assert child.returncode == 0, child.stderr
                    output=child.stdout.replace('\r\n','\n')
                else:
                    with contextlib.redirect_stdout(captured):
                        exec(compile(item['code'], item['id']+'.py', 'exec'), {'__name__': '__course_case__'})
                    output = captured.getvalue().replace('\r\n', '\n')
                expected = item['target']
                if not any('\u3400' <= c <= '\u9fff' for c in expected):
                    if output != expected:
                        raise AssertionError(f'output {output!r} != {expected!r}')
                    report['exact_outputs'] += 1
                if item['course'] == 'matplotlib':
                    picture = Path('study_plot.png')
                    assert picture.exists() and picture.stat().st_size > 1000
                    if '/' not in item['id']:
                        shutil.copy2(picture, images / (item['id']+'.png'))
                report['executed'] += 1
                report['subjects'][item['course']] = report['subjects'].get(item['course'], 0) + 1
            except Exception:
                report['failures'].append({'id': item['id'], 'error': traceback.format_exc()})
                print('FAIL '+item['id'], flush=True)
    finally:
        os.chdir(original)
(project / ('output/library-python-runtime-20261113'+('-'+subject if subject else '')+'.json')).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({k: v for k, v in report.items() if k != 'failures'}))
if report['failures']:
    raise SystemExit(1)
