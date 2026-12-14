"""Builds the Karat wordmark SVGs.
Letter geometry is measured from the brand's current logo (logo_footer.png, 200x52);
the subtitle «МЕРЕЖА АВТОШКІЛ» is converted to outlines from Montserrat Light Italic.
Usage: python3 build/make-logo.py <montserrat-300-italic.woff2> <out_dir>"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

font_path, out = sys.argv[1], sys.argv[2]
A = [(66.8,0),(71.1,0),(89.6,32),(76.5,32),(64.3,10.6),(52.5,24.6),(68.1,24.6),(71.8,32),(41.9,32),(41.9,27.6)]
def shift(poly, dx): return [(x+dx,y) for x,y in poly]
shapes = [
  [(4.1,0),(15.5,0),(11.5,32),(0,32)],                         # К stem
  [(29.7,0),(40.2,0),(27.8,15.2),(37.1,32),(25.5,32),(16.4,16)],  # К arms
  A,
  shift(A, 80.2),
  [(97,0),(122.5,0),(126.6,1.4),(128.4,4.2),(128.9,8.6),(128.1,12.3),(123.2,16.7),(110.0,16.7),(110.9,11.7),(119.6,11.7),(119.3,5.7),(108.6,5.7),(104.4,32),(93,32)],  # Р
  [(168.4,0),(200,0),(199.3,5.7),(190.2,5.7),(186,32),(174.5,32),(178,5.7),(167.8,5.7)],  # Т
]
def poly_d(p): return 'M' + ' L'.join(f'{x:g} {y:g}' for x,y in p) + ' Z'
word_d = ' '.join(poly_d(p) for p in shapes)

f = TTFont(font_path)
gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
text = 'МЕРЕЖА АВТОШКІЛ'
# layout in font units
x = 0; items = []
hmtx = f['hmtx']
for ch in text:
    g = cmap[ord(ch)]
    items.append((g, x)); x += hmtx[g][0] + upm*0.06  # slight tracking like the original
total = x - upm*0.06
# measure ink bounds
bp = BoundsPen(gs)
for g, gx in items:
    tp = TransformPen(bp, (1,0,0,1,gx,0)); gs[g].draw(tp)
xmin, ymin, xmax, ymax = bp.bounds
# target box in logo units: x 35..187, cap top y=41 -> baseline y=51
target_w = 187-35; s = target_w/(xmax-xmin)
pen = SVGPathPen(gs)
for g, gx in items:
    # flip y, scale, translate so ink left = 35, baseline = 51
    tp = TransformPen(pen, (s,0,0,-s, 35 + (gx - xmin)*s, 51)); gs[g].draw(tp)
sub_d = pen.getCommands()

def svg(fill_word, fill_sub, title='Автошкола «Карат» — мережа автошкіл'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 52" role="img" aria-label="{title}">'
            f'<path fill="{fill_word}" d="{word_d}"/><path fill="{fill_sub}" d="{sub_d}"/></svg>')
open(f'{out}/logo.svg','w').write(svg('#151314', '#E5252A'))
open(f'{out}/logo-white.svg','w').write(svg('#FFFFFF', '#FF5A5F'))
# compact mark: the triangle «А» from the wordmark, re-centred
mark = shift(A, -41.9)
open(f'{out}/mark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 51.7 36"><path fill="#E5252A" d="{poly_d(mark)}"/></svg>')
open(f'{out}/logo-paths.txt','w').write(word_d + '\n' + sub_d + '\n' + poly_d(mark))
print('ok', len(sub_d))
