"""Build the client review preview of the full Fine Lines site and publish it to GitHub Pages.

The preview is the mockup with its review notes layer (mockup/review.js), moved to the site root so
the link Michelle gets is https://<owner>.github.io/<repo>/ instead of .../mockup/. It is built in its
own folder with its own git repo, so the live site's repo (Netlify, finelinesaesthetic.co.za) never
gets the review layer.

First publish (create the GitHub repo first, public and empty):
    python mockup/publish_preview.py --repo https://github.com/OWNER/REPO.git --push
Later rounds, after changing the mockup:
    python mockup/publish_preview.py --push
Build only, to check it locally:
    python mockup/publish_preview.py
"""
import argparse
import re
import shutil
import subprocess
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent       # Fine Lines Aesthetic Salon/site/
MOCKUP = ROOT / 'mockup'
DEFAULT_OUT = ROOT.parent / 'site-preview'    # sibling folder, outside the live site's repo

MOCKUP_FILES = ['index.html', 'treatment.html', 'shop.html', 'mockup.css', 'mockup.js', 'review.js']
SITE_FILES = ['css/styles.css', 'js/main.js', 'privacy.html', 'terms.html']
LEGAL_PAGES = ['privacy.html', 'terms.html']
# Treatments parked in mockup/parked/: their photos stay on the Mac and out of every build
PARKED_IMAGES = ['facial-wax-tint-']

README = """# Fine Lines Aesthetic Salon: website preview

Client review copy of the full Fine Lines website. Sections that still need Michelle's OK have a
"Change this text" button, and her notes go to Dyllan from the "My notes" panel.

Built from `site/mockup` (branch `full-site`) by `mockup/publish_preview.py`. Don't edit files here:
change the mockup and publish again. The live site (finelinesaesthetic.co.za) is a separate repo.
"""


def read(path):
    return path.read_bytes().decode('utf-8')


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(text.encode('utf-8'))


def newline(text):
    return '\r\n' if '\r\n' in text else '\n'


def git(out, *args, check=True):
    print('  $ git ' + ' '.join(args))
    return subprocess.run(['git', *args], cwd=out, check=check)


def git_value(out, *args):
    r = subprocess.run(['git', *args], cwd=out, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ''


def pages_url(remote):
    m = re.match(r'(?:https://github\.com/|git@github\.com:)([^/]+)/(.+?)(?:\.git)?/?$', remote)
    return f'https://{m.group(1).lower()}.github.io/{m.group(2)}/' if m else ''


def build(out):
    out.mkdir(parents=True, exist_ok=True)
    for item in out.iterdir():  # clear the last build, keep the git history
        if item.name == '.git':
            continue
        shutil.rmtree(item) if item.is_dir() else item.unlink()

    for name in MOCKUP_FILES:   # mockup pages move to the root, so ../css/ becomes css/
        write(out / name, read(MOCKUP / name).replace('../', ''))
    for rel in SITE_FILES:
        (out / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / rel, out / rel)
    shutil.copytree(ROOT / 'images', out / 'images', ignore=lambda d, names: [
        n for n in names if any(n.startswith(p) for p in PARKED_IMAGES)])

    for name in LEGAL_PAGES:    # copies of live pages: keep this duplicate out of search results
        html = read(out / name)
        if 'name="robots"' not in html:
            tag = newline(html) + '    <meta name="robots" content="noindex" />'
            write(out / name, re.sub(r'(<meta charset="utf-8"\s*/?>)', lambda m: m.group(1) + tag, html, count=1))

    write(out / '.nojekyll', '')
    write(out / 'README.md', README)


def add_share_tags(out, url):
    """Gives the link a proper preview card when it's sent on WhatsApp."""
    page = out / 'index.html'
    html = read(page)
    nl = newline(html)
    tags = [
        '<meta property="og:type" content="website" />',
        '<meta property="og:title" content="Fine Lines Aesthetic Salon: website preview" />',
        '<meta property="og:description" content="The full website, ready for your notes." />',
        f'<meta property="og:image" content="{url}images/og-image.jpg" />',
        f'<meta property="og:url" content="{url}" />',
    ]
    write(page, html.replace('</title>', '</title>' + ''.join(nl + '    ' + t for t in tags), 1))


def check(out):
    """Every local file the pages point to must exist in the build."""
    problems = set()
    for f in sorted(out.glob('*.html')) + [out / 'mockup.js', out / 'review.js']:
        text = read(f)
        if '../' in text:
            problems.add(f'{f.name}: still has ../ paths')
        refs = re.findall(r'(?:src|href)=["\']([^"\']+)["\']', text)
        refs += re.findall(r'["\']((?:images|css|js)/[^"\'?#\s]+)', text)
        for ref in refs:
            path = ref.split('#')[0].split('?')[0]
            if not path or ':' in path or path.startswith('//') or ' ' in path or '+' in path:
                continue
            if not (out / path).exists():
                problems.add(f'{f.name}: missing {path}')
    return sorted(problems)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--out', type=Path, default=DEFAULT_OUT, help='preview folder (default: %(default)s)')
    ap.add_argument('--repo', help='GitHub repo URL for the preview, needed on the first publish')
    ap.add_argument('--push', action='store_true', help='commit the build and push it to GitHub')
    ap.add_argument('--message', default=f'Preview build {datetime.now():%Y-%m-%d %H:%M}', help='commit message')
    args = ap.parse_args()
    out = args.out.resolve()

    if out == ROOT or ROOT in out.parents:
        sys.exit('The preview folder must be outside the live site repo.')

    if args.repo or args.push:
        out.mkdir(parents=True, exist_ok=True)
        if not (out / '.git').exists():
            git(out, 'init', '--quiet')
            git(out, 'symbolic-ref', 'HEAD', 'refs/heads/main')
        if args.repo:
            verb = 'set-url' if git_value(out, 'remote', 'get-url', 'origin') else 'add'
            git(out, 'remote', verb, 'origin', args.repo)

    print(f'Building the preview in {out}')
    build(out)
    remote = git_value(out, 'remote', 'get-url', 'origin') if (out / '.git').exists() else ''
    url = pages_url(remote)
    if url:
        add_share_tags(out, url)

    problems = check(out)
    for p in problems:
        print('  ! ' + p)
    if problems and args.push:
        sys.exit('Not pushing: fix the problems above first.')

    if args.push:
        if not remote:
            sys.exit('No GitHub repo set. Run once with --repo https://github.com/OWNER/REPO.git')
        git(out, 'add', '-A')
        if git_value(out, 'status', '--porcelain'):
            git(out, 'commit', '--quiet', '-m', args.message)
        else:
            print('  Nothing changed since the last publish.')
        # A repo created with a README or licence has its own first commit: keep it, this build wins any clash.
        fetched = git(out, 'fetch', '--quiet', 'origin', check=False).returncode == 0
        if fetched and git_value(out, 'rev-parse', '--verify', '--quiet', 'origin/main') \
                and not git_value(out, 'merge-base', 'HEAD', 'origin/main'):
            git(out, 'merge', '--quiet', '--allow-unrelated-histories', '-X', 'ours',
                '-m', 'Keep the files GitHub created', 'origin/main')
        git(out, 'push', '-u', 'origin', 'main')

    print('\nPushed.' if args.push else '\nBuilt, not pushed.')
    if url:
        print(f'Client link: {url}')
        print('It goes live once GitHub Pages is on: repo Settings > Pages > Deploy from a branch > main > / (root).')
    if problems:
        sys.exit(1)


if __name__ == '__main__':
    main()
