"""The site's icons from the app's 1.0 icon, the Hag Stone (5 Dec 2026).

The app's icon is locked for 1.0 (urge-walk-ios DECISIONS D158, D173): the vector Hag Stone,
an Icon Composer file at UrgeWalk/UrgeWalk.icon. Its light look is the cream fill in icon.json
(srgb 0.9098, 0.8706, 0.7882 = #E8DEC9) under Assets/stone-light.svg. This script reads both
from the app repo's origin/main, so the site always matches what ships.

  python3 scripts/build-icons-hagstone.py [path/to/urge-walk-ios]

Needs rsvg-convert (Homebrew librsvg) and git. Writes, in assets/, with the suffix -hs5:
  icon-hs5.svg               tab icon (vector), corners rounded like the earlier sets (rx 230 on 1024)
  favicon-16-hs5.png, favicon-32-hs5.png   tab icons, rounded
  apple-touch-icon-hs5.png   180, full bleed (iOS rounds it)
  icon-192-hs5.png, icon-512-hs5.png       manifest "any", rounded
  icon-512-maskable-hs5.png  manifest "maskable", full bleed, the stone at 80% so the
                             launcher's crop (safe zone: a circle of 40% radius) never cuts it
"""
import json
import os
import subprocess
import sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(SITE), 'urge-walk-ios')
OUT = os.path.join(SITE, 'assets')
SUFFIX = 'hs5'
ICON = 'UrgeWalk/UrgeWalk.icon'


def from_app(path):
    return subprocess.run(['git', '-C', APP, 'show', f'origin/main:{ICON}/{path}'],
                          check=True, capture_output=True, text=True).stdout


# The light fill, from icon.json, so a colour change in the app carries over.
spec = json.loads(from_app('icon.json'))
r, g, b, _ = (float(x) for x in spec['fill']['solid'].split(':')[1].split(','))
FILL = '#{:02X}{:02X}{:02X}'.format(round(r * 255), round(g * 255), round(b * 255))

stone = from_app('Assets/stone-light.svg').strip()
assert stone.startswith('<svg') and stone.endswith('</svg>') and stone.count('</defs>') == 1
head, rest = stone.split('</defs>', 1)
drawing = rest[:-len('</svg>')]


def icon(rounded=False, scale=1.0):
    clip = '<clipPath id="r"><rect width="1024" height="1024" rx="230"/></clipPath>' if rounded else ''
    inner = drawing if scale == 1.0 else (
        f'<g transform="translate({512 * (1 - scale):.1f} {512 * (1 - scale):.1f}) scale({scale})">{drawing}</g>')
    body = f'<rect width="1024" height="1024" fill="{FILL}"/>{inner}'
    if rounded:
        body = f'<g clip-path="url(#r)">{body}</g>'
    return f'{head}{clip}</defs>{body}</svg>\n'


def png(svg, size, name):
    path = os.path.join(OUT, name)
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', path],
                   input=svg.encode(), check=True)
    print(name, size, os.path.getsize(path))


rounded, full, maskable = icon(rounded=True), icon(), icon(scale=0.8)
with open(os.path.join(OUT, f'icon-{SUFFIX}.svg'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(rounded)
print(f'icon-{SUFFIX}.svg', FILL, os.path.getsize(os.path.join(OUT, f'icon-{SUFFIX}.svg')))
png(rounded, 16, f'favicon-16-{SUFFIX}.png')
png(rounded, 32, f'favicon-32-{SUFFIX}.png')
png(full, 180, f'apple-touch-icon-{SUFFIX}.png')
png(rounded, 192, f'icon-192-{SUFFIX}.png')
png(rounded, 512, f'icon-512-{SUFFIX}.png')
png(maskable, 512, f'icon-512-maskable-{SUFFIX}.png')
