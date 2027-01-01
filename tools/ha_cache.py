#!/usr/bin/env python3
"""Prépare tous les flux pour la version web servie par Home Assistant.

Dans un navigateur, la plupart des sites refusent la lecture directe de leur
flux (CORS) et les passerelles publiques gratuites tombent en panne. Ce script
lit les flux ici, garde les 12 derniers articles de chacun et écrit un fichier
par catégorie : <dest>/data/cache/<categorie>.json = {at, feeds: {url: xml}}.
L'appli les lit sur la même adresse qu'elle : ni passerelle, ni attente.

Seules les adresses de www/data/feeds.json sont lues (aucun proxy ouvert).
Un flux en panne garde sa dernière version connue (7 jours au plus).

À lancer toutes les 30 min. Google Actu n'est relu que toutes les heures et les
podcasts, plus lourds, toutes les 3 h (--tout : tout relire maintenant).
"""
import concurrent.futures
import fcntl
import gzip
import json
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = os.environ.get('FLUX_DEST', '/home/laurent/homeassistant-config/www/flux-rss')
OUT = os.path.join(DEST, 'data', 'cache')
PER_FEED = 12                 # même valeur que PER_FEED dans app.js
MAX_READ = 1_500_000          # un flux de podcasts peut peser 10 Mo : le début suffit
KEEP = 7 * 86400
UA = 'Mozilla/5.0 (compatible; FluxRSS/1.0)'


def fetch(url):
    req = urllib.request.Request(url, headers={
        'User-Agent': UA, 'Accept-Encoding': 'gzip',
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*;q=0.5'})
    with urllib.request.urlopen(req, timeout=12) as r:
        raw = r.read(MAX_READ)
        if r.headers.get('Content-Encoding') == 'gzip':
            import zlib
            # Lecture tronquée possible : décompression tolérante, et bornée.
            raw = zlib.decompressobj(31).decompress(raw, 6_000_000)
        charset = r.headers.get_content_charset()
    return raw, charset


def trim(raw, charset=None):
    """XML complet -> XML minimal : racine (espaces de noms) + 12 articles."""
    m = re.search(rb'<\?xml[^>]*encoding=["\']([\w-]+)', raw[:300])
    enc = (m.group(1).decode() if m else charset) or 'utf-8'
    try:
        text = raw.decode(enc, 'replace')
    except LookupError:
        text = raw.decode('utf-8', 'replace')
    root = re.search(r'<(rss|feed|rdf:RDF)\b[^>]*>', text)
    if not root:
        return None
    items = re.findall(r'<(item|entry)\b(?:\s[^>]*)?>.*?</\1>', text, re.S)
    if not items:
        return None
    blocks = []
    for it in re.finditer(r'<(item|entry)\b(?:\s[^>]*)?>.*?</\1>', text, re.S):
        # Texte intégral jamais affiché par l'appli, et de loin le plus lourd.
        blocks.append(re.sub(r'<content:encoded\b.*?</content:encoded>', '', it.group(0), flags=re.S))
        if len(blocks) == PER_FEED:
            break
    tag = root.group(1)
    inner = ''.join(blocks)
    if tag == 'rss':
        inner = '<channel>' + inner + '</channel>'
    return '<?xml version="1.0"?>' + root.group(0) + inner + '</' + tag + '>'


def write(path, data):
    body = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()
    # .gz voisin : servi tel quel par Home Assistant aux navigateurs (4 à 5 fois moins lourd).
    for p, b in ((path + '.gz', gzip.compress(body, 6)), (path, body)):
        with open(p + '.tmp', 'wb') as f:
            f.write(b)
        os.replace(p + '.tmp', p)
    return len(body)


def main():
    everything = '--tout' in sys.argv
    os.makedirs(OUT, exist_ok=True)
    lock = open(os.path.join(ROOT, 'tools', '.ha_cache.lock'), 'w')
    try:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        print('déjà en cours')
        return 0
    cats = json.load(open(os.path.join(ROOT, 'www/data/feeds.json'), encoding='utf-8'))['categories']
    now, want = int(time.time()), {}
    for c in cats:
        for k in ('feeds', 'feeds_en', 'feeds_changelog'):
            for f in c.get(k) or []:
                if not f.get('off'):
                    want[f['url']] = bool(f.get('pod')) and want.get(f['url'], True)

    last = {}
    for c in cats:
        try:
            last.update(json.load(open(os.path.join(OUT, c['id'] + '.json'), encoding='utf-8')).get('seen', {}))
        except (OSError, ValueError):
            pass

    def due(url, pod):
        wait = 10800 if pod else 3600 if 'news.google.com' in url else 0
        return everything or now - last.get(url, 0) >= wait - 300

    def job(url):
        try:
            return url, trim(*fetch(url)), ''
        except Exception as e:  # un flux en panne ne doit jamais bloquer les autres
            return url, None, str(e)[:80]

    t0, got, bad = time.time(), {}, []
    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        for url, xml, err in pool.map(job, [u for u, pod in want.items() if due(u, pod)]):
            if xml:
                got[url] = xml
            else:
                bad.append((url, err or 'aucun article'))
    if not got:
        print(time.strftime('%F %T'), 'AUCUN flux lu : réseau coupé ? fichiers conservés')
        return 1
    size = written = 0
    for c in cats:
        if not re.fullmatch(r'[\w-]+', c['id']):
            continue
        path = os.path.join(OUT, c['id'] + '.json')
        try:
            old = json.load(open(path, encoding='utf-8'))
        except (OSError, ValueError):
            old = {}
        feeds, seen = {}, {}
        for k in ('feeds', 'feeds_en', 'feeds_changelog'):
            for f in c.get(k) or []:
                u = f['url']
                if u in got:
                    feeds[u], seen[u] = got[u], now
                elif u in old.get('feeds', {}) and now - old.get('seen', {}).get(u, 0) < KEEP:
                    feeds[u], seen[u] = old['feeds'][u], old['seen'][u]
        # Rien de neuf : ne pas user le disque de Home Assistant pour rien.
        if feeds == old.get('feeds') and not any(u in got and 'news.google.com' in u or want.get(u) and u in got for u in feeds) and now - old.get('at', 0) < 6 * 3600:
            continue
        size += write(path, {'at': now, 'seen': seen, 'feeds': feeds})
        written += 1
    print(time.strftime('%F %T'), f'{len(got)} flux, {len(bad)} en panne, {written} fichiers ({size // 1024} Ko) écrits, {time.time() - t0:.0f} s')
    for u, e in bad:
        print('   ', e, u)
    return 0


if __name__ == '__main__':
    sys.exit(main())
