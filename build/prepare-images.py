"""One-off: converts images taken from the original site into optimised WebP.
python3 build/prepare-images.py <orig_dir>"""
import sys, os, re
from PIL import Image
src = sys.argv[1]; out = 'src/assets/img'
os.makedirs(out+'/fleet', exist_ok=True); os.makedirs(out+'/blog', exist_ok=True); os.makedirs(out+'/team', exist_ok=True)
def save(im, path, w=None, q=78):
    im = im.convert('RGB')
    if w and im.width > w: im = im.resize((w, round(im.height*w/im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=q, method=6); return im.size
print('hero', save(Image.open(f'{src}/img2/112697_or.jpg'), f'{out}/student-driving.webp', 800, 80))
for f in os.listdir(f'{src}/img'):
    m = re.match(r'assets_images_new_(accent|ford-2|hyundai-1|lancer-1|nissan|opel|peugeo|skoda-1|volkswagen)\.webp', f)
    if m: print(m[1], save(Image.open(f'{src}/img/{f}'), f'{out}/fleet/{m[1].split("-")[0]}.webp', None, 80))
    m = re.match(r'blog1_(blog\d)-\d\.(jpg|png)', f)
    if m:
        im = Image.open(f'{src}/img/{f}')
        save(im, f'{out}/blog/{m[1]}.webp', 1200, 76); save(im, f'{out}/blog/{m[1]}-sm.webp', 640, 74); print(m[1])
for f in os.listdir(f'{src}/instr'):
    save(Image.open(f'{src}/instr/{f}'), f'{out}/team/{f[:-4]}.webp', 280, 82)
