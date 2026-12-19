"""Rebuild the learning page's webfont: python scripts/build-course-reading-font.py NotoSerifSC[wght].ttf

Source: https://github.com/google/fonts/tree/main/ofl/notoserifsc
Requires fonttools and brotli. Keep dist/assets/course-title-font-license.txt with the subset.
"""
from hashlib import sha256
from pathlib import Path
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

source = Path(sys.argv[1])
if sha256(source.read_bytes()).hexdigest() != '050080d9255a86808f2945bffac582b31ef32bc36411ce29563b4961670c66f9':
    raise SystemExit('Expected Noto Serif SC v2.003-H1')

# The catalog and the course modules are delivered separately. Collect both,
# including prompts, quiz feedback, and the labels in the shared page shell.
dist = Path(__file__).resolve().parents[1] / 'dist'
chars = set()  # Latin letters and digits use the page’s Latin fonts.
for path in [dist / 'learn.html', *dist.glob('*.js')]:
    chars.update(map(ord, re.findall(r'[\u3400-\u9fff]', path.read_text('utf-8'))))
chars.update(map(ord, '，。！？；：、（）【】《》〈〉「」『』“”‘’…—～％＋－＝／　'))

font = TTFont(source, recalcTimestamp=False)
subsetter = subset.Subsetter()
subsetter.populate(unicodes=sorted(chars))
subsetter.subset(font)
# Share the same outline data for body copy, labels, and semibold headings.
instantiateVariableFont(font, {'wght': (400, 400, 600)}, inplace=True)
family = 'Xingkong Reading Serif'
names = {1: family, 2: 'Regular', 3: family + ':2.003', 4: family, 6: 'XingkongReadingSerif', 16: family}
for record in font['name'].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.flavor = 'woff2'
target = dist / 'assets/course-reading-serif.woff2'
font.save(target)
result = TTFont(target)
missing = chars - result.getBestCmap().keys()
if missing:
    raise SystemExit('Missing glyphs: ' + ''.join(map(chr, sorted(missing))))
print(f'{target.name}: {len(chars)} characters, {target.stat().st_size} bytes')
