"""Bundle the game as an offline HTML and prepare the Cloudflare data modules."""
from base64 import b64encode
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'web'
dist = root / 'dist'
dist.mkdir(exist_ok=True)
paths = ['index.html', 'world75.js', 'retro74.css', 'earth75.webp']
assets = [(src / name).read_bytes() for name in paths]
html, js, css = (data.decode('utf-8') for data in assets[:3])
image = 'data:image/webp;base64,' + b64encode(assets[3]).decode('ascii')
js = js.replace('earth75.webp', image)
html = html.replace('<link rel="stylesheet" href="retro74.css"><link rel="preload" href="earth75.webp" as="image">', '<style>' + css + '</style>')
html = html.replace('<script src="world75.js"></script>', '<script>' + js + '</script>')
if image not in html or '<style>' not in html:
    raise ValueError('Check the resource names in web/index.html')
out = dist / 'shanhe-0.7.5.html'
out.write_bytes(html.encode('utf-8'))
for i, data in enumerate(assets + [out.read_bytes()]):
    (dist / f'asset{i}.bin').write_bytes(data)
print(out, out.stat().st_size)
