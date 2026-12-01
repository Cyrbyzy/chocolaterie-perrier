#!/usr/bin/env python3
"""Check every local asset referenced in dist/*.html exists in public/ or dist/."""
import re, os, sys

os.chdir(os.path.expanduser('~/Desktop/chocolaterie-perrier'))
missing = {}
checked = 0
for root, dirs, files in os.walk('dist'):
    for f in files:
        if not f.endswith('.html'):
            continue
        path = os.path.join(root, f)
        html = open(path, encoding='utf-8', errors='ignore').read()
        for m in re.findall(r'(?:src|href)="(/[^"]+)"', html):
            if m.startswith('//'):
                continue
            p = m.split('?')[0].split('#')[0]
            if not p or p == '/':
                continue
            checked += 1
            if not os.path.exists('public' + p) and not os.path.exists('dist' + p):
                missing.setdefault(p, []).append(path)

print(f"checked {checked} local refs, {len(missing)} missing assets")
for p, refs in sorted(missing.items()):
    print(f"  MISSING {p}  <- {len(refs)} pages, e.g. {refs[0]}")
sys.exit(1 if missing else 0)
