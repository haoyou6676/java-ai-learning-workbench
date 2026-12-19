"""Subset the homepage's OFL Noto Serif SC family for all course headings."""
import json
from pathlib import Path
import subprocess
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1])
text = subprocess.check_output(['node', '--input-type=module', '-e',
    'import * as java from "./dist/curriculum.js";import {programmingCourses} from "./dist/programming-courses.js";'
    'console.log(JSON.stringify([java,...programmingCourses].flatMap(c=>'
    '[...(c.chapters||[]).map(x=>x.title),...(c.lessons||[]).flatMap(x=>[x.title,x.subtitle||"",x.duration||""])]).join("\\n")));'],
    cwd=root, encoding='utf-8')
characters = set(json.loads(text)) | {chr(i) for i in range(32, 127)}
# ponytail: current-heading subset; rebuild for new course text, with system-font fallback meanwhile.
font = TTFont(source)
font = instantiateVariableFont(font, {'wght': 380}, inplace=True)
options = subset.Options()
options.flavor = 'woff2'
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=[ord(c) for c in characters])
subsetter.subset(font)
for record in font['name'].names:
    names = {1:'Xingkong Course Serif', 4:'Xingkong Course Serif',
             6:'XingkongCourseSerif',16:'Xingkong Course Serif'}
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.flavor = 'woff2'
target = root / 'dist/assets/course-title-serif.woff2'
font.save(target)
loaded = TTFont(target)
covered = set(loaded.getBestCmap())
required = {ord(c) for c in json.loads(text) if not c.isspace()}
assert required <= covered, 'Some current course-heading glyphs are missing'
print(json.dumps({'file':target.name,'bytes':target.stat().st_size,'glyphs':len(covered),
                  'weight':loaded['OS/2'].usWeightClass}))
