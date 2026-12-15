"""Build the go-live version of the full Fine Lines site: real HTML pages Google can read.

The mockup draws its pages in the browser (mockup.js). This script opens each mockup page in headless
Chrome, saves the finished HTML, then:
  - gives every treatment its own address (/microneedling/, /chemical-peel/, ...) and the shop /shop/
  - removes the review layer, mockup notes, noindex and HTML comments (the parked salon gallery)
  - adds per-page title, meta description, canonical, Open Graph / Twitter tags and structured data
  - puts the full-site header and footer on the privacy and terms pages
  - copies only the images the pages use, and serves the photos as WebP
  - writes sitemap.xml and robots.txt, and checks every local file the pages point to exists

Output goes to ../site-live (next to site/, outside this repo), ready to check locally and to become the
`main` branch at go-live. Nothing here touches the live site.

    python3 mockup/build_live.py              # build into ../site-live
    python3 mockup/build_live.py --serve      # build, then serve it on http://localhost:8766

Needs Google Chrome installed. Page text and prices come from mockup.js; the SEO text for each page
(titles, descriptions, prices for structured data) lives in PAGES below: update it if a price changes.
"""
import argparse
import datetime
import functools
import http.server
import json
import re
import shutil
import socketserver
import subprocess
import tempfile
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent          # site/
MOCKUP = ROOT / 'mockup'
DEFAULT_OUT = ROOT.parent / 'site-live'
DOMAIN = 'https://finelinesaesthetic.co.za'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

SALON_ID = DOMAIN + '/#salon'
OG_DEFAULT = '/images/og-image.jpg'

# key: (mockup URL, live path, title, description, schema price range in ZAR or None)
PAGES = {
    'home': ('index.html', '/',
             'Fine Lines Aesthetic Salon | Skin Treatments in Worcester',
             'Skin treatments in Worcester: microneedling, chemical peels, dermaplaning and pedicures with '
             'Michelle Rossouw, using professional Lamelle skincare.', None),
    'microneedling': ('treatment.html?t=microneedling', '/microneedling/',
                      'Microneedling in Worcester | Fine Lines Aesthetic Salon',
                      'Microneedling in Worcester from R550. Boosts collagen to soften fine lines, acne scarring '
                      'and uneven texture. A 1-hour treatment with LED light therapy.', (550, 700)),
    'chemical-peel': ('treatment.html?t=chemical-peel', '/chemical-peel/',
                      'Chemical Peels in Worcester | Fine Lines Aesthetic Salon',
                      'Chemical peels in Worcester from R390. Brighten dull skin, even out pigmentation and refine '
                      'texture, finished with LED light therapy. Book on WhatsApp.', (390, 500)),
    'dermaplaning': ('treatment.html?t=dermaplaning', '/dermaplaning/',
                     'Dermaplaning in Worcester | Fine Lines Aesthetic Salon',
                     'Dermaplaning in Worcester from R390. Removes dead skin and peach fuzz for instantly smoother, '
                     'brighter skin, with no downtime. Book with Michelle on WhatsApp.', (390, 500)),
    'pedicure': ('treatment.html?t=pedicure', '/pedicure/',
                 'Gel & Cutex Pedicures in Worcester | Fine Lines Aesthetic Salon',
                 'Gel and cutex pedicures in Worcester from R230. Cuticle care, nail shaping, foot exfoliation and '
                 'long-lasting gel or classic polish. Book on WhatsApp.', (230, 330)),
    'shop': ('shop.html', '/shop/',
             'Shop Lamelle Homecare | Fine Lines Aesthetic Salon, Worcester',
             'Lamelle skincare chosen by Michelle at Fine Lines in Worcester. Shop by skin concern and order '
             'online from Skin Confidence, delivered to your door.', None),
}
TREATMENTS = ['microneedling', 'chemical-peel', 'dermaplaning', 'pedicure']
LEGAL = {'privacy.html': 'Privacy Policy', 'terms.html': 'Terms of Use'}
legal_path = lambda name: '/' + name[:-5] + '/'   # privacy.html -> /privacy/ (Netlify rewrites .html links otherwise)

SALON = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': SALON_ID,
    'name': 'Fine Lines Aesthetic Salon',
    'url': DOMAIN + '/',
    'description': PAGES['home'][3],
    'image': DOMAIN + OG_DEFAULT,
    'logo': DOMAIN + '/images/logo.jpg',
    'telephone': '+27712562703',
    'email': 'rossouwmiche@gmail.com',
    'priceRange': 'R230 - R700',
    'address': {'@type': 'PostalAddress', 'streetAddress': '18 Durban Street, Paglande', 'addressLocality': 'Worcester',
                'addressRegion': 'Western Cape', 'postalCode': '6849', 'addressCountry': 'ZA'},
    'geo': {'@type': 'GeoCoordinates', 'latitude': -33.64389, 'longitude': 19.45117},
    'openingHoursSpecification': [
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
         'opens': '08:00', 'closes': '18:00'},
        {'@type': 'OpeningHoursSpecification', 'dayOfWeek': 'Saturday', 'opens': '09:00', 'closes': '14:00'},
    ],
    'areaServed': [{'@type': 'City', 'name': n} for n in ('Worcester', 'Rawsonville', 'De Doorns')],
    'founder': {'@type': 'Person', 'name': 'Michelle Rossouw', 'jobTitle': 'Beauty Therapist'},
    'sameAs': ['https://www.facebook.com/finelinesaestheticsalon'],
}

LEFTOVERS = ['mk-note', 'mk-bar', 'review.js', 'mockup.js', 'noindex', 'Website preview', 'treatment.html',
             'facial-wax', 'Wax &', 'waxes', '../']


# ---------- render the mockup with headless Chrome ----------
def stage(tmp):
    """Copy of the mockup as the preview builds it (pages at the root), without main.js, site.js and
    review.js, so the saved HTML is the page as mockup.js draws it and nothing else has run on it."""
    for name in ['index.html', 'treatment.html', 'shop.html', 'mockup.css', 'mockup.js']:
        text = (MOCKUP / name).read_bytes().decode('utf-8').replace('../', '')
        text = re.sub(r'\s*<script src="(?:js/main|js/site|review)\.js"></script>', '', text)
        (tmp / name).write_bytes(text.encode('utf-8'))
    for d in ['css', 'js', 'images']:
        shutil.copytree(ROOT / d, tmp / d)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def render_all(tmp):
    httpd = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(tmp)))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    port = httpd.server_address[1]
    out = {}
    try:
        with tempfile.TemporaryDirectory() as prof:
            for key, (src, *_rest) in PAGES.items():
                r = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
                                    f'--user-data-dir={prof}', '--window-size=1280,1000', '--virtual-time-budget=4000',
                                    '--dump-dom', f'http://127.0.0.1:{port}/{src}'],
                                   capture_output=True, text=True, timeout=90)
                if '<main' not in r.stdout:
                    raise SystemExit(f'Chrome did not render {src}:\n{r.stderr[-800:]}')
                out[key] = r.stdout
                print(f'  rendered {src}')
    finally:
        httpd.shutdown()
    return out


# ---------- clean-up and path rewriting ----------
def page_href(href):
    """Mockup link -> live address."""
    m = re.match(r'^treatment\.html\?t=([\w-]+)(#.*)?$', href)
    if m:
        return f'/{m.group(1)}/' + (m.group(2) or '')
    m = re.match(r'^index\.html(#.*)?$', href)
    if m:
        return '/' + (m.group(1) or '')
    m = re.match(r'^shop\.html(#.*)?$', href)
    if m:
        return '/shop/' + (m.group(1) or '')
    if href in LEGAL:
        return legal_path(href)
    if href == 'mockup.css':
        return '/css/pages.css'
    if re.match(r'^(images|css|js)/', href):
        return '/' + href
    return href


def rewrite_paths(html):
    html = re.sub(r'(\s(?:href|src))="([^"]*)"', lambda m: f'{m.group(1)}="{page_href(m.group(2))}"', html)
    html = re.sub(r'(\ssrcset)="([^"]*)"', lambda m: m.group(1) + '="' + ', '.join(
        ('/' + p.strip() if re.match(r'^(images)/', p.strip()) else p.strip()) for p in m.group(2).split(',')) + '"', html)
    return html


def strip_mockup(html):
    html = re.sub(r'<!--.*?-->', '', html, flags=re.S)                       # comments, incl. the parked salon gallery
    html = re.sub(r'<div class="mk-note"[^>]*>.*?</div>', '', html, flags=re.S)
    html = re.sub(r'<div class="mk-bar">.*?<button class="mk-toggle"[^>]*>.*?</button></div>', '', html, flags=re.S)
    html = re.sub(r'\s*<meta name="robots" content="noindex"\s*/?>', '', html)
    html = re.sub(r'\s*<script src="mockup\.js"></script>', '', html)
    html = re.sub(r'\s*<script type="application/ld\+json">.*?</script>', '', html, flags=re.S)
    html = re.sub(r'<title>.*?</title>', '<title></title>', html, flags=re.S)
    return html


def jsonld(data):
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '</script>'


def head_tags(title, desc, path, image, schema):
    url = DOMAIN + path
    esc = lambda s: s.replace('&', '&amp;').replace('"', '&quot;')
    tags = [
        f'<title>{esc(title)}</title>',
        f'<meta name="description" content="{esc(desc)}">',
        f'<link rel="canonical" href="{url}">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Fine Lines Aesthetic Salon">',
        '<meta property="og:locale" content="en_ZA">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(desc)}">',
        f'<meta property="og:image" content="{DOMAIN + image}">',
        f'<meta property="og:url" content="{url}">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{esc(title)}">',
        f'<meta name="twitter:description" content="{esc(desc)}">',
        f'<meta name="twitter:image" content="{DOMAIN + image}">',
    ] + [jsonld(s) for s in schema]
    return '\n    '.join(tags)


def finish(html, title, desc, path, image, schema):
    html = html.replace('<title></title>', head_tags(title, desc, path, image, schema), 1)
    html = html.replace('</body>', '<script src="/js/main.js"></script>\n<script src="/js/site.js"></script>\n</body>', 1)
    return '<!doctype html>\n' + html.strip() + '\n'


def crumbs(*items):
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': DOMAIN + p} for i, (n, p) in enumerate(items)]}


def text_of(html, pattern):
    m = re.search(pattern, html, flags=re.S)
    return re.sub(r'<[^>]+>', '', m.group(1)).strip() if m else ''


# ---------- build ----------
def build(out):
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        stage(tmp)
        raw = render_all(tmp)

    names = {}
    pages = {}
    for key, html in raw.items():
        html = rewrite_paths(strip_mockup(html))
        names[key] = text_of(html, r'<h1[^>]*>(.*?)</h1>')
        pages[key] = html

    salon = dict(SALON, hasOfferCatalog={'@type': 'OfferCatalog', 'name': 'Treatments', 'itemListElement': [
        {'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': names[k], 'url': DOMAIN + PAGES[k][1]}}
        for k in TREATMENTS]})

    for key, html in pages.items():
        src, path, title, desc, price = PAGES[key]
        image, schema = OG_DEFAULT, []
        if key == 'home':
            schema = [salon]
        elif key == 'shop':
            schema = [crumbs(('Home', '/'), ('Shop Homecare', '/shop/'))]
        else:
            hero = re.search(r'<div class="ph-media"><img src="([^"]+)"', html)
            image = hero.group(1) if hero else OG_DEFAULT
            lead = text_of(html, r'<p class="lead">(.*?)</p>')
            schema = [{
                '@context': 'https://schema.org', '@type': 'Service', 'name': names[key], 'serviceType': names[key],
                'description': lead, 'url': DOMAIN + path, 'image': DOMAIN + image,
                'provider': {'@id': SALON_ID}, 'areaServed': {'@type': 'City', 'name': 'Worcester'},
                'offers': {'@type': 'Offer', 'priceCurrency': 'ZAR', 'url': DOMAIN + path,
                           'priceSpecification': {'@type': 'PriceSpecification', 'priceCurrency': 'ZAR',
                                                  'minPrice': price[0], 'maxPrice': price[1]}},
            }, crumbs(('Home', '/'), ('Treatments', '/#services'), (names[key], path))]
        html = finish(html, title, desc, path, image, schema)
        target = out / path.strip('/') / 'index.html' if path != '/' else out / 'index.html'
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(html, encoding='utf-8')
        print(f'  wrote {path}')

    # legal pages: their own text, the full site's header and footer
    home = pages['home']
    header = re.search(r'<div class="topbar">.*?</nav></div>', home, flags=re.S).group(0).replace(' class="is-active"', '')
    footer = re.search(r'<footer class="site-footer">.*?</footer>', home, flags=re.S).group(0)
    for name, label in LEGAL.items():
        html = (ROOT / name).read_bytes().decode('utf-8').replace('\r\n', '\n')
        html = re.sub(r'<div class="topbar">.*?(?=\s*<main>)', lambda m: header, html, count=1, flags=re.S)
        html = re.sub(r'<footer class="site-footer">.*?</footer>', lambda m: footer, html, count=1, flags=re.S)
        html = re.sub(r'\s*<script src="js/main\.js"></script>', '', html)
        html = rewrite_paths(html)
        html = html.replace('<link rel="stylesheet" href="/css/styles.css" />',
                            '<link rel="stylesheet" href="/css/styles.css" />\n    <link rel="stylesheet" href="/css/pages.css" />', 1)
        desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', html, flags=re.S).group(1)
        title = re.search(r'<title>(.*?)</title>', html, flags=re.S).group(1)
        html = re.sub(r'\s*<link rel="canonical"[^>]*>', '', html)
        html = re.sub(r'\s*<meta\s+name="description"\s+content="[^"]*"\s*/>', '', html, flags=re.S)
        html = re.sub(r'<title>.*?</title>', '<title></title>', html, flags=re.S)
        html = finish(html.replace('<!doctype html>', ''), title, desc, legal_path(name), OG_DEFAULT,
                      [crumbs(('Home', '/'), (label, legal_path(name)))])
        (out / legal_path(name).strip('/')).mkdir(parents=True, exist_ok=True)
        (out / legal_path(name).strip('/') / 'index.html').write_text(html, encoding='utf-8')
        print(f'  wrote {legal_path(name)}')

    # assets
    shutil.copytree(ROOT / 'css', out / 'css')
    shutil.copy2(MOCKUP / 'mockup.css', out / 'css' / 'pages.css')
    (out / 'js').mkdir()
    for js in ['main.js', 'site.js']:
        shutil.copy2(ROOT / 'js' / js, out / 'js' / js)
    images(out)

    today = datetime.date.today().isoformat()
    urls = [p[1] for p in PAGES.values()] + [legal_path(n) for n in LEGAL]
    (out / 'sitemap.xml').write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        ''.join(f'  <url>\n    <loc>{DOMAIN}{u}</loc>\n    <lastmod>{today}</lastmod>\n  </url>\n' for u in urls) +
        '</urlset>\n', encoding='utf-8')
    (out / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n', encoding='utf-8')
    # Netlify security headers (protect visitors; no Content-Security-Policy, so the map, fonts and WhatsApp links keep working)
    # old landing-page addresses of the legal pages
    (out / '_redirects').write_text(''.join(f'/{n}  {legal_path(n)}  301\n' for n in LEGAL), encoding='utf-8')
    (out / '_headers').write_text('/*\n  Strict-Transport-Security: max-age=31536000\n  X-Content-Type-Options: nosniff\n'
                                  '  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n', encoding='utf-8')
    check(out)


def images(out):
    """Copy only the images the pages use. Photos shown on the page (src / srcset) are served as WebP;
    link previews, structured data and the tab icon keep the original JPG/PNG, which every app can read."""
    pages = sorted(out.rglob('*.html'))
    shown, kept = set(), set()
    for f in pages:
        text = f.read_text(encoding='utf-8')
        shown |= set(re.findall(r'\ssrc="/(images/[^"]+)"', text))
        shown |= {p.strip().split(' ')[0].lstrip('/') for s in re.findall(r'\ssrcset="([^"]*)"', text) for p in s.split(',')}
        kept |= set(re.findall(r'(?:href="/|' + re.escape(DOMAIN) + r'/)(images/[^"\s]+)', text))
    webp = {}
    before = after = 0
    for rel in sorted(shown | kept):
        src = ROOT / rel
        (out / rel).parent.mkdir(parents=True, exist_ok=True)
        if rel in kept or not rel.lower().endswith(('.jpg', '.jpeg', '.png')):
            shutil.copy2(src, out / rel)
        if rel in shown and rel.lower().endswith(('.jpg', '.jpeg', '.png')):
            new = re.sub(r'\.(jpe?g|png)$', '.webp', rel, flags=re.I)
            from PIL import Image
            im = Image.open(src)
            im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
            im.save(out / new, 'WEBP', quality=80, method=6)
            if (out / new).stat().st_size < src.stat().st_size:
                webp[rel] = new
                before += src.stat().st_size; after += (out / new).stat().st_size
            else:  # WebP came out bigger: keep the original
                (out / new).unlink()
                shutil.copy2(src, out / rel)
    for f in pages:  # point src / srcset at the WebP files
        text = f.read_text(encoding='utf-8')
        text = re.sub(r'(\s(?:src|srcset)=")([^"]*)"', lambda m: m.group(1) + re.sub(
            r'/(images/[^\s",]+)', lambda r: '/' + webp.get(r.group(1), r.group(1)), m.group(2)) + '"', text)
        f.write_text(text, encoding='utf-8')
    print(f'  images: {len(shown | kept)} used, {len(webp)} served as WebP '
          f'({before // 1024} KB -> {after // 1024} KB)')
    responsive(out, pages, webp)


# How wide each kind of photo shows on screen (measured at 375-1600 px wide), for the browser to pick a size.
SIZES = [
    (r'images/hero-2\.', None, '100vw'),
    (r'images/services/[\w-]+-card', 'home', '(max-width: 1000px) 92vw, 340px'),   # home treatment cards
    (r'images/services/[\w-]+-card', None, '(max-width: 900px) 45vw, 270px'),       # "Other treatments" cards
    (r'images/services/[\w-]+-hero', None, '(max-width: 900px) 90vw, 460px'),       # treatment page photo
    (r'images/services/', None, '(max-width: 900px) 90vw, 540px'),                   # treatment galleries
    (r'images/products/', None, '(max-width: 900px) 45vw, 270px'),
    (r'images/michelle-rossouw\.', None, '(max-width: 700px) 90vw, 420px'),
    (r'images/lamelle-logo-hd\.', None, '(max-width: 900px) 65vw, 630px'),
]
STEPS = [320, 480, 640, 960, 1280, 1800]


def responsive(out, pages, webp):
    """Smaller WebP copies (name-640.webp ...) plus srcset/sizes, so phones download a phone-sized photo."""
    from PIL import Image
    made = {}

    def variants(rel):  # rel: the original images/... path in the repo
        if rel in made:
            return made[rel]
        im = Image.open(ROOT / rel)
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        base = re.sub(r'\.(jpe?g|png)$', '', rel, flags=re.I)
        items = []
        for w in [x for x in STEPS if x < im.width * 0.9]:
            name = f'{base}-{w}.webp'
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out / name, 'WEBP', quality=80, method=6)
            items.append(f'/{name} {w}w')
        items.append(f'/{webp.get(rel, rel)} {im.width}w')
        made[rel] = ', '.join(items)
        return made[rel]

    for f in pages:
        home = f == out / 'index.html'
        text = f.read_text(encoding='utf-8')

        def fix(m):
            tag = m.group(0)
            src = re.search(r'\ssrc="/(images/[^"]+)"', tag)
            if not src:
                return tag
            served = src.group(1)
            rel = next((k for k, v in webp.items() if v == served), served)
            for pattern, page, sizes in SIZES:
                if re.match(pattern, rel) and (page is None or (page == 'home') == home):
                    break
            else:
                return tag
            if not rel.lower().endswith(('.jpg', '.jpeg', '.png')):
                return tag
            tag = re.sub(r'\s(srcset|sizes)="[^"]*"', '', tag)
            return tag.replace('<img ', f'<img srcset="{variants(rel)}" sizes="{sizes}" ', 1)

        text = re.sub(r'<img\s[^>]*>', fix, text)
        f.write_text(text, encoding='utf-8')
    print(f'  responsive: {len(made)} photos get phone and tablet sizes')


def check(out):
    problems = []
    for f in sorted(out.rglob('*.html')):
        text = f.read_text(encoding='utf-8')
        rel = f.relative_to(out)
        for bad in LEFTOVERS:
            if bad in text:
                problems.append(f'{rel}: still contains "{bad}"')
        if len(re.findall(r'<h1[\s>]', text)) != 1:
            problems.append(f'{rel}: should have exactly one <h1>')
        refs = re.findall(r'\s(?:href|src)="(/[^"#?]*)', text)
        refs += [p.strip().split(' ')[0] for s in re.findall(r'\ssrcset="([^"]*)"', text) for p in s.split(',')]
        for ref in refs:
            path = out / ref.lstrip('/')
            if not (path.is_file() or (path / 'index.html').is_file()):
                problems.append(f'{rel}: missing {ref}')
    if problems:
        raise SystemExit('Problems:\n  ' + '\n  '.join(sorted(set(problems))))
    print(f'Checked: {len(list(out.rglob("*.html")))} pages, every local link and file is there.')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--out', type=Path, default=DEFAULT_OUT, help='output folder (default: %(default)s)')
    ap.add_argument('--serve', action='store_true', help='serve the build on http://localhost:8766 afterwards')
    a = ap.parse_args()
    print(f'Building the live site in {a.out}')
    build(a.out)
    if a.serve:
        print('Serving on http://localhost:8766 (Ctrl+C to stop)')
        http.server.ThreadingHTTPServer(('127.0.0.1', 8766), functools.partial(Quiet, directory=str(a.out))).serve_forever()


if __name__ == '__main__':
    main()
