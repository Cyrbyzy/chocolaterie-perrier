#!/usr/bin/env python3
"""Audit: imgs missing alt, and internal hrefs pointing to non-existent dist routes."""
import re, os

os.chdir(os.path.expanduser('~/Desktop/chocolaterie-perrier'))
no_alt, empty_alt, bad_links = 0, 0, set()
total_imgs = 0
for root, dirs, files in os.walk('dist'):
    for f in files:
        if not f.endswith('.html'):
            continue
        path = os.path.join(root, f)
        html = open(path, encoding='utf-8', errors='ignore').read()
        for img in re.findall(r'<img\b[^>]*>', html):
            total_imgs += 1
            if 'alt=' not in img:
                no_alt += 1
                print(f"NO ALT in {path}: {img[:100]}")
            elif re.search(r'alt="(\s*)"', img):
                empty_alt += 1
        for href in re.findall(r'href="(/[a-zA-Z0-9\-_/.]*)"', html):
            if href.startswith('/wp-content') or href.startswith('/images') or href.startswith('/styles'):
                continue
            p = href.rstrip('/')
            if p and not os.path.exists(f'dist{p}/index.html') and not os.path.exists(f'dist{p}'):
                bad_links.add((path, href))

print(f"total imgs: {total_imgs}, no alt attr: {no_alt}, empty alt: {empty_alt}")
print(f"bad internal links: {len(bad_links)}")
for path, href in sorted(bad_links)[:20]:
    print(f"  {path} -> {href}")
