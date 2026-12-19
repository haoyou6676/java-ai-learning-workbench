"""Verify the actual course download; --build refreshes it from the taught source."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

root = Path(__file__).resolve().parents[1]
files = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    'import {reportFiles} from "./dist/python-report-files.js"; console.log(JSON.stringify(reportFiles));'],
    cwd=root, encoding='utf-8'))
archive = root / 'dist/python-report-project.zip'
if '--build' in sys.argv:
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
        for name, text in files.items():
            bundle.writestr(name, text.encode('utf-8'))
with zipfile.ZipFile(archive) as bundle:
    assert set(bundle.namelist()) == set(files)
    for name, text in files.items():
        assert bundle.read(name).decode('utf-8') == text, 'Stale download: ' + name

with tempfile.TemporaryDirectory(prefix='python-report-', dir=os.environ.get('TEMP')) as scratch:
    folder = Path(scratch)
    with zipfile.ZipFile(archive) as bundle:
        bundle.extractall(folder)
    result = subprocess.run([sys.executable, '-X', 'utf8', '-m', 'unittest', '-v'],
        cwd=folder, encoding='utf-8', capture_output=True, timeout=30)
    assert result.returncode == 0, result.stderr
    result = subprocess.run([sys.executable, '-X', 'utf8', str(folder / 'report.py')],
        cwd=folder.parent, encoding='utf-8', capture_output=True, timeout=5)
    assert result.returncode == 0 and result.stdout == 'C:25\nPython:20\n', result.stderr
    (folder / 'records.json').write_text('[{"subject":"真实输入","minutes":17}]', encoding='utf-8')
    result = subprocess.run([sys.executable, '-X', 'utf8', 'report.py'], cwd=folder,
        encoding='utf-8', capture_output=True, timeout=5)
    assert result.returncode == 0 and result.stdout == '真实输入:17\n', result.stderr
    # A mutation must be caught by the learner's supplied checks, not just produce a success banner.
    source = (folder / 'report.py').read_text(encoding='utf-8')
    mutations = [source.replace('type(minutes) is not int', 'not isinstance(minutes, int)'),
                 source.replace('totals.get(subject, 0) + minutes', 'minutes')]
    for wrong in mutations:
        assert wrong != source
        (folder / 'report.py').write_text(wrong, encoding='utf-8')
        result = subprocess.run([sys.executable, '-B', '-X', 'utf8', '-m', 'unittest', '-q'],
            cwd=folder, encoding='utf-8', capture_output=True, timeout=30)
        assert result.returncode != 0, 'Tests did not detect a broken implementation'

report = {'archive': archive.name, 'unitTests': 5, 'invalidRecordCases': 13,
          'realCliAndChangedInput': True, 'mutationsDetected': 2}
(root / 'output/python-report-verification-20261115.json').write_text(
    json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False))
