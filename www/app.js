'use strict';

/* ---------- config ---------- */
const APP_VERSION = '5.64';
const GITHUB_REPO = 'laurentsar/flux-rss';
const PALETTE = ['#ef4444','#2563eb','#16a34a','#9333ea','#ea580c','#0891b2','#db2777','#4f46e5'];
const CAT_COLORS = {
  trends:['#EA4335','#7F1D1D'],
  ve:['#E31937','#7A0D1C'], vr:['#00BCD4','#00626E'], cyber:['#E67E22','#8A4A10'],
  ia:['#6366F1','#312E81'], rugby:['#16A34A','#0B5D2A'], domotique:['#0EA5E9','#075985'],
  solaire:['#F59E0B','#92600A'], deals_fr:['#27AE60','#145F34'], anglais:['#1E3A8A','#0C1E4A'],
  jeux:['#8b5cf6','#4c1d95'], voyage:['#0D9488','#0F5D57'], youtube:['#FF0000','#7A0B0B'], deals_voyage:['#EA580C','#7C2D12'],
  podcasts:['#7C3AED','#3B0764'], tesla:['#CC0000','#7A0000'],
  placement:['#D97706','#78350F'],
  bricolage:['#B45309','#6B2E00'], byd:['#0F766E','#083A38'],
  football:['#1E3A8A','#0C1E4A'],
  immobilier:['#C2410C','#6B2808'],
  agenda:['#6366F1','#312E81'],
  magazine:['#7B3F00','#3D1F00'],
};
const CAT_LABELS = {
  ve:'🚗 VE', rugby:'🏉 Rugby', cyber:'🔒 Cyber', ia:'🤖 IA',
  domotique:'🏠 Domotique', solaire:'☀️ Solaire', deals_fr:'💸 Deals',
  jeux:'🎮 Jeux', voyage:'✈️ Voyage', tesla:'⚡ Tesla',
  placement:'💰 Placement', bricolage:'🔨 Bricolage', byd:'🛠️ BYD',
  football:'⚽ Football',
  immobilier:'🏡 Immobilier',
};
/* --- stations webradio thématiques par catégorie --- */
const WEBRADIOS = {
  rugby:      [{n:'RMC',          e:'🎙️',u:'https://audio.bfmtv.com/rmc_128.mp3'},
               {n:'RTL',          e:'📻', u:'https://streaming.rtl.fr/RTL-1-44-128'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Europe 1',     e:'📡', u:'https://stream.europe1.fr/europe1.mp3'}],
  football:   [{n:'RMC',          e:'🎙️',u:'https://audio.bfmtv.com/rmc_128.mp3'},
               {n:'RTL',          e:'📻', u:'https://streaming.rtl.fr/RTL-1-44-128'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Europe 1',     e:'📡', u:'https://stream.europe1.fr/europe1.mp3'}],
  ia:         [{n:'France Culture',e:'📖',u:'https://icecast.radiofrance.fr/franceculture-midfi.mp3'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Fip',          e:'🎵', u:'https://icecast.radiofrance.fr/fip-midfi.mp3'}],
  cyber:      [{n:'France Culture',e:'📖',u:'https://icecast.radiofrance.fr/franceculture-midfi.mp3'},
               {n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'}],
  ve:         [{n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Fip Electro',  e:'⚡', u:'https://icecast.radiofrance.fr/fipelectro-midfi.mp3'}],
  tesla:      [{n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Fip Electro',  e:'⚡', u:'https://icecast.radiofrance.fr/fipelectro-midfi.mp3'}],
  vr:         [{n:"Mouv'",        e:'🎤', u:'https://icecast.radiofrance.fr/mouv-midfi.mp3'},
               {n:'Fip Electro',  e:'⚡', u:'https://icecast.radiofrance.fr/fipelectro-midfi.mp3'},
               {n:'France Culture',e:'📖',u:'https://icecast.radiofrance.fr/franceculture-midfi.mp3'}],
  domotique:  [{n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Fip',          e:'🎵', u:'https://icecast.radiofrance.fr/fip-midfi.mp3'},
               {n:'France Culture',e:'📖',u:'https://icecast.radiofrance.fr/franceculture-midfi.mp3'}],
  solaire:    [{n:'France Info',  e:'📡', u:'https://icecast.radiofrance.fr/franceinfo-midfi.mp3'},
               {n:'France Culture',e:'📖',u:'https://icecast.radiofrance.fr/franceculture-midfi.mp3'},
               {n:'Fip',          e:'🎵', u:'https://icecast.radiofrance.fr/fip-midfi.mp3'}],
  deals_fr:   [{n:"Mouv'",        e:'🎤', u:'https://icecast.radiofrance.fr/mouv-midfi.mp3'},
               {n:'Skyrock',      e:'🎸', u:'https://icecast.skyrock.fm/haut-debit/skyrock-mp3-128k.mp3'},
               {n:'Fip Groove',   e:'🎺', u:'https://icecast.radiofrance.fr/fipgroove-midfi.mp3'}],
  jeux:       [{n:"Mouv'",        e:'🎤', u:'https://icecast.radiofrance.fr/mouv-midfi.mp3'},
               {n:'Fip Electro',  e:'⚡', u:'https://icecast.radiofrance.fr/fipelectro-midfi.mp3'},
               {n:'Skyrock',      e:'🎸', u:'https://icecast.skyrock.fm/haut-debit/skyrock-mp3-128k.mp3'}],
  voyage:     [{n:'Fip',          e:'🌍', u:'https://icecast.radiofrance.fr/fip-midfi.mp3'},
               {n:'Fip Groove',   e:'🎺', u:'https://icecast.radiofrance.fr/fipgroove-midfi.mp3'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'}],
  placement:  [{n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'RTL',          e:'📻', u:'https://streaming.rtl.fr/RTL-1-44-128'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'}],
  bricolage:  [{n:'RTL',          e:'📻', u:'https://streaming.rtl.fr/RTL-1-44-128'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'Fip Rock',     e:'🎸', u:'https://icecast.radiofrance.fr/fiprock-midfi.mp3'}],
  immobilier: [{n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'RTL',          e:'📻', u:'https://streaming.rtl.fr/RTL-1-44-128'},
               {n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'}],
  byd:        [{n:'France Inter', e:'🇫🇷',u:'https://icecast.radiofrance.fr/franceinter-midfi.mp3'},
               {n:'BFM Business', e:'💼', u:'https://audio.bfmtv.com/bfmbusiness_128.mp3'},
               {n:'Fip',          e:'🎵', u:'https://icecast.radiofrance.fr/fip-midfi.mp3'}],
};

const PER_FEED = 12;       // articles gardés par flux
const MAX_SHOW = 60;       // articles affichés par catégorie
/* Repli CORS pour la version web (PWA navigateur) : le navigateur refuse la
 * lecture directe des flux qui n'envoient pas d'en-tête CORS, on passe donc par
 * une passerelle. Une seule passerelle = panne totale du site quand elle tombe
 * (allorigins a répondu 522 pendant des heures) → on en essaie plusieurs et on
 * mémorise celle qui a répondu pour ne pas repayer le timeout à chaque flux. */
/* Passerelle maison (Cloudflare Worker, cf. worker/proxy.js) : essayée en
 * premier quand elle est configurée. Laisser '' pour ne garder que les
 * passerelles publiques. Déploiement : worker/deploy.sh → reporter l'URL ici. */
const WORKER_PROXY = '';   // ex. 'https://flux-rss-proxy.<sous-domaine>.workers.dev/?url='

const PROXIES = [
  ...(WORKER_PROXY ? [(u) => WORKER_PROXY + encodeURIComponent(u)] : []),
  (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  (u) => 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u),
  (u) => 'https://proxy.cors.sh/' + u,
  (u) => 'https://api.cors.lol/?url=' + encodeURIComponent(u),
];
let proxyIdx = 0;          // dernière passerelle qui a fonctionné
const PROXY_MS = 9000;    // timeout par passerelle

const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const isVR = /OculusBrowser/i.test(navigator.userAgent);
if (isVR) document.body.classList.add('vr');

/* ---------- état ---------- */
let DATA = null;
let current = null;
let currentTab = 'news';   // 'news' = articles · 'pods' = podcasts
let RENDERED = [];
let lang = 'fr';
try{ lang = localStorage.getItem('srcLang') || 'fr'; }catch(e){}
let lastUpdated = '';
let _rlTop14Journees = [];
let _rlTop14Shown = 1;
let _rlTop14EspnEvents = [];
let _rlFarCache = {}; // clé de section ("cc"/"intl") -> HTML des matchs à venir lointains, masqués par défaut
let _proD2Journees = [];
let _proD2Shown = 1;
let _eliteOneJournees = [];
let _eliteOneShown = 1;
let _eliteOneSeason = ''; // saison réellement utilisée (peut différer de _rugbySeason, voir loadEliteOne)
let _rlCompHtml = {}; // clé compétition ("top14"/"prod2"/"xiii") -> HTML classement+résultats déjà généré
let _rlCompMode = localStorage.getItem('rlCompMode') || 'top14'; // compétition actuellement affichée dans le menu
const COMPS = ['top14','prod2','xiii'];
const COMP_LABELS = {top14:'🏆 Top 14', prod2:'🥈 Pro D2', xiii:'🏉 XIII'};
let _rugbySeason = ''; // saison en cours (ex "2025-2026"), pour déduire l'année des dates sans année (rugby à XIII)

/* ---------- articles lus (masqués une fois consultés) ---------- */
const READ_KEY = 'readArticles';
let READ = (() => { try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch (e) { return new Set(); } })();
function saveRead(){
  let arr = [...READ];
  if (arr.length > 3000) { arr = arr.slice(arr.length - 3000); READ = new Set(arr); }
  try { localStorage.setItem(READ_KEY, JSON.stringify(arr)); } catch (e) {}
}
function markRead(link){ if (link && !READ.has(link)) { READ.add(link); saveRead(); } }

/* sources actives d'une catégorie selon la langue choisie (repli FR) */
function feedsFor(cat){
  return (lang === 'en' && cat.feeds_en && cat.feeds_en.length) ? cat.feeds_en : (cat.feeds || []);
}

/* flux d'une catégorie pour l'onglet actif : articles (sans .pod) ou podcasts (.pod) */
function feedsForTab(cat, tab){
  const all = feedsFor(cat).filter(f => !f.off);
  return (tab === 'pods') ? all.filter(f => f.pod) : all.filter(f => !f.pod);
}
function hasPods(cat){ return feedsFor(cat).some(f => f.pod && !f.off); }
function hasNews(cat){ return feedsFor(cat).some(f => !f.pod && !f.off); }


const $ = (s) => document.querySelector(s);
const elCats = $('#cats'), elArticles = $('#articles'), elStatus = $('#status'), elRefresh = $('#refresh');
const elSubtabs = $('#subtabs');
const elRugbyLive = document.getElementById('rugby-live');
const elChangelogLive = document.getElementById('changelog-live');
const elFootballLive = document.getElementById('football-live');
const elPlacementLive = document.getElementById('placement-live');

/* ---------- réseau ---------- */

// Timeout fetch via AbortController (navigateur uniquement)
function fetchWithTimeout(url, opts={}, ms=10000){
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),ms);
  return fetch(url,{...opts,signal:ctrl.signal}).finally(()=>clearTimeout(t));
}

// Filet de sécurité plus large que fetchWithTimeout : quoi qu'il arrive à
// `promise` (accroc réseau, mode économie de batterie qui bride une requête
// au point qu'elle ne déclenche jamais son propre timeout interne, chaîne
// de plusieurs appels dont un reste bloqué...), on ne bloque jamais
// l'appelant au-delà de `ms` — on rend `fallback` à la place. Utilisé pour
// borner dans le pire cas les chargements Agenda / Rugby "direct".
function withDeadline(promise, ms, fallback){
  return Promise.race([
    promise,
    new Promise(resolve=>setTimeout(()=>resolve(fallback), ms)),
  ]);
}

// Détecte une connexion lente via Network Information API
function slowConnection(){
  const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  return !!(c && (c.saveData || /slow-2g|2g/.test(c.effectiveType||'')));
}

// Limiteur de concurrence : n requêtes max en parallèle
function makePool(n){
  let r=0; const q=[];
  const next=()=>{ if(r>=n||!q.length) return; r++; const{fn,res,rej}=q.shift(); fn().then(res,rej).finally(()=>{r--;next();}); };
  return fn=>new Promise((res,rej)=>{q.push({fn,res,rej});next();});
}

async function httpGet(url){
  if (isNative && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp){
    const r = await window.Capacitor.Plugins.CapacitorHttp.get({
      url, headers:{'User-Agent':'FluxRSS/1.0','Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'},
      responseType:'text', connectTimeout:8000, readTimeout:12000,
    });
    return typeof r.data === 'string' ? r.data : JSON.stringify(r.data);
  }

  if (!isNative && haMem[url]) return haMem[url];

  // navigateur : direct avec timeout court (la plupart des flux n'envoient pas
  // d'en-tête CORS et échouent tout de suite), puis repli sur les passerelles
  try{
    const r = await fetchWithTimeout(url, {redirect:'follow'}, 6000);
    if (r.ok) return await r.text();
    throw new Error('http '+r.status);
  }catch(e){
    return await viaProxy(url);
  }
}

/* Version web : les flux sont préparés par tools/ha_cache.py, un fichier par
 * catégorie (toutes les 30 min sur Home Assistant, toutes les heures sur GitHub
 * Pages). Sur Home Assistant (/local/flux-rss/), tout le reste (scores,
 * nouveautés) passe en plus par le relais HA flux_proxy, limité
 * à une liste d'hôtes ; absent → on retombe sur les passerelles publiques. */
const HA_WEB = !isNative && location.pathname.startsWith('/local/');
const haMem = {};           // url -> XML, pour les appels hors catégorie (nouveautés)
let haRelayOff = false;
async function haFeeds(catId){
  if (isNative) return {};
  try{
    const r = await fetchWithTimeout(`data/cache/${catId}.json?t=${Math.floor(Date.now()/120000)}`, {cache:'no-store'}, 10000);
    const feeds = r.ok ? (await r.json()).feeds || {} : {};
    return Object.assign(haMem, feeds) && feeds;
  }catch(e){ return {}; }
}
async function viaHa(url){
  if (!HA_WEB || haRelayOff) return null;
  try{
    const r = await fetchWithTimeout('/api/flux_proxy?url=' + encodeURIComponent(url), {credentials:'omit'}, 15000);
    if (r.status === 404) haRelayOff = true;   // relais pas installé
    return r.ok ? r : null;
  }catch(e){ return null; }
}

// Essaie les passerelles CORS en partant de la dernière qui a marché.
async function viaProxy(url, asJson=false){
  const ha = await viaHa(url);
  if (ha) return asJson ? await ha.json() : await ha.text();
  let lastErr;
  for (let i = 0; i < PROXIES.length; i++){
    const idx = (proxyIdx + i) % PROXIES.length;
    try{
      const r = await fetchWithTimeout(PROXIES[idx](url), {}, PROXY_MS);
      if (!r.ok) throw new Error('proxy '+r.status);
      const body = asJson ? await r.json() : await r.text();
      proxyIdx = idx;                       // celle-ci répond : on la garde
      return body;
    }catch(err){ lastErr = err; }
  }
  throw lastErr || new Error('aucune passerelle CORS disponible');
}

async function fetchJson(url){
  const BROWSER_UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  if (isNative && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp){
    try{
      const r = await window.Capacitor.Plugins.CapacitorHttp.get({
        url, headers:{'User-Agent':BROWSER_UA,'Accept':'application/json, */*'},
        responseType:'text', connectTimeout:8000, readTimeout:10000,
      });
      if (r.status && r.status >= 400) throw new Error('HTTP '+r.status);
      const text = typeof r.data === 'string' ? r.data : JSON.stringify(r.data);
      return JSON.parse(text);
    }catch(e){
      return await viaProxy(url, true);
    }
  }
  try{
    const r = await fetchWithTimeout(url, {headers:{'Accept':'application/json'}}, 10000);
    if (r.ok) return await r.json();
    throw new Error('http '+r.status);
  }catch(e){
    return await viaProxy(url, true);
  }
}

/* ---------- parsing RSS / Atom ---------- */
function txt(node, sel){ const n = node.querySelector(sel); return n ? (n.textContent||'').trim() : ''; }

function extractImage(itemEl, html){
  // media:content / media:thumbnail / enclosure
  const cands = itemEl.getElementsByTagName('*');
  for (const n of cands){
    const t = n.tagName.toLowerCase();
    if ((t==='media:content'||t==='media:thumbnail') && n.getAttribute('url')) return n.getAttribute('url');
    if (t==='enclosure' && (n.getAttribute('type')||'').startsWith('image')) return n.getAttribute('url');
    if (t==='itunes:image' && n.getAttribute('href')) return n.getAttribute('href');
  }
  const m = (html||'').match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : '';
}

function extractAudio(itemEl){
  // enclosure / media:content de type audio
  const cands = itemEl.getElementsByTagName('*');
  for (const n of cands){
    const t = n.tagName.toLowerCase();
    const type = (n.getAttribute && (n.getAttribute('type')||n.getAttribute('medium'))) || '';
    if ((t==='enclosure'||t==='media:content') && /audio|mpeg|mp3|m4a|ogg/i.test(type) && n.getAttribute('url'))
      return n.getAttribute('url');
  }
  return '';
}

function parseFeed(xmlText, source, kind){
  let doc;
  try{ doc = new DOMParser().parseFromString(xmlText, 'text/xml'); }catch(e){ return []; }
  if (doc.querySelector('parsererror')) {
    try{ doc = new DOMParser().parseFromString(xmlText, 'text/html'); }catch(e){ return []; }
  }
  const out = [];
  const items = doc.querySelectorAll('item, entry');
  items.forEach((it) => {
    const title = txt(it,'title');
    let link = txt(it,'link');
    const la = it.querySelector('link');
    if ((!link || link.length<4) && la && la.getAttribute('href')) link = la.getAttribute('href');
    const date = txt(it,'pubDate') || txt(it,'published') || txt(it,'updated') || txt(it,'date');
    const rawSummary = txt(it,'description') || txt(it,'summary') || txt(it,'content') || '';
    const image = extractImage(it, rawSummary);
    const summary = rawSummary.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
    const audio = kind ? extractAudio(it) : '';
    if (title && link) out.push({ title, link, date, ts: Date.parse(date)||0, summary, image, source, kind: kind||'news', audio });
  });
  return out.slice(0, PER_FEED);
}

/* Dernier recours navigateur : rss2json lit le flux côté serveur et renvoie du
 * JSON déjà en-têté CORS. Utilisé seulement quand toutes les passerelles
 * brutes ont échoué (l'APK n'en a jamais besoin). */
async function fetchViaRss2json(url, source, kind){
  const api = 'https://api.rss2json.com/v1/api.json?count=' + PER_FEED +
              '&rss_url=' + encodeURIComponent(url);
  const r = await fetchWithTimeout(api, {}, 12000);
  if (!r.ok) throw new Error('rss2json '+r.status);
  const d = await r.json();
  if (!d || d.status !== 'ok' || !Array.isArray(d.items)) throw new Error('rss2json ko');
  return d.items.map(it => {
    // rss2json renvoie "2026-08-04 09:12:33" (UTC) : Date.parse échoue sur
    // Safari sans le T ni le Z.
    const date = String(it.pubDate||'').replace(' ', 'T').replace(/Z?$/, 'Z');
    const rawSummary = it.description || it.content || '';
    const enc = it.enclosure || {};
    const audio = (kind && /audio|mpeg|mp3|m4a|ogg/i.test(enc.type||'') && enc.link) ? enc.link : '';
    return {
      title: it.title || '',
      link: it.link || '',
      date,
      ts: Date.parse(date) || 0,
      summary: rawSummary.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(),
      image: it.thumbnail || (/^image/i.test(enc.type||'') ? enc.link : '') ||
             ((rawSummary.match(/<img[^>]+src=["']([^"']+)["']/i)||[])[1] || ''),
      source,
      kind: kind || 'news',
      audio,
    };
  }).filter(it => it.title && it.link);
}

/* ---------- rugby live (classements + résultats via Wikipedia) ---------- */
function rugbySeason(){
  const m = new Date().getMonth(); // 0=jan
  const y = new Date().getFullYear();
  const start = m >= 7 ? y : y - 1; // saison commence en août
  return `${start}-${start+1}`;
}

function wikiUrl(page, section){
  return `https://fr.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(page)}&prop=text&section=${section}&format=json&origin=*`;
}

// Helpers Wikipedia partagés (avec timeout, contrairement à un fetch() nu) :
// utilisés par toutes les pages de compétition (Top 14, Pro D2, U20,
// Championnat des nations) pour lister les sections puis lire leur contenu.
async function fetchWikiSections(page){
  try{
    const d = await fetchWithTimeout(`https://fr.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(page)}&prop=sections&format=json&origin=*`, {}, 10000).then(r=>r.json());
    return d?.parse?.sections||[];
  }catch(e){ return []; }
}
async function fetchWikiSection(page, idx){
  return fetchWithTimeout(wikiUrl(page, idx), {}, 10000).then(r=>r.json());
}

function parseWikitables(html, selector='table.wikitable'){
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const tables = [];
  tmp.querySelectorAll(selector).forEach(tbl => {
    const rows = [];
    tbl.querySelectorAll('tr').forEach(tr => {
      const cells = [];
      tr.querySelectorAll('td,th').forEach(td => {
        let txt = td.textContent.replace(/\s+/g,' ').trim();
        // Modèle wikitext parfois cassé (match pas encore joué) : la cellule
        // contient littéralement l'attribut style au lieu d'être vide.
        if (/^style\s*=/.test(txt)) txt = '';
        cells.push(txt);
      });
      if (cells.length) rows.push(cells);
    });
    if (rows.length > 1) tables.push(rows);
  });
  return tables;
}

// Variante de parseWikitables qui associe à chaque tableau la date qui le
// précède dans la page (ex : "samedi 5 et dimanche 6 septembre 2026" avant
// le tableau des résultats d'une journée) — le tableau lui-même ne contient
// jamais la date, seulement les scores.
function parseWikitablesWithDates(html, selector='table.wikitable'){
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const tables = [];
  tmp.querySelectorAll(selector).forEach(tbl => {
    const rows = [];
    tbl.querySelectorAll('tr').forEach(tr => {
      const cells = [];
      tr.querySelectorAll('td,th').forEach(td => {
        let txt = td.textContent.replace(/\s+/g,' ').trim();
        if (/^style\s*=/.test(txt)) txt = '';
        cells.push(txt);
      });
      if (cells.length) rows.push(cells);
    });
    if (rows.length <= 1) return;
    let date = '';
    let prev = tbl.previousElementSibling, hops = 0;
    while (prev && hops < 3){
      if (prev.tagName === 'P'){ date = prev.textContent.replace(/\s+/g,' ').trim(); break; }
      if (prev.tagName === 'DL') break; // marqueur "Nre journée" atteint : pas de date pour ce tableau
      prev = prev.previousElementSibling;
      hops++;
    }
    tables.push({rows, date});
  });
  return tables;
}

function parsePts(row){
  return parseInt((row[row.length-1]||'').replace(/[^\d]/g,''))||0;
}

function renderRLStandings(rows, label, maxRows=14, topN=6, botN=2){
  if (!rows || rows.length < 2) return '';
  const total = Math.min(rows.length - 1, maxRows);
  const body = rows.slice(1, total+1).map((r,i)=>{
    const rank = parseInt(r[0])||i+1;
    const club = (r[1]||'').replace(/\s+[A-ZTCPBMR]+\d*$/, '').trim();
    const cls = rank<=topN?'rl-top':botN>0&&rank>total-botN?'rl-bot':'';
    return `<tr class="${cls}"><td>${rank}</td><td class="rl-club">${esc(club)}</td><td>${r[2]||'-'}</td><td>${r[3]||'-'}</td><td>${r[4]||'-'}</td><td>${r[5]||'-'}</td><td><b>${parsePts(r)}</b></td></tr>`;
  }).join('');
  return `<details class="rl-section">
    <summary class="rl-sh">🏆 ${esc(label)}</summary>
    <div class="rl-table-wrap"><table class="rl-table">
      <thead><tr><th>#</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th><th>Pts</th></tr></thead>
      <tbody>${body}</tbody>
    </table></div>
  </details>`;
}

// Dernière journée (index 0-based) contenant au moins un score déjà joué.
// -1 si la saison n'a pas encore commencé.
function lastPlayedRound(tables){
  let idx = -1;
  tables.forEach((t, i)=>{
    const played = t.rows.some(r=>{
      if (r.length < 4) return false;
      const [hs, as_] = r.length < 5 ? [r[1], r[2]] : [r[2], r[3]];
      return hs!=='' && as_!=='' && !isNaN(parseInt(hs)) && !isNaN(parseInt(as_));
    });
    if (played) idx = i;
  });
  return idx;
}

const MOIS_FR = {janvier:0,février:1,mars:2,avril:3,mai:4,juin:5,juillet:6,août:7,septembre:8,octobre:9,novembre:10,décembre:11};
// Extrait la DERNIÈRE date complète mentionnée dans le texte d'une journée
// (ex : "samedi 5 et dimanche 6 septembre 2026" → 6 septembre 2026), seule
// date réellement exploitable puisque Wikipédia n'associe qu'une plage de
// jours à toute la journée, jamais une date par match.
// `season` (ex "2025-2026") sert à déduire l'année quand le texte n'en
// donne aucune (ex. rugby à XIII : "27-28 septembre", sans année).
function parseRoundEndDate(text, season){
  if (!text) return null;
  const reY = /(\d{1,2})\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+(\d{4})/gi;
  let m, last=null;
  while ((m = reY.exec(text))) last = m;
  if (last){
    const month = MOIS_FR[last[2].toLowerCase()];
    if (month!=null) return new Date(parseInt(last[3]), month, parseInt(last[1]), 23, 59, 59);
  }
  const reNoY = /(?:(\d{1,2})-)?(\d{1,2})\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/i;
  const m2 = text.match(reNoY);
  if (m2 && season){
    const parts = season.split('-').map(Number);
    const [y1,y2] = parts;
    const month = MOIS_FR[m2[3].toLowerCase()];
    if (month!=null && y1 && y2){
      // juil.-déc. = 1re année de la saison, janv.-juin = 2e année.
      const year = month>=6 ? y1 : y2;
      return new Date(year, month, parseInt(m2[2]), 23, 59, 59);
    }
  }
  return null;
}
// Journée à afficher par défaut : la dernière jouée reste affichée au moins
// 3 jours après sa date (le temps de la commenter/revivre le week-end)
// avant de basculer sur la suivante — au lieu de basculer dès qu'un score
// y est inscrit, ce qui pouvait arriver en plein milieu du week-end de jeu.
function currentRoundIdx(tables, season){
  const total = tables.length;
  const lastPlayed = lastPlayedRound(tables);
  if (lastPlayed < 0) return 0;
  const DWELL = 3*24*3600*1000;
  const end = parseRoundEndDate(tables[lastPlayed].date, season);
  const stillDwelling = end ? (Date.now() <= end.getTime() + DWELL) : false;
  return Math.min(stillDwelling ? lastPlayed : lastPlayed+1, total-1);
}

// Wikipédia n'abrège pas les noms d'équipes de la même façon qu'ESPN
// ("Toulouse" vs "Stade Toulousain", "Paris" vs "Stade Francais Paris"...) :
// on normalise vers une clé commune pour pouvoir rapprocher un match du
// tableau Wikipédia de l'évènement ESPN correspondant (qui, lui, porte
// l'heure exacte du coup d'envoi).
function rugbyTeamKey(name){
  const s = slug(name, '');
  if (s === 'toulouse') return 'toulousain';
  return s;
}
function rugbyTeamsMatch(a, b){
  const ka = rugbyTeamKey(a), kb = rugbyTeamKey(b);
  if (!ka || !kb) return false;
  return ka === kb || ka.includes(kb) || kb.includes(ka);
}
// Retrouve, parmi les évènements ESPN Top 14, celui qui correspond à ce
// match (Wikipédia ne donne qu'une date par journée, pas par match, et son
// tableau n'est mis à jour qu'après la rencontre — pendant le match, ESPN
// est la seule source à jour).
function matchEspnEvent(home, away, espnEvents){
  return (espnEvents||[]).find(ev=>
    (rugbyTeamsMatch(home, ev.homeTeam?.name) && rugbyTeamsMatch(away, ev.awayTeam?.name)) ||
    (rugbyTeamsMatch(home, ev.awayTeam?.name) && rugbyTeamsMatch(away, ev.homeTeam?.name))
  );
}
function fmtKickoff(ts){
  if (!ts) return '';
  return new Date(ts*1000).toLocaleString('fr-FR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).replace('.','');
}

function renderRLResults(tables, label, count=2, espnEvents=[], key='top14', season=''){
  if (!tables || !tables.length) return '';
  const total = tables.length;
  // Le calendrier complet de la saison est publié dès le début (journées
  // futures encore vides) : on ancre l'affichage sur la journée en cours,
  // gardée au moins 3 jours après sa date (voir currentRoundIdx) plutôt que
  // sur la fin du tableau qui peut être à des mois de distance.
  const currentIdx = currentRoundIdx(tables, season);
  const shown = Math.min(count, currentIdx + 1);
  const startIdx = currentIdx + 1 - shown;
  const recent = tables.slice(startIdx, currentIdx + 1);
  let hasLive = false;
  const matchesHtml = recent.map((t, ji)=>{
    const jn = startIdx + ji + 1;
    const cards = t.rows.map(r=>{
      if (r.length < 4) return '';
      // Certaines compétitions (rugby à XIII) publient un tableau à 4
      // colonnes (pas de colonnes "essais" en périphérie) : home/away sont
      // alors en 0/3 au lieu de 1/4.
      const short = r.length < 5;
      const home = short ? r[0] : r[1], away = short ? r[3] : r[4];
      let hs = short ? r[1] : r[2], as_ = short ? r[2] : r[3];
      const wikiPlayed = hs!=='' && as_!=='' && !isNaN(parseInt(hs)) && !isNaN(parseInt(as_));
      // Tant que Wikipédia n'a pas encore inscrit le score (match en cours
      // ou tout juste terminé), on affiche celui d'ESPN — la même source
      // que le bandeau "en direct" — pour ne plus jamais se contredire.
      const espnMatch = wikiPlayed ? null : matchEspnEvent(home, away, espnEvents);
      const live = !!espnMatch && espnMatch.status?.type==='inprogress';
      const espnFinished = !!espnMatch && espnMatch.status?.type==='finished';
      if (live) hasLive = true;
      if (espnMatch && (live || espnFinished)){
        const swapped = rugbyTeamsMatch(home, espnMatch.awayTeam?.name) && !rugbyTeamsMatch(home, espnMatch.homeTeam?.name);
        hs = (swapped ? espnMatch.awayScore : espnMatch.homeScore)?.current ?? '';
        as_ = (swapped ? espnMatch.homeScore : espnMatch.awayScore)?.current ?? '';
      }
      const hw = parseInt(hs)>parseInt(as_), aw = parseInt(as_)>parseInt(hs);
      const badge = live ? '<span class="rl-live-dot"></span>' : '';
      const kickoff = (!wikiPlayed && !live && !espnFinished) ? fmtKickoff(espnMatch?.startTimestamp) : '';
      const timeHtml = kickoff ? `<span class="rl-time">${esc(kickoff)}</span>` : '';
      return `<div class="rl-match"><span class="rl-tn ${hw?'rl-w':''}">${esc(home)}</span><span class="rl-sb">${badge}<b>${esc(hs)}</b><span class="rl-vs">–</span><b>${esc(as_)}</b>${timeHtml}</span><span class="rl-tn rl-tnr ${aw?'rl-w':''}">${esc(away)}</span></div>`;
    }).filter(Boolean).join('');
    const dateHtml = t.date ? `<span class="rl-jdate">${esc(t.date)}</span>` : '';
    return `<div class="rl-journee"><span class="rl-jlbl">Journée ${jn}${dateHtml}</span>${cards}</div>`;
  }).join('');
  const remaining = startIdx;
  const moreBtn = remaining > 0
    ? `<button class="rl-more-btn" data-key="${key}">📋 +${Math.min(3,remaining)} journée${Math.min(3,remaining)>1?'s':''}</button>`
    : '';
  // Ouvert par défaut dès qu'un match Top 14 est en direct : c'est
  // désormais l'unique endroit où le suivre (plus de bandeau séparé).
  // Une seule chaîne pour toute la compétition (Canal+) : le badge va dans
  // l'en-tête de section plutôt que répété sur chaque match.
  const chaineHtml = chaineLinksHtml(rugbyChannel(label, null), label);
  return `<details class="rl-section rl-results-${key}"${hasLive?' open':''}><summary class="rl-sh">${hasLive?'🔴':'🏉'} ${esc(label)}${hasLive?' — En direct':''}${chaineHtml}</summary>${matchesHtml}${moreBtn}</details>`;
}

/* --- ESPN : résultats rugby (live + récents + à venir) --- */
async function fetchSportsEvents(){
  if (_espnCache && Date.now()-_espnCacheTs < 3*60*1000) return _espnCache;
  // ESPN league IDs (confirmed via API exploration):
  // 270559 = French Top 14 | 180659 = Six Nations | 271937 = Champions Cup | 289688 = Autumn Nations
  // 17567 = Nations Championship | 289234 = International Test Match (amicaux internationaux)
  const ESPN_IDS = ['270559','180659','271937','289688','17567','289234'];
  const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports/rugby';

  // Club IDs (Top 14, Champions Cup) vs international IDs
  const CLUB_IDS = new Set(['270559','271937']);

  function parseEspnEvent(e, leagueId, leagueName){
    const comps = e.competitions?.[0]?.competitors||[];
    const home = comps.find(c=>c.homeAway==='home');
    const away = comps.find(c=>c.homeAway==='away');
    const state = e.competitions?.[0]?.status?.type?.state||'';
    const detail = e.competitions?.[0]?.status?.type?.shortDetail||'';
    const live = state==='in', fin = state==='post';
    return {
      id: e.id,
      homeTeam:{name:home?.team?.name||'?'}, awayTeam:{name:away?.team?.name||'?'},
      homeScore:{current:home?.score??''}, awayScore:{current:away?.score??''},
      status:{type:live?'inprogress':fin?'finished':'notstarted', description:detail},
      startTimestamp:new Date(e.date||0).getTime()/1000,
      // ESPN ne renseigne jamais e.league par évènement (toujours undefined) :
      // le nom de la compétition n'existe qu'une fois, au sommet de la
      // réponse du scoreboard (d.leagues[0].name) — d'où le paramètre.
      tournament:{name:leagueName||'', round:e.competitions?.[0]?.notes?.[0]?.headline||''},
      leagueId,
      isClub: CLUB_IDS.has(leagueId),
    };
  }

  // Fetch all ESPN league scoreboards in parallel. Une ligue qui échoue sur
  // ce cycle (ex : rafraîchissement live toutes les 20 s) ne doit pas faire
  // disparaître ses matchs de l'écran : on retombe sur sa dernière réponse
  // valide (< 30 min) le temps qu'elle réponde à nouveau, au lieu de traiter
  // "cette ligue n'a rien renvoyé" comme "ces matchs n'existent plus".
  async function fetchAllEspn(){
    const results = await Promise.allSettled(
      ESPN_IDS.map(id=>fetchJson(`${ESPN_BASE}/${id}/scoreboard`).then(d=>{
        const leagueName = d.leagues?.[0]?.name;
        return (d.events||[]).map(e=>parseEspnEvent(e,id,leagueName));
      }))
    );
    const now = Date.now();
    let usedFallback = false;
    const events = results.flatMap((r,i)=>{
      const id = ESPN_IDS[i];
      if (r.status==='fulfilled'){ _espnLeagueCache[id]={events:r.value,ts:now}; return r.value; }
      const cached = _espnLeagueCache[id];
      if (cached && now-cached.ts < 30*60*1000){ usedFallback=true; return cached.events; }
      return [];
    });
    return {events, usedFallback};
  }

  let {events, usedFallback} = await fetchAllEspn();
  // Un échec total (0 événement sur toutes les ligues) est souvent transitoire
  // (timeout réseau côté mobile) : on retente une fois avant d'abandonner.
  if (!events.length){
    await new Promise(res=>setTimeout(res,1500));
    ({events, usedFallback} = await fetchAllEspn());
  }

  if (!events.length){
    // Si on a déjà eu des données valides récemment, on les réaffiche
    // (avec un avertissement) plutôt que d'effacer les scores affichés.
    if (_espnLastGood && Date.now()-_espnLastGoodTs < 30*60*1000){
      const r={events:_espnLastGood, error:null, stale:true};
      _espnCache=r; _espnCacheTs=Date.now(); return r;
    }
    const r={events:[], error:'Scores live indisponibles — <a href="https://www.flashscore.fr/rugby/" target="_blank" style="color:var(--accent)">Flashscore Rugby</a>'};
    _espnCache=r; _espnCacheTs=Date.now(); return r;
  }
  // dedup + sort: live first, then finished, then upcoming
  const seen = new Set();
  const cutoff = Date.now()/1000 - 7*24*3600;
  const deduped = events
    .filter(e=>!seen.has(e.id)&&seen.add(e.id))
    .filter(e=>e.status.type!=='finished' || e.startTimestamp>cutoff);
  deduped.sort((a,b)=>{const o=t=>t==='inprogress'?0:t==='finished'?1:2;return o(a.status.type)-o(b.status.type)||(a.startTimestamp-b.startTimestamp);});
  const r={events:deduped, error:null, stale: usedFallback || undefined};
  _espnCache=r; _espnCacheTs=Date.now();
  _espnLastGood=deduped; _espnLastGoodTs=Date.now();
  return r;
}

function renderLiveScores(events, extraIntlHtml=''){
  // Le Top 14 (leagueId 270559) a désormais sa propre vue unifiée dans
  // "Résultats Top 14" (scores ESPN en direct + historique Wikipédia) : on
  // évite de l'afficher une seconde fois ici, avec parfois un état différent
  // (ex. score pas encore inscrit par Wikipédia pendant qu'ESPN le montre
  // déjà en direct plus bas). Seule la Champions Cup reste dans ce bandeau.
  const top14Events = events.filter(e=>e.isClub && e.leagueId!=='270559');
  const intlEvents  = events.filter(e=>!e.isClub).filter(e=>
    e.status?.type!=='notstarted' ||
    FR_RE.test(e.homeTeam?.name||'') || FR_RE.test(e.awayTeam?.name||'')
  );

  function section(evts, label, key, extra=''){
    if (!evts.length && !extra) return '';
    const renderCard = e => {
      const st = e.status?.type;
      const live = st==='inprogress', fin = st==='finished';
      const hs = e.homeScore?.current??'', as_ = e.awayScore?.current??'';
      const hw = fin && parseInt(hs)>parseInt(as_), aw = fin && parseInt(as_)>parseInt(hs);
      const badge = live ? '<span class="rl-live-dot"></span>' : '';
      const time = live ? (e.status.description||'⏱') : fin ? '' :
        new Date((e.startTimestamp||0)*1000).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
      const score = (live||fin) ? `<b>${hs}</b><span class="rl-vs">–</span><b>${as_}</b>${time?`<span class="rl-time"> ${time}</span>`:''}` : `<span class="rl-vs">${time}</span>`;
      const hn=e.homeTeam?.name||'?', an=e.awayTeam?.name||'?';
      const roundLbl=e.tournament?.round?` · ${esc(e.tournament.round)}`:'';
      const chaineHtml=matchChaineHtml(e, rugbyChannel(e.tournament?.name, null), `${hn} - ${an}`);
      const compLine=(e.tournament?.name||chaineHtml)?`<div class="rl-jlbl">🏉 ${esc(e.tournament?.name||'')}${roundLbl}${chaineHtml}</div>`:'';
      return compLine+`<div class="rl-match"><span class="rl-tn ${hw?'rl-w':''}">${teamBadge(hn)}${esc(hn)}</span><span class="rl-sb">${badge}${score}</span><span class="rl-tn rl-tnr ${aw?'rl-w':''}">${teamBadge(an)}${esc(an)}</span></div>`;
    };
    const liveEvts = evts.filter(e=>e.status?.type==='inprogress');
    const doneEvts = evts.filter(e=>e.status?.type!=='inprogress');
    // Un match à venir dans plus de 4 jours (compétitions internationales
    // dont le prochain rendez-vous est loin) encombre la section sans rien
    // apporter d'actuel : masqué derrière un bouton plutôt qu'affiché d'office.
    const FAR = 4*24*3600;
    const now = Date.now()/1000;
    const nearEvts = doneEvts.filter(e=>e.status?.type==='finished' || (e.startTimestamp-now)<=FAR);
    const farEvts = doneEvts.filter(e=>e.status?.type!=='finished' && (e.startTimestamp-now)>FAR);
    let html = '';
    if(liveEvts.length)
      html += `<div class="rl-section rl-live-section"><div class="rl-sh">🔴 ${label} — En direct<button class="rl-refresh-btn" onclick="manualRefreshLive()" title="Actualiser">⟳</button></div>${liveEvts.map(renderCard).join('')}</div>`;
    const nearCards = nearEvts.map(renderCard).join('');
    let farBtn = '';
    if (farEvts.length){
      _rlFarCache[key] = farEvts.map(renderCard).join('');
      farBtn = `<button class="rl-more-btn" data-far="${key}">📋 +${farEvts.length} match${farEvts.length>1?'s':''} à venir</button>`;
    }
    if(nearCards || farBtn || extra)
      html += `<details class="rl-section"><summary class="rl-sh">${label}</summary>${nearCards}${farBtn}${extra}</details>`;
    return html;
  }
  return section(top14Events,'🏆 Champions Cup','cc') + section(intlEvents,'🌐 Matchs internationaux','intl',extraIntlHtml);
}

const FR_RE = /\bfrance\b/i;

function teamBadge(name){
  const n = name||'';
  if (FR_RE.test(n)) return '🇫🇷 ';
  if (/toulouse/i.test(n)) return '🔴 ';
  return '';
}

/* --- Pro D2 : Brive & Colomiers --- */
const PRO_D2_TEAMS = ['Brive','Colomiers'];
let _proD2Cache = {}; // season -> {standings, matches, ts} — évite de rescraper Wikipedia à chaque rafraîchissement live (20s)
async function loadProD2Teams(season){
  const cached = _proD2Cache[season];
  if (cached && Date.now()-cached.ts < 15*60*1000) return cached;
  const empty = {standings:null, matches:[]};
  // Titre canonique de l'article (le raccourci "Pro D2 {season}" est une
  // redirection créée après coup : absente en tout début de saison).
  const page = `Championnat de France de rugby à XV de 2e division ${season}`;
  try{
    // resolveTop14SectionIdx priorise "Détails des résultats" et ne se
    // rabat sur "Résultats" que si le titre est EXACTEMENT ça — contrairement
    // à un simple test /résultats/i, qui matchait ici en premier "Résumé des
    // résultats" (un paragraphe de prose sans tableau, ajouté cette saison),
    // laissant Pro D2 vide.
    const { classementIdx, resultatsIdx } = await resolveTop14SectionIdx(page);
    const [r1, r2] = await Promise.all([
      classementIdx ? fetchWikiSectionCached(page,classementIdx,15*60*1000) : Promise.resolve(null),
      resultatsIdx ? fetchWikiSectionCached(page,resultatsIdx,15*60*1000) : Promise.resolve(null),
    ]);
    const standings = r1 ? (parseWikitables(r1?.parse?.text?.['*']||'')[0] || null) : null;
    // parseWikitablesWithDates (plutôt que parseWikitables) pour récupérer,
    // comme pour le Top 14, la date de chaque journée — permet d'afficher
    // Pro D2 de la même façon (journée en cours + bouton "+N journées").
    const tbls = r2 ? parseWikitablesWithDates(r2?.parse?.text?.['*']||'').filter(t=>t.rows.length>=3 && t.rows[0].length<=6) : [];
    const matches = tbls.map(t=>({
      date: t.date,
      rows: t.rows.slice(1).filter(r=>
        r.length>=5 && PRO_D2_TEAMS.some(team=>(r[1]||'').toLowerCase().includes(team.toLowerCase())||(r[4]||'').toLowerCase().includes(team.toLowerCase()))
      ),
    }));
    // Ne met en cache que si on a effectivement trouvé quelque chose : un
    // raté réseau/parsing ponctuel ne doit pas figer un résultat vide
    // pendant 15 min alors que le prochain essai aurait pu réussir.
    if (standings || matches.length) _proD2Cache[season] = {standings, matches, ts:Date.now()};
    return (standings || matches.length) ? {standings, matches} : (cached || empty);
  } catch(e){ return cached || empty; }
}

/* --- Rugby à XIII : Championnat de France (Elite One) --- */
let _eliteOneCache = {}; // season demandée -> {standings, journees, season (réel), ts}
async function loadEliteOne(season){
  const cached = _eliteOneCache[season];
  if (cached && Date.now()-cached.ts < 15*60*1000) return cached;
  const empty = {standings:null, journees:[], season};
  // Le rugby à XIII ne suit pas forcément le même calendrier éditorial que
  // le Top 14 sur Wikipédia : l'article de la nouvelle saison peut être créé
  // plus tard. On retente avec la saison précédente si celle déduite par
  // rugbySeason() n'existe pas encore.
  const [y1,y2] = season.split('-').map(Number);
  const seasonsToTry = (y1 && y2) ? [season, `${y1-1}-${y2-1}`] : [season];
  for (const s of seasonsToTry){
    const page = `Championnat de France de rugby à XIII ${s}`;
    try{
      // resolveTop14SectionIdx est générique (cherche juste "classement" et
      // "résultats"/"détails des résultats") : réutilisable telle quelle.
      const { classementIdx, resultatsIdx } = await resolveTop14SectionIdx(page);
      if (!classementIdx && !resultatsIdx) continue; // page inexistante ou sans ces sections
      const [r1, r2] = await Promise.all([
        classementIdx ? fetchWikiSectionCached(page,classementIdx,15*60*1000) : Promise.resolve(null),
        resultatsIdx ? fetchWikiSectionCached(page,resultatsIdx,15*60*1000) : Promise.resolve(null),
      ]);
      const standings = r1 ? (parseWikitables(r1?.parse?.text?.['*']||'')[0] || null) : null;
      // Contrairement au Top 14/Pro D2, le tableau de résultats du rugby à
      // XIII n'a que 4 colonnes (pas de colonnes "essais" en périphérie) —
      // géré directement dans renderRLResults (voir la variable `short`).
      const journees = r2 ? parseWikitablesWithDates(r2?.parse?.text?.['*']||'').filter(t=>t.rows.length>=3 && t.rows.length<=12 && t.rows[0].length<=6) : [];
      if (standings || journees.length){
        const out = {standings, journees, season:s};
        _eliteOneCache[season] = {...out, ts:Date.now()};
        return out;
      }
    } catch(e){}
  }
  return cached || empty;
}

/* --- U20 France — Six Nations des moins de 20 ans --- */
let _u20Cache = null, _u20CacheTs = 0; // évite de rescraper Wikipedia à chaque rafraîchissement live (20s)
async function loadU20Rugby(){
  if (_u20Cache && Date.now()-_u20CacheTs < 15*60*1000) return _u20Cache;
  const yr = new Date().getFullYear();
  for (const y of [yr+1, yr]){
    const page = `Tournoi des Six Nations des moins de 20 ans ${y}`;
    try{
      const [r1,r2] = await Promise.allSettled([
        fetchWikiSection(page,6),
        fetchWikiSection(page,5),
      ]);
      const stHtml = r1.status==='fulfilled' ? r1.value?.parse?.text?.['*']||'' : '';
      const calHtml = r2.status==='fulfilled' ? r2.value?.parse?.text?.['*']||'' : '';
      if (stHtml||calHtml){
        _u20Cache = {stHtml,calHtml,year:y}; _u20CacheTs = Date.now();
        return _u20Cache;
      }
    } catch(e){}
  }
  return _u20Cache;
}

function renderU20Rugby(d){
  if (!d) return '';
  const {stHtml,calHtml,year} = d;
  const SCORE_RE = /\b(\d+)\s*[-–]\s*(\d+)\b/;
  const cleanTeam = s => s.replace(/\s*[-–]\s*20\b.*/i,'').trim();

  let matchBlock = '';
  if (calHtml){
    const tables = parseWikitables(calHtml,'table');
    const rows = tables.flat();
    const frRows = rows.filter(r=>r.length>=4&&(/france/i.test(r[2]||'')||/france/i.test(r[4]||'')));
    matchBlock = frRows.map(r=>{
      const home=cleanTeam(r[2]||''), away=cleanTeam(r[4]||'');
      const m=(r[3]||'').match(SCORE_RE);
      if (!m) return `<div class="rl-match"><span class="rl-tn">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><span class="rl-vs">⏱</span></span><span class="rl-tn rl-tnr">${teamBadge(away)}${esc(away)}</span></div>`;
      const hs=parseInt(m[1]),as_=parseInt(m[2]);
      return `<div class="rl-match"><span class="rl-tn ${hs>as_?'rl-w':''}">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><b>${hs}</b><span class="rl-vs">–</span><b>${as_}</b></span><span class="rl-tn rl-tnr ${as_>hs?'rl-w':''}">${teamBadge(away)}${esc(away)}</span></div>`;
    }).join('');
  }

  let stBlock = '';
  if (stHtml){
    const tbls = parseWikitables(stHtml);
    if (tbls[0]?.length>1) stBlock = renderRLStandings(tbls[0],`Classement Six Nations -20 ${year}`,6,1,0);
  }

  const resultsHtml = matchBlock ? `<details class="rl-section"><summary class="rl-sh">🇫🇷 France -20 — Six Nations ${year}</summary>${matchBlock}</details>` : '';
  return resultsHtml+stBlock;
}

/* --- U20 France — Coupe du monde junior --- */
let _u20WcCache = null, _u20WcCacheTs = 0; // évite de rescraper Wikipedia à chaque rafraîchissement live (20s)
async function loadU20WorldChampionship(){
  if (_u20WcCache && Date.now()-_u20WcCacheTs < 15*60*1000) return _u20WcCache;
  const yr = new Date().getFullYear();
  for (const y of [yr, yr-1]){
    const page = `Championnat du monde junior de rugby à XV ${y}`;
    try {
      const sects = await fetchWikiSections(page);
      if (!sects.length) continue;
      const groupIdxs = sects.filter(s=>/^groupe\b/i.test(s.line)).map(s=>+s.index);
      const finaleIdxs = sects.filter(s=>/demi.finale|troisième.place|3e place|finale\b|classement.final/i.test(s.line)).map(s=>+s.index);
      if (!groupIdxs.length && !finaleIdxs.length) continue;
      const allIdxs = [...new Set([...groupIdxs,...finaleIdxs])];
      const fetched = await Promise.allSettled(
        allIdxs.map(idx=>fetchWikiSection(page,idx).then(d=>({idx,html:d?.parse?.text?.['*']||''})))
      );
      const byIdx = {};
      fetched.filter(r=>r.status==='fulfilled').forEach(r=>{byIdx[r.value.idx]=r.value.html;});
      const frGroupHtml = groupIdxs.map(i=>byIdx[i]||'').find(h=>/france/i.test(h))||'';
      const knockoutHtml = finaleIdxs.map(i=>byIdx[i]||'').join('');
      if (frGroupHtml||knockoutHtml){
        _u20WcCache = {frGroupHtml,knockoutHtml,year:y}; _u20WcCacheTs = Date.now();
        return _u20WcCache;
      }
    } catch(e){}
  }
  return _u20WcCache;
}

function renderU20WorldChampionship(d){
  if (!d) return '';
  const {frGroupHtml,knockoutHtml,year} = d;
  const SCORE_RE = /\b(\d+)\s*[-–]\s*(\d+)\b/;
  const cleanTeam = s => s.replace(/\s*[-–]\s*20\b.*/i,'').trim();
  const cleanScore = s => s.replace(/\s*\([^)]+\)/g,'').trim();

  const extractFrRows = (html,t1col,scol,t2col) => {
    if (!html) return [];
    const rows = parseWikitables(html,'table').flat();
    return rows.filter(r=>
      r.length>Math.max(t1col,scol,t2col) &&
      (/france/i.test(r[t1col]||'')||/france/i.test(r[t2col]||'')) &&
      /\d\s*[-–]\s*\d/.test(cleanScore(r[scol]||''))
    ).map(r=>({home:cleanTeam(r[t1col]||''),score:r[scol]||'',away:cleanTeam(r[t2col]||'')}));
  };

  const grpRows = extractFrRows(frGroupHtml,1,2,3).length
    ? extractFrRows(frGroupHtml,1,2,3)
    : extractFrRows(frGroupHtml,2,3,4);
  const koRows = extractFrRows(knockoutHtml,1,2,3);

  const toHtml = rows => rows.map(({home,score,away})=>{
    const sc = cleanScore(score);
    const m = sc.match(SCORE_RE);
    if (!m) return `<div class="rl-match"><span class="rl-tn">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><span class="rl-vs">⏱</span></span><span class="rl-tn rl-tnr">${teamBadge(away)}${esc(away)}</span></div>`;
    const hs=parseInt(m[1]),as_=parseInt(m[2]);
    return `<div class="rl-match"><span class="rl-tn ${hs>as_?'rl-w':''}">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><b>${hs}</b><span class="rl-vs">–</span><b>${as_}</b></span><span class="rl-tn rl-tnr ${as_>hs?'rl-w':''}">${teamBadge(away)}${esc(away)}</span></div>`;
  }).join('');

  const matchBlock = toHtml([...grpRows,...koRows]);
  let stBlock = '';
  if (knockoutHtml){
    const tbls = parseWikitables(knockoutHtml,'table');
    const stTbl = tbls.find(t=>t.length>3&&(t[0]||[]).some(c=>/classement|rang/i.test(String(c))));
    if (stTbl?.length>1) stBlock = renderRLStandings(stTbl,`Classement CdM -20 ${year}`,4,1,0);
  }
  const resultsHtml = matchBlock
    ? `<details class="rl-section"><summary class="rl-sh">🌍 France -20 — Coupe du monde ${year}</summary>${matchBlock}</details>`
    : '';
  return resultsHtml+stBlock;
}

/* --- Championnat des nations : toutes les équipes --- */
let _champNationsCache = {}; // year -> {data, ts} — évite de rescraper Wikipedia à chaque rafraîchissement live (20s)
async function loadChampionnatNations(year){
  const cached = _champNationsCache[year];
  if (cached && Date.now()-cached.ts < 15*60*1000) return cached.data;
  const page = `Championnat des nations ${year}`;
  try{
    const sects = (await fetchWikiSections(page)).filter(s=>/journée/i.test(s.line));
    if (!sects.length) return cached ? cached.data : null;
    const results = await Promise.allSettled(
      sects.map(s=>fetchWikiSection(page,parseInt(s.index)).then(d=>({label:s.line, html:d?.parse?.text?.['*']||''})))
    );
    const data = results.filter(r=>r.status==='fulfilled').map(r=>r.value).filter(v=>v.html);
    _champNationsCache[year] = {data, ts:Date.now()};
    return data;
  } catch(e){ return cached ? cached.data : null; }
}

function renderChampionnatNations(journees){
  if (!journees?.length) return '';
  const SCORE_FIND = /\b(\d+)\s*[-–]\s*(\d+)\b/;
  // Strip HTML tags (e.g. <sup>re</sup>) and parenthetical annotations (bo, bd, etc.)
  const cleanLabel = s => s.replace(/<[^>]*>/g,'').trim();
  const cleanTeam  = s => s.replace(/\s*\([^)]+\)/g,'').trim();
  const blocks = journees.map(({label, html})=>{
    const tables = parseWikitables(html,'table').filter(t=>t.length>=2);
    if (!tables.length) return '';
    const cards = tables.flatMap(rows=>rows.map(r=>{
      if (r.length<3) return '';
      // Score cell: either "X – Y" (played) or lone "–" (live/upcoming)
      const LONE_DASH = /^\s*[-–]\s*$/;
      const scoreCol = r.findIndex(c=>SCORE_FIND.test(c)||LONE_DASH.test(c));
      if (scoreCol<0||scoreCol===0||scoreCol===r.length-1) return '';
      const home = cleanTeam(r[scoreCol-1]||'');
      const away = cleanTeam(r[scoreCol+1]||'');
      if (home.length<2||away.length<2) return '';
      const m = r[scoreCol].match(SCORE_FIND);
      if (!m){
        // Upcoming / live : n'afficher que les matchs France
        if (!FR_RE.test(home) && !FR_RE.test(away)) return '';
        return `<div class="rl-match"><span class="rl-tn">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><span class="rl-vs">⏱</span></span><span class="rl-tn rl-tnr">${teamBadge(away)}${esc(away)}</span></div>`;
      }
      const hs=parseInt(m[1]), as_=parseInt(m[2]);
      const hw=hs>as_, aw=as_>hs;
      return `<div class="rl-match"><span class="rl-tn ${hw?'rl-w':''}">${teamBadge(home)}${esc(home)}</span><span class="rl-sb"><b>${hs}</b><span class="rl-vs">–</span><b>${as_}</b></span><span class="rl-tn rl-tnr ${aw?'rl-w':''}">${teamBadge(away)}${esc(away)}</span></div>`;
    }).filter(Boolean)).join('');
    if (!cards) return '';
    return `<div class="rl-journee"><span class="rl-jlbl">🌍 Championnat des nations — ${esc(cleanLabel(label))}</span>${cards}</div>`;
  }).filter(Boolean).join('');
  return blocks;
}

let _espnCache = null, _espnCacheTs = 0;
let _espnLastGood = null, _espnLastGoodTs = 0;
let _espnLeagueCache = {}; // id ligue ESPN -> {events, ts} : dernière réponse valide de CETTE ligue
let _frSocCache = null, _frSocCacheTs = 0;
let _rugbyMainHtml = '', _rugbyU20Html = '', _rugbyDataTs = 0, _rugbyU20Ts = 0;
let _rugbySubMode = localStorage.getItem('rugbySubMode') || 'main';
let _audioEl = null, _radioNowPlaying = null;
let _hasLiveSports = false;
let _liveRefreshTimer = null;
function stopLiveRefresh(){ if(_liveRefreshTimer){clearTimeout(_liveRefreshTimer);_liveRefreshTimer=null;} }
function scheduleLiveRefresh(fn){ stopLiveRefresh(); _liveRefreshTimer=setTimeout(fn,20000); }
let _autoSwitchedToLive = false;

function updateLiveBadge(){
  const chip = elCats?.querySelector('[data-id="rugby"]');
  if (chip) chip.classList.toggle('chip-has-live', _hasLiveSports);
}

function checkLiveAndSwitch(){
  fetchSportsEvents().then(data=>{
    const live = data.events.some(e=>e.status?.type==='inprogress');
    if (live !== _hasLiveSports){ _hasLiveSports=live; updateLiveBadge(); }
    if (live && current!=='rugby' && !_autoSwitchedToLive){
      _autoSwitchedToLive = true;
      selectCat('rugby');
    }
  }).catch(()=>{});
}
function manualRefreshLive(){
  stopLiveRefresh();
  if (current==='rugby'){ _espnCache=null; loadRugbyLive({liveRefresh:true}); }
  else if (current==='football'){ _footLiveHtml=null; _frSocCache=null; _toulouseCache=null; _worldCupCache=null; loadFootballLive({liveRefresh:true}); }
  else if (current==='agenda') reloadAgendaLive();
}

function showRugbyContent(){
  if (!elRugbyLive) return;
  const html = _rugbySubMode === 'u20' ? _rugbyU20Html : _rugbyMainHtml;
  elRugbyLive.innerHTML = html || '<div class="rl-loading">Données non disponibles.</div>';
}

// Résout les index de section "Classement" et "Résultats" (détaillés si la
// page les a scindés, sinon la section "Résultats" globale) sur la page
// Wikipedia de la saison — évite de dépendre de numéros de section figés.
let _top14SectionIdxCache = {}; // page -> {classementIdx, resultatsIdx, ts}
let _top14ContentCache = {}; // "page|idx" -> {data, ts} — contenu Classement/Résultats, rarement modifié par les contributeurs Wikipedia
async function fetchWikiSectionCached(page, idx, ttlMs){
  const key = page+'|'+idx;
  const cached = _top14ContentCache[key];
  if (cached && Date.now()-cached.ts < ttlMs) return cached.data;
  const data = await fetchWikiSection(page, idx).catch(()=>null);
  if (data) _top14ContentCache[key] = {data, ts:Date.now()};
  return data || (cached ? cached.data : null);
}
async function resolveTop14SectionIdx(page){
  const cached = _top14SectionIdxCache[page];
  if (cached && Date.now()-cached.ts < 30*60*1000) return cached;
  const sects = await fetchWikiSections(page);
  const classement = sects.find(s=>/classement/i.test(s.line));
  const resultats = sects.find(s=>/détails des résultats/i.test(s.line))
                  || sects.find(s=>/^résultats$/i.test(s.line.trim()));
  const r = {
    classementIdx: classement ? parseInt(classement.index) : null,
    resultatsIdx: resultats ? parseInt(resultats.index) : null,
    ts: Date.now(),
  };
  // Un échec réseau/API (sections vide) ne doit pas figer un résultat négatif
  // pendant 30 min : on ne met en cache que les résolutions qui ont abouti.
  if (r.classementIdx || r.resultatsIdx) _top14SectionIdxCache[page] = r;
  return r;
}

async function loadRugbyLive(opts={}){
  if (!elRugbyLive) return;
  elRugbyLive.hidden = false;
  if (_rugbyMainHtml && Date.now() - _rugbyDataTs < 3 * 60 * 1000 && !opts.liveRefresh){
    showRugbyContent();
    return;
  }
  if (opts.liveRefresh) _espnCache = null;
  else elRugbyLive.innerHTML = '<div class="rl-loading"><span class="spinner"></span>Scores & classements…</div>';
  const season = rugbySeason();
  _rugbySeason = season;
  const top14 = `Championnat de France de rugby à XV ${season}`;

  const currentYear = new Date().getFullYear();
  // Les index de section Wikipedia ne sont pas stables : la page se
  // réorganise en cours de saison (ex. "Résultats" se scinde en un tableau
  // récapitulatif + "Détails des résultats" dès que des matchs sont joués).
  // On les résout dynamiquement plutôt que de figer des numéros — en
  // parallèle des autres appels (qui n'en dépendent pas), pas avant eux.
  // Les données -20 ans (loadU20Rugby/loadU20WorldChampionship) ne sont PAS
  // chargées ici : plusieurs scrapes Wikipedia à elles seules, inutiles tant
  // que l'utilisateur n'a pas ouvert ce sous-onglet — voir loadRugbyU20().
  // Pareil pour Pro D2 et Rugby à XIII depuis l'ajout du menu (PR précédente) :
  // seule la compétition sélectionnée est réellement affichée, donc plus
  // besoin de charger les deux autres d'office à chaque ouverture de
  // l'onglet — voir loadCompContent(), appelé à la demande (clic sur le
  // menu, ou juste après si c'était déjà la compétition choisie).
  const sofaPromise = fetchSportsEvents();
  const champNationsPromise = loadChampionnatNations(currentYear);
  // withDeadline : filet de sécurité pour ne jamais rester bloqué sur le
  // spinner indéfiniment, quoi qu'il arrive à une requête — appliqué
  // individuellement à CHAQUE appel (pas au Promise.all global) pour qu'un
  // seul appel lent ne fasse pas passer TOUT le reste — sofa, classement,
  // résultats — à vide alors qu'ils avaient déjà répondu.
  const { classementIdx, resultatsIdx } = await withDeadline(
    resolveTop14SectionIdx(top14), 15000, {classementIdx:null, resultatsIdx:null});
  // Contenu mis en cache 15 min : ces tableaux ne sont pas mis à jour par les
  // contributeurs Wikipedia à la minute près, inutile de les rescraper à
  // chaque rafraîchissement live (20s) pendant un match en direct.
  const [r1, r2, sofa, champNations] = await Promise.all([
    withDeadline(classementIdx ? fetchWikiSectionCached(top14,classementIdx,15*60*1000) : Promise.resolve(null), 20000, null),
    withDeadline(resultatsIdx ? fetchWikiSectionCached(top14,resultatsIdx,15*60*1000) : Promise.resolve(null), 20000, null),
    withDeadline(sofaPromise, 25000, {events:[],error:null}),
    withDeadline(champNationsPromise, 20000, null),
  ]);

  _hasLiveSports = sofa.events.some(e=>e.status?.type==='inprogress');
  updateLiveBadge();

  /* --- onglet principal : direct + Top 14 + Pro D2 + Champ. Nations --- */
  let mainHtml = '';
  const champHtml = renderChampionnatNations(champNations);
  if (sofa.error) mainHtml += `<div class="rl-section rl-live-section"><div class="rl-sh">📡 Scores live</div><div class="rl-loading">⚠️ ${sofa.error}</div></div>`;
  else if (sofa.events.length || champHtml){
    if (sofa.stale) mainHtml += `<div class="rl-loading">⚠️ Scores non actualisés (connexion instable)</div>`;
    mainHtml += renderLiveScores(sofa.events, champHtml);
  }
  // Top 14, Pro D2 et Rugby à XIII partagent le même menu (un seul affiché
  // à la fois, classement + résultats groupés) plutôt que de tout empiler
  // à la suite dans l'onglet Club & Intl.
  let top14CompHtml = '';
  if (r1){
    const tbls = parseWikitables(r1?.parse?.text?.['*']||'');
    if (tbls[0]) top14CompHtml += renderRLStandings(tbls[0],'Classement Top 14',14,6,2);
  }
  if (r2){
    const tbls = parseWikitablesWithDates(r2?.parse?.text?.['*']||'');
    const jtbls = tbls.filter(t=>t.rows.length>=5 && t.rows.length<=10 && t.rows[0].length<=6);
    if (jtbls.length){
      _rlTop14Journees = jtbls;
      _rlTop14Shown = 1;
      // Seuls les évènements ESPN de Top 14 (pas la Champions Cup) portent
      // les mêmes affiches que le tableau de résultats Wikipédia.
      _rlTop14EspnEvents = sofa.events.filter(e=>e.leagueId==='270559');
      top14CompHtml += renderRLResults(_rlTop14Journees,'Résultats Top 14',_rlTop14Shown,_rlTop14EspnEvents,'top14',season);
    }
  }
  // Pro D2 et Rugby à XIII ne sont plus chargés ici (voir plus haut) : leur
  // HTML n'existe pas encore tant que l'utilisateur n'a pas cliqué leur
  // bouton de menu (ou que ce n'était déjà la compétition choisie).
  _rlCompHtml = {top14: top14CompHtml || '<div class="rl-loading">Données non disponibles.</div>'};
  if (!COMPS.includes(_rlCompMode)) _rlCompMode = 'top14';
  const menuHtml = `<div class="rl-comp-menu">${COMPS.map(k=>`<button class="rl-comp-btn${k===_rlCompMode?' active':''}" data-comp="${k}">${COMP_LABELS[k]}</button>`).join('')}</div>`;
  const initialContent = _rlCompMode==='top14' ? _rlCompHtml.top14 : '<div class="rl-loading"><span class="spinner"></span>Chargement…</div>';
  mainHtml += menuHtml + `<div id="rl-comp-content">${initialContent}</div>`;

  _rugbyMainHtml = mainHtml || '<div class="rl-loading">Données non disponibles.</div>';
  _rugbyDataTs = Date.now();

  showRugbyContent();
  if (_hasLiveSports) scheduleLiveRefresh(()=>loadRugbyLive({liveRefresh:true}));
  // La compétition choisie (mémorisée) n'est pas Top 14, dont les données
  // viennent d'être chargées ci-dessus : il faut charger la sienne.
  if (_rlCompMode !== 'top14') loadCompContent(_rlCompMode);
  // Si l'utilisateur est déjà sur le sous-onglet -20 ans (ex. réouverture de
  // l'app), charger ses données maintenant — sans bloquer l'affichage du
  // Club & Intl ci-dessus, qui vient de se terminer.
  if (_rugbySubMode === 'u20' && (!_rugbyU20Html || Date.now()-_rugbyU20Ts > 3*60*1000)) loadRugbyU20();
}

/* --- onglet -20 ans : Six Nations U20 + Coupe du monde (chargé à la demande,
   seulement quand ce sous-onglet est ouvert — voir loadRugbyLive ci-dessus) --- */
async function loadRugbyU20(){
  if (_rugbyU20Html && Date.now()-_rugbyU20Ts < 3*60*1000){ showRugbyContent(); return; }
  if (_rugbySubMode==='u20') elRugbyLive.innerHTML = '<div class="rl-loading"><span class="spinner"></span>Chargement -20 ans…</div>';
  const [u20, cdm] = await Promise.all([
    loadU20Rugby(),
    loadU20WorldChampionship(),
  ]);
  let u20Html = '';
  const sixNationsU20 = renderU20Rugby(u20);
  if (sixNationsU20) u20Html += sixNationsU20;
  const cdmU20 = renderU20WorldChampionship(cdm);
  if (cdmU20) u20Html += cdmU20;
  _rugbyU20Html = u20Html || '<div class="rl-loading">Données -20 ans non disponibles.</div>';
  _rugbyU20Ts = Date.now();
  if (_rugbySubMode==='u20') showRugbyContent();
}

// Injecte le HTML déjà en cache de la compétition choisie dans le menu
// Top 14/Pro D2/XIII (voir loadCompContent ci-dessous pour le chargement).
function showCompContent(){
  const content = elRugbyLive?.querySelector('#rl-comp-content');
  if (content) content.innerHTML = _rlCompHtml[_rlCompMode] || '';
}
// Pro D2 et Rugby à XIII ne sont chargés qu'à la demande (clic sur le menu),
// contrairement à Top 14 chargé d'office par loadRugbyLive — ces deux
// compétitions ont chacune leur propre chaîne de requêtes Wikipedia
// (classement + résultats), inutile tant que l'utilisateur ne les regarde
// pas.
async function loadCompContent(key){
  if (_rlCompHtml[key]){ if (_rlCompMode===key) showCompContent(); return; }
  if (_rlCompMode===key){
    const content = elRugbyLive?.querySelector('#rl-comp-content');
    if (content) content.innerHTML = '<div class="rl-loading"><span class="spinner"></span>Chargement…</div>';
  }
  let html = '';
  if (key==='prod2'){
    const proD2 = await withDeadline(loadProD2Teams(_rugbySeason), 20000, {standings:null, matches:[]});
    if (proD2.standings) html += renderRLStandings(proD2.standings,'Classement Pro D2',16,6,4);
    if (proD2.matches.length){
      _proD2Journees = proD2.matches;
      _proD2Shown = 1;
      html += renderRLResults(_proD2Journees,'Résultats Pro D2',_proD2Shown,[],'prod2',_rugbySeason);
    }
  } else if (key==='xiii'){
    const eliteOne = await withDeadline(loadEliteOne(_rugbySeason), 20000, {standings:null, journees:[], season:_rugbySeason});
    if (eliteOne.standings) html += renderRLStandings(eliteOne.standings,'Classement Rugby à XIII',14,6,2);
    if (eliteOne.journees.length){
      _eliteOneJournees = eliteOne.journees;
      _eliteOneShown = 1;
      _eliteOneSeason = eliteOne.season;
      html += renderRLResults(_eliteOneJournees,'Résultats Rugby à XIII',_eliteOneShown,[],'xiii',_eliteOneSeason);
    }
  }
  _rlCompHtml[key] = html || '<div class="rl-loading">Données non disponibles.</div>';
  if (_rlCompMode===key) showCompContent();
}

function hideRugbyLive(){
  if (elRugbyLive){ elRugbyLive.hidden=true; elRugbyLive.innerHTML=''; }
  _rugbyMainHtml = ''; _rugbyU20Html = ''; _rugbyDataTs = 0; _rugbyU20Ts = 0;
  stopLiveRefresh();
}

/* ---------- Changelog Live ---------- */
let _clHtml = {};
let _clSeen = {};
try{ _clSeen = JSON.parse(localStorage.getItem('cl_seen') || '{}'); }catch(e){}
function _showClNewBadge(catId){
  document.querySelector(`.chip[data-id="${catId}"]`)?.classList.add('chip-has-new');
}
function _clMarkSeen(catId, version, el){
  _clSeen[catId] = version;
  try { localStorage.setItem('cl_seen', JSON.stringify(_clSeen)); } catch(e){}
  document.querySelector(`.chip[data-id="${catId}"]`)?.classList.remove('chip-has-new');
  el.querySelectorAll('.cl-new').forEach(b => b.remove());
  el.ontoggle = null;
  _clHtml[catId] = document.getElementById('changelog-live')?.innerHTML || null;
}

// Extrait le vrai src d'une balise img (gère WordPress lazy-load : data-lazy-src / data-src)
function imgRealSrc(el){
  const s = el.getAttribute('data-lazy-src') || el.getAttribute('data-src') || el.getAttribute('src') || '';
  return s.startsWith('data:') ? '' : s; // ignore SVG placeholder
}

// Parse les sections d'une page : cherche h3 (ou h2) → img → description
function parseFeatureSections(html, tagName='h3', baseUrl=''){
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const features = [];
  tmp.querySelectorAll(tagName).forEach(hEl => {
    const title = hEl.textContent.trim();
    if (!title || title.length < 3) return;
    let imgSrc = '';
    const descParts = [];
    let el = hEl.nextElementSibling;
    while (el && el.tagName !== tagName.toUpperCase() && el.tagName !== 'H2' && el.tagName !== 'H1'){
      // cherche img directement ou imbriquée (ex: <a><img></a>, <figure><img></figure>)
      const imgEl = (el.tagName === 'IMG') ? el : el.querySelector('img');
      if (!imgSrc && imgEl){
        imgSrc = imgRealSrc(imgEl);
        if (imgSrc && imgSrc.startsWith('/')) imgSrc = baseUrl + imgSrc;
      }
      // look for <p> both as direct sibling and nested inside container divs
      const pEls = el.tagName === 'P' ? [el] : [...el.querySelectorAll('p')];
      for (const p of pEls){
        const txt = p.textContent.trim();
        if (txt.length > 20) descParts.push(txt);
      }
      el = el.nextElementSibling;
    }
    if (imgSrc) features.push({ title, image: imgSrc, desc: descParts.slice(0,3).join(' ') });
  });
  return features;
}

function featureIcon(title){
  const t = (title||'').toLowerCase();
  // Tesla
  if (/angle mort|blind.?spot/.test(t))                         return '👁️';
  if (/dashcam|clip/.test(t))                                   return '📷';
  if (/chiffr|encrypt|verrou/.test(t))                          return '🔐';
  if (/autopilot|fsd|conduite|pilotage|driving/.test(t))        return '🚗';
  if (/parking|stationnement/.test(t))                          return '🅿️';
  if (/grok|gemini|chatgpt|copilot/.test(t))                    return '🤖';
  if (/phone|téléphone|mobile/.test(t))                         return '📱';
  if (/phare|éclairage/.test(t))                                return '💡';
  if (/service|maintenance|diagnostic|mode\s+atelier/.test(t))  return '🔧';
  // Home Assistant
  if (/automati|workflow|déclench|trigger/.test(t))             return '🔄';
  if (/tableau\s+de\s+bord|dashboard|lovelace|interface|ux|expérience/.test(t)) return '🖥️';
  if (/intégration|integration|protocole/.test(t))              return '🔌';
  if (/appareil|device|matériel|hardware/.test(t))              return '📟';
  if (/zigbee|zha|z-wave|zwave|matter|thread/.test(t))          return '📡';
  if (/infrarouge|radiofréq|rf\b/.test(t))                      return '📶';
  if (/journal|activité|log|histor/.test(t))                    return '📋';
  if (/mise\s+à\s+jour|maj\b|update|version/.test(t))           return '⬆️';
  if (/performance|débogage|debug|optimis/.test(t))             return '⚡';
  if (/utilisateur|user|profil|compte|accès/.test(t))           return '👤';
  if (/notification|alerte|alert/.test(t))                      return '🔔';
  if (/alarme|alarm|sirène/.test(t))                            return '🚨';
  if (/scène|scene|ambiance/.test(t))                           return '🎬';
  if (/script|action|service/.test(t))                          return '⚙️';
  if (/calendrier|agenda|schedule|planifi/.test(t))             return '📅';
  // Claude / IA
  if (/claude|sonnet|opus|haiku|fable/.test(t))                 return '🤖';
  if (/agent|agentic|tool use|computer use/.test(t))            return '🦾';
  if (/api|sdk|developer|développeur/.test(t))                  return '🔗';
  if (/benchmark|eval|évaluation|test/.test(t))                 return '📊';
  if (/safety|safeguard|jailbreak|alignment/.test(t))           return '🛡️';
  if (/context|window|token|mémoire/.test(t))                   return '🧠';
  if (/image|vision|multimodal|pdf/.test(t))                    return '🖼️';
  if (/pricing|prix|cost|gratuit|free/.test(t))                 return '💰';
  if (/science|research|recherche/.test(t))                     return '🔬';
  // VR / Quest
  if (/quest|vr\b|casque|headset|horizon os/.test(t))           return '🥽';
  if (/game|jeu|play|gaming|titre/.test(t))                     return '🎮';
  if (/discord|social|friend|multi.?joueur|multijoueur/.test(t)) return '👥';
  if (/controller|manette|joystick|touch/.test(t))              return '🕹️';
  if (/mixed.?reality|passthrough|ar\b|réalité\s+mixte/.test(t)) return '🔀';
  if (/sale|deal|promo|discount|réduction/.test(t))             return '🏷️';
  // Commun Tesla + HA
  if (/caméra|camera/.test(t))                                  return '📷';
  if (/sécurité|security/.test(t))                              return '🛡️';
  if (/parent|famille|family|enfant|child/.test(t))             return '👨‍👩‍👧';
  if (/voice|voix|hey\s|vocale|speech/.test(t))                 return '🎙️';
  if (/navigation|nav|itinér|route|map|carte/.test(t))          return '🗺️';
  if (/music|média|media|spotify|audio|son|radio/.test(t))      return '🎵';
  if (/énergie|energy|charge|batterie|battery|recharge|conso/.test(t)) return '🔋';
  if (/température|climate|clim|chauffage|heat|thermostat/.test(t)) return '🌡️';
  if (/lumière|light/.test(t))                                  return '💡';
  if (/bluetooth|wifi|connect|wireless|réseau|network/.test(t)) return '📡';
  return '✦';
}

async function loadTeslaReleaseNotes(){
  // Step 1: sitemap → première URL /software-updates/version/{VER}/release-notes = version la plus récente
  // Use regex on raw XML text to avoid Chrome/Android namespace issues with querySelectorAll on XML docs
  let version = null;
  try {
    const sitemapXml = await httpGet('https://www.notateslaapp.com/sitemap.xml');
    const m = sitemapXml.match(/\/software-updates\/version\/([^\/]+)\/release-notes/);
    if (m) version = m[1];
  } catch(e){}
  // Fallback : scan RSS brut si le sitemap échoue
  if (!version){
    try {
      const rssXml = await httpGet('https://www.notateslaapp.com/rss');
      const m = rssXml.match(/\/software-updates\/version\/([^\/]+)\//);
      if (m) version = m[1];
    } catch(e){}
  }
  if (!version) return null;

  // Step 2: fetch the French page, fallback to English if French fails
  let html, pageLink;
  try {
    pageLink = `https://www.notateslaapp.com/fr/mises-a-jour-logicielles/version/${version}/notes-de-mise-a-jour`;
    html = await httpGet(pageLink);
  } catch(e){}
  if (!html) {
    try {
      pageLink = `https://www.notateslaapp.com/software-updates/version/${version}/release-notes`;
      html = await httpGet(pageLink);
    } catch(e){ return null; }
  }
  if (!html) return null;

  // Step 3: parse features — actual feature sections use h2, h3s are nav overview links
  // Filter out section headers (Update Stats, Recent News, Details...) and news (Tesla Videos, etc.)
  const features = parseFeatureSections(html, 'h2', 'https://www.notateslaapp.com').map(f=>({
    ...f,
    desc: f.desc.replace(/^(Disponible|Modèles?:|Models?:)[^\n]*/gim,'').trim()
  }))
    .filter(f=>!/^(Update Stats|Recent News|Details|Statistics|Overview|\d{4}\.\d)/i.test(f.title))
    .filter(f=>!/^Tesla\s/i.test(f.title))
    .filter(f=> f.title && (f.image || f.desc));

  return features.length ? { version, features, pageLink } : null;
}

async function loadHAChangelog(){
  // Step 1: trouver le dernier article HA release sur domo-blog.fr via RSS
  let articleUrl = null, version = null;
  try {
    const rssXml = await httpGet('https://www.domo-blog.fr/feed/');
    const rssItems = parseFeed(rssXml, 'domo-blog', null);
    const haItem = rssItems.find(it => /home[\s-]?assistant\s+\d{4}\.\d+/i.test(it.title||''));
    if (haItem){
      articleUrl = haItem.link;
      const m = (haItem.title||'').match(/(\d{4}\.\d+)/);
      if (m) version = m[1];
    }
  } catch(e){}
  if (!articleUrl) return null;

  // Step 2: récupérer la page de l'article
  let html;
  try { html = await httpGet(articleUrl); } catch(e){ return null; }

  // Step 3: parser les sections h3 avec images (WordPress lazy-load géré par imgRealSrc)
  const features = parseFeatureSections(html, 'h3', 'https://www.domo-blog.fr');
  return features.length ? { version: version||'HA', features, pageLink: articleUrl } : null;
}

function clBullets(text){
  if (!text) return [];
  // 1) Newline or bullet-character split
  const byLine = text.split(/\n/).map(l => l.trim().replace(/^[-•·–]\s*/, '')).filter(s => s.length > 10);
  if (byLine.length > 1) return byLine;
  // 2) "includes X, Y, Z" / "apporte X, Y, Z" / "avec X, Y, Z"
  const m = text.match(/(?:includes?|apporte|introduce[sd]?|avec)\s+(.+)/i);
  if (m) {
    const parts = m[1].split(/,\s*/).map(s => s.replace(/\.$/, '').trim()).filter(s => s.length > 3);
    if (parts.length > 1) return parts;
  }
  // 3) Colon then comma list: "Nouveautés : X, Y, Z"
  const mc = text.match(/:\s+([^.]{20,})/);
  if (mc) {
    const parts = mc[1].split(/,\s*/).map(s => s.trim()).filter(s => s.length > 3);
    if (parts.length > 1) return parts;
  }
  // 4) Period-separated sentences
  const bySentence = text.split(/\.\s+(?=[A-ZÀÂÉÈÊËÎÏÔÙÛÜ])/).map(s => s.trim()).filter(s => s.length > 15);
  if (bySentence.length > 1) return bySentence;
  return [];
}

async function loadClaudeChangelog(){
  // Find latest Claude article from Anthropic news listing
  let articleUrl = null, version = null;
  try {
    const newsHtml = await httpGet('https://www.anthropic.com/news');
    const m = newsHtml.match(/href="(\/news\/claude[-\w]+)"/);
    if (m) {
      articleUrl = 'https://www.anthropic.com' + m[1];
      version = m[1].replace('/news/','').replace(/-/g,' ').replace(/\b\w/g, c=>c.toUpperCase());
    }
  } catch(e){}
  if (!articleUrl) return null;
  let html;
  try { html = await httpGet(articleUrl); } catch(e){ return null; }
  // Decode Next.js image optimization URLs → original CDN URLs
  // /_next/image?url=ENCODED_CDN_URL&... → CDN_URL
  html = html.replace(/\/_next\/image\?url=([^&"'\s]+)[^"']*/g, (_, enc) => {
    try { return decodeURIComponent(enc); } catch(e){ return _; }
  });
  const features = parseFeatureSections(html, 'h2', 'https://www.anthropic.com')
    .filter(f => f.title && (f.image || f.desc))
    .filter(f => !/^(related|availability|pricing|feedback)/i.test(f.title));
  return features.length ? { version, features, pageLink: articleUrl } : null;
}

async function loadQuestChangelog(){
  // Step 1: trouver le dernier article Horizon OS sur UploadVR via RSS
  let articleUrl = null, version = null;
  try {
    const rssXml = await httpGet('https://www.uploadvr.com/feed/');
    const rssItems = parseFeed(rssXml, 'uploadvr', null);
    const item = rssItems.find(it => /horizon\s*os\s+v?\d+/i.test(it.title||'') || /meta\s+quest.*v?\d+.*update/i.test(it.title||''));
    if (item) {
      articleUrl = item.link;
      const m = (item.title||'').match(/v?(\d+[\d.]*)/i);
      if (m) version = 'Horizon OS v' + m[1];
    }
  } catch(e){}
  // Fallback : Road to VR
  if (!articleUrl) {
    try {
      const rssXml = await httpGet('https://www.roadtovr.com/tag/horizon-os/feed/');
      const rssItems = parseFeed(rssXml, 'roadtovr', null);
      const item = rssItems.find(it => /horizon\s*os|meta\s+quest.*update/i.test(it.title||''));
      if (item) {
        articleUrl = item.link;
        const m = (item.title||'').match(/v?(\d+[\d.]*)/i);
        if (m) version = 'Horizon OS v' + m[1];
      }
    } catch(e){}
  }
  if (!articleUrl) return null;

  // Step 2: récupérer la page de l'article
  let html;
  try { html = await httpGet(articleUrl); } catch(e){ return null; }

  // Step 3: parser les sections — UploadVR utilise des <h2>/<h3> pour chaque feature
  const BASE = articleUrl.match(/^https?:\/\/[^/]+/)?.[0] || '';
  const features = parseFeatureSections(html, 'h2', BASE);
  const featuresH3 = features.length < 2 ? parseFeatureSections(html, 'h3', BASE) : [];
  const best = features.length >= featuresH3.length ? features : featuresH3;

  if (!best.length) return null;
  return { version: version || 'Horizon OS', features: best.slice(0, 10), pageLink: articleUrl };
}

async function loadChangelogLive(cat){
  if (!elChangelogLive) return;
  const clCatId = cat.id;
  const feeds = (cat.feeds_changelog || []).filter(f => !f.off);
  if (feeds.length) await haFeeds(cat.id);
  const scraperFn = cat.id==='tesla' ? loadTeslaReleaseNotes
    : cat.id==='domotique' ? loadHAChangelog
    : cat.id==='ia'        ? loadClaudeChangelog
    : cat.id==='vr'        ? loadQuestChangelog
    : null;
  if (!feeds.length && !scraperFn){ hideChangelogLive(); return; }
  if (_clHtml[cat.id]){ elChangelogLive.hidden=false; elChangelogLive.innerHTML=_clHtml[cat.id]; return; }
  elChangelogLive.hidden = false;
  elChangelogLive.innerHTML = '<div class="cl-loading"><span class="spinner"></span> Changelog…</div>';

  const label = cat.id==='ia' ? '🤖 Dernière release Claude' : cat.id==='domotique' ? '🏠 Dernière version Home Assistant' : cat.id==='vr' ? '🥽 Dernière mise à jour Meta Quest' : cat.id==='solaire' ? '☀️ Mise à jour Enphase' : '⚡ Mise à jour Tesla';
  const labelRss = cat.id==='ia' ? '🤖 Dernières releases IA' : cat.id==='domotique' ? '🏠 Domotique — dernière mise à jour' : label;

  if (scraperFn) {
    const release = await scraperFn();
    if (release) {
      const isNew = _clSeen[cat.id] !== release.version;
      if (isNew) _showClNewBadge(cat.id);
      const newBadge = isNew ? ' <span class="cl-new">NEW</span>' : '';
      const verBadge = `<span class="cl-ver">${esc(release.version)}</span>${newBadge}`;
      const sections = release.features.map(f => {
        const imgHtml = f.image ? `<img class="cl-feat-img" src="${esc(f.image)}" alt="" loading="lazy" onerror="this.remove()">` : '';
        const descHtml = f.desc ? `<p class="cl-feat-desc">${esc(f.desc)}</p>` : '';
        const icon = featureIcon(f.title);
        const href = esc(f.link || release.pageLink);
        return `<details class="rl-section cl-feat-section"><summary class="rl-sh"><span class="cl-feat-icon">${icon}</span>${esc(f.title)}</summary>
          <a class="cl-feature" href="${href}" target="_blank" rel="noopener">${imgHtml}${descHtml}<span class="cl-feat-link">🔗 Voir les détails</span></a>
        </details>`;
      }).join('');
      const detailsAttr = isNew
        ? `data-cl-cat="${cat.id}" data-cl-ver="${esc(release.version)}" ontoggle="if(this.open)_clMarkSeen(this.dataset.clCat,this.dataset.clVer,this)"`
        : '';
      const html = `<details class="rl-section" ${detailsAttr}><summary class="rl-sh">${label} ${verBadge}</summary><div class="cl-feat-list">${sections}</div></details>`;
      if (current !== clCatId) return;
      elChangelogLive.innerHTML = html;
      if (!isNew) _clHtml[clCatId] = html;
      return;
    }
  }

  // Fallback RSS (IA, Domotique, ou si Tesla scraping échoue)
  const results = await Promise.allSettled(feeds.map(f =>
    httpGet(f.url).then(xml => parseFeed(xml, f.name, null).map(it => ({...it, _lang: f.lang||'en'})))
  ));
  let items = [];
  results.forEach(r => { if (r.status === 'fulfilled') items = items.concat(r.value); });
  const seen = new Set();
  items = items.filter(it => it.link && !seen.has(it.link) && seen.add(it.link));
  items.sort((a,b) => b.ts - a.ts);
  if (!items.length){ hideChangelogLive(); return; }

  const verRe = /(\d{4}\.\d+\.\d+(?:\.\d+)?|v?\d+\.\d+\.\d+)/i;
  const firstVer = (items[0].title.match(verRe)||[])[1] || null;
  // Grouper par version si elle existe, sinon afficher toutes les entrées (mode flux d'actualités)
  const versionItems = firstVer
    ? items.filter(it => (it.title.match(verRe)||[])[1] === firstVer)
    : items.slice(0, 8);
  const rssIsNew = firstVer && _clSeen[cat.id] !== firstVer;
  if (rssIsNew) _showClNewBadge(cat.id);
  const rssNewBadge = rssIsNew ? ' <span class="cl-new">NEW</span>' : '';
  const verBadge = firstVer ? `<span class="cl-ver">${esc(firstVer)}</span>${rssNewBadge}` : '';

  // Toujours afficher en mode sous-sections (une idée par entrée, photo si disponible)
  const sections = versionItems.map(it => {
    const featTitle = it.title.replace(verRe,'').replace(/^\s*[-–·:,]\s*/,'').replace(/\s*[-–·:,]\s*$/,'').trim() || it.title;
    const imgHtml = it.image ? `<img class="cl-feat-img" src="${esc(it.image)}" alt="" loading="lazy" onerror="this.remove()">` : '';
    const bullets = clBullets(it.summary||'').slice(0,4);
    const body = bullets.length > 1
      ? `<ul class="cl-bullets">${bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`
      : it.summary ? `<p class="cl-excerpt">${esc(it.summary.slice(0,280))}${it.summary.length>280?'…':''}</p>` : '';
    const dateLbl = it.date ? `<span class="cl-meta-date">🕒 ${esc(fmtDate(it.date))}</span>` : '';
    return `<details class="rl-section cl-feat-section"><summary class="rl-sh">${esc(featTitle)}</summary>
      <a class="cl-feature" href="${esc(it.link)}" target="_blank" rel="noopener">${imgHtml}${body}${dateLbl}<span class="cl-feat-link">🔗 Voir les détails</span></a>
    </details>`;
  }).join('');
  const rssDetailsAttr = rssIsNew
    ? `data-cl-cat="${cat.id}" data-cl-ver="${esc(firstVer||'')}" ontoggle="if(this.open)_clMarkSeen(this.dataset.clCat,this.dataset.clVer,this)"`
    : '';
  const html = `<details class="rl-section" ${rssDetailsAttr}><summary class="rl-sh">${labelRss} ${verBadge}</summary><div class="cl-feat-list">${sections}</div></details>`;
  if (current !== clCatId) return;
  elChangelogLive.innerHTML = html;
  if (!rssIsNew) _clHtml[clCatId] = html;
}

function hideChangelogLive(){
  if (elChangelogLive){ elChangelogLive.hidden=true; elChangelogLive.innerHTML=''; }
}

/* ---------- Football Live (France + Toulouse) ---------- */
let _footLiveHtml = null, _footLiveTs = 0;
let _toulouseCache = null, _toulouseCacheTs = 0;
let _worldCupCache = null, _worldCupCacheTs = 0;

function isToulouseTeam(comp){
  const n=(comp?.team?.name||'').toLowerCase(), a=(comp?.team?.abbreviation||'').toUpperCase();
  return n.includes('toulouse') || a==='TOU';
}

// Récupère les buteurs depuis le résumé ESPN (summary endpoint)
async function fetchMatchGoals(leagueId, eventId, homeTeamId){
  try {
    const BASE='https://site.api.espn.com/apis/site/v2/sports/soccer';
    const data=await fetchJson(`${BASE}/${leagueId}/summary?event=${eventId}`);
    const plays=(data?.scoring?.plays||[]).concat(data?.plays||[]);
    return plays
      .filter(p=>/^goal/i.test(p.type?.text||''))
      .map(p=>{
        const min=p.clock?.displayValue||(p.clock?.value!=null?p.clock.value+"'":'');
        const nm=(
          (p.participants||[]).map(pt=>pt.athlete?.displayName||'').filter(Boolean)[0]||
          (p.athletes||[]).map(a=>a.displayName||'').filter(Boolean)[0]||''
        ).split(' ').slice(-1)[0];
        return {nm, min, isHome:String(p.team?.id)===String(homeTeamId)};
      }).filter(g=>g.nm);
  } catch(e){ return []; }
}

// Normalise un événement ESPN "soccer" brut vers le format interne commun,
// partagé par fetchToulouseMatches/fetchWorldCupMatches/fetchFranceSoccer
// (identiques à quelques champs près avant cette extraction).
async function normalizeEspnSoccerEvent(e, {idPrefix, defaultTournament, defaultLeagueId, extra={}}){
  const comps=e.competitions?.[0]?.competitors||[];
  const home=comps.find(c=>c.homeAway==='home'), away=comps.find(c=>c.homeAway==='away');
  const state=e.competitions?.[0]?.status?.type?.state||'';
  const detail=e.competitions?.[0]?.status?.type?.shortDetail||'';
  const live=state==='in', fin=state==='post';
  const d=new Date(e.date||0);
  const sbDetails=e.competitions?.[0]?.details||[];
  let goals=sbDetails
    .filter(dv=>/^goal/i.test(dv.type?.text||''))
    .map(dv=>{
      const min=dv.clock?.displayValue||(dv.clock?.value!=null?dv.clock.value+"'":'');
      const nm=(dv.athletesInvolved?.[0]?.displayName||'').split(' ').slice(-1)[0];
      return {nm, min, isHome:String(dv.team?.id)===String(home?.team?.id)};
    });
  if (!goals.length && (live||fin))
    goals=await fetchMatchGoals(e._lid||defaultLeagueId, e.id, home?.team?.id);
  return {
    id:idPrefix+e.id,
    homeTeam:{name:home?.team?.displayName||home?.team?.name||'?'},
    awayTeam:{name:away?.team?.displayName||away?.team?.name||'?'},
    homeScore:{current:home?.score??''},
    awayScore:{current:away?.score??''},
    status:{type:live?'inprogress':fin?'finished':'notstarted', description:detail},
    startTimestamp:d.getTime()/1000,
    // ESPN ne renseigne jamais e.league par évènement : le nom de la
    // compétition n'existe qu'au sommet de la réponse scoreboard
    // (d.leagues[0].name), propagé ici via e._lname par l'appelant.
    date:d.toISOString().slice(0,10),
    tournament:{name:e._lname||defaultTournament, round:e.competitions?.[0]?.notes?.[0]?.headline||''},
    goals,
    ...extra,
  };
}

// Construit une plage "AAAAMMJJ-AAAAMMJJ" (format accepté par l'API ESPN
// scoreboard?dates=...) couvrant les `daysBack` derniers jours jusqu'à
// aujourd'hui — un seul appel réseau au lieu d'un par jour couvert.
function dateRange(daysBack){
  const fmt=d=>d.toISOString().slice(0,10).replace(/-/g,'');
  const start=new Date(Date.now()-daysBack*86400000);
  return `${fmt(start)}-${fmt(new Date())}`;
}

async function fetchToulouseMatches(){
  if (_toulouseCache && Date.now()-_toulouseCacheTs<5*60*1000) return _toulouseCache;
  const LIGUE_IDS=['fra.1','uefa.europa','uefa.conference'];
  const BASE='https://site.api.espn.com/apis/site/v2/sports/soccer';
  // ESPN accepte une plage "dates=AAAAMMJJ-AAAAMMJJ" en un seul appel : on
  // évite ainsi de doubler le nombre de requêtes (hier + aujourd'hui), ce
  // qui, cumulé sur les 3 ligues, ralentissait bien plus que nécessaire le
  // chargement de l'onglet direct sur une connexion mobile.
  const range=dateRange(1);
  const results=await Promise.allSettled(
    LIGUE_IDS.map(id=>fetchJson(`${BASE}/${id}/scoreboard?dates=${range}`).then(d=>(d.events||[]).map(e=>({...e,_lid:id,_lname:d.leagues?.[0]?.name}))))
  );
  const seen=new Set();
  const raw=results.flatMap(r=>r.status==='fulfilled'?r.value:[])
    .filter(e=>(e.competitions?.[0]?.competitors||[]).some(c=>isToulouseTeam(c)))
    .filter(e=>!seen.has(e.id)&&seen.add(e.id));

  const events=await Promise.all(raw.map(e=>normalizeEspnSoccerEvent(e,
    {idPrefix:'espn-tou-', defaultTournament:'Football', defaultLeagueId:'fra.1'})));
  _toulouseCache=events; _toulouseCacheTs=Date.now();
  return events;
}

function renderFootMatchSection(title, events){
  const renderCard = e => {
    const st=e.status?.type, live=st==='inprogress', fin=st==='finished';
    const hs=e.homeScore?.current??'', as_=e.awayScore?.current??'';
    const hw=fin&&parseInt(hs)>parseInt(as_), aw=fin&&parseInt(as_)>parseInt(hs);
    const badge=live?'<span class="rl-live-dot"></span>':'';
    const time=live?(e.status?.description||'⏱'):'';
    const score=(live||fin)?`<b>${esc(hs)}</b><span class="rl-vs">–</span><b>${esc(as_)}</b>${time?`<span class="rl-time"> ${esc(time)}</span>`:''}`:''
    const hn2=e.homeTeam?.name||'?', an2=e.awayTeam?.name||'?';
    const matchCard=`<div class="rl-match"><span class="rl-tn ${hw?'rl-w':''}">${teamBadge(hn2)}${esc(hn2)}</span><span class="rl-sb">${badge}${score}</span><span class="rl-tn rl-tnr ${aw?'rl-w':''}">${teamBadge(an2)}${esc(an2)}</span></div>`;
    const gs=e.goals||[];
    const hg=gs.filter(g=>g.isHome).map(g=>`${g.nm} ${g.min}`).join(', ');
    const ag=gs.filter(g=>!g.isHome).map(g=>`${g.nm} ${g.min}`).join(', ');
    const scorerLine=(live||fin)&&gs.length?`<div class="rl-scorers"><span>${esc(hg)}</span><span>${esc(ag)}</span></div>`:'';
    const roundLbl=e.tournament?.round?` · ${esc(e.tournament.round)}`:'';
    const chaineHtml=chaineLinksHtml(footChannel(e.tournament?.name), `${hn2} - ${an2}`);
    const compLine=(e.tournament?.name||chaineHtml)?`<div class="rl-jlbl">⚽ ${esc(e.tournament?.name||'')}${roundLbl}${chaineHtml}</div>`:'';
    return compLine+matchCard+scorerLine;
  };
  const liveEvs=events.filter(e=>e.status?.type==='inprogress');
  const doneEvs=events.filter(e=>e.status?.type!=='inprogress');
  let html='';
  if(liveEvs.length)
    html+=`<div class="rl-section rl-live-section"><div class="rl-sh">🔴 ${esc(title)} — En direct<button class="rl-refresh-btn" onclick="manualRefreshLive()" title="Actualiser">⟳</button></div>${liveEvs.map(renderCard).join('')}</div>`;
  if(doneEvs.length)
    html+=`<details class="rl-section"><summary class="rl-sh">${esc(title)} — Résultats récents</summary>${doneEvs.map(renderCard).join('')}</details>`;
  return html;
}

async function fetchWorldCupMatches(){
  if (_worldCupCache && Date.now()-_worldCupCacheTs<5*60*1000) return _worldCupCache;
  const BASE='https://site.api.espn.com/apis/site/v2/sports/soccer';
  const WC_ID='fifa.world';
  // Une plage de 7 jours en un seul appel au lieu de 7 requêtes séparées
  // (c'était l'un des plus gros contributeurs à la lenteur du direct foot :
  // 7 requêtes ESPN simultanées rien que pour cette compétition).
  const r=await fetchJson(`${BASE}/${WC_ID}/scoreboard?dates=${dateRange(6)}`).catch(()=>({events:[]}));
  const raw=(r.events||[]).map(e=>({...e,_lid:WC_ID,_lname:r.leagues?.[0]?.name}));
  const events=await Promise.all(raw.map(e=>normalizeEspnSoccerEvent(e,
    {idPrefix:'espn-wc-', defaultTournament:'FIFA World Cup', defaultLeagueId:WC_ID})));
  _worldCupCache=events; _worldCupCacheTs=Date.now();
  return events;
}

async function loadFootballLive(opts={}){
  if (!elFootballLive) return;
  if (_footLiveHtml && Date.now()-_footLiveTs<5*60*1000 && !opts.liveRefresh){
    elFootballLive.hidden=false; elFootballLive.innerHTML=_footLiveHtml; return;
  }
  if (opts.liveRefresh){ _frSocCache=null; _toulouseCache=null; _worldCupCache=null; }
  // Un withDeadline par compétition (pas un seul autour du Promise.all) :
  // sinon une compétition lente ferait retomber les deux autres à vide
  // alors qu'elles avaient déjà répondu.
  const [frSoccer, toulouse, worldCup]=await Promise.all([
    withDeadline(fetchFranceSoccer().catch(()=>[]), 20000, []),
    withDeadline(fetchToulouseMatches().catch(()=>[]), 20000, []),
    withDeadline(fetchWorldCupMatches().catch(()=>[]), 20000, []),
  ]);
  const frMatches=frSoccer.filter(e=>e.status?.type==='inprogress'||e.status?.type==='finished');
  const touMatches=toulouse.filter(e=>e.status?.type==='inprogress'||e.status?.type==='finished');
  const wcMatches=worldCup
    .filter(e=>e.status?.type==='inprogress'||e.status?.type==='finished')
    .sort((a,b)=>b.startTimestamp-a.startTimestamp);
  let html='';
  if (wcMatches.length) html+=renderFootMatchSection('🌍 Coupe du Monde',wcMatches);
  if (frMatches.length) html+=renderFootMatchSection('🇫🇷 Équipe de France',frMatches);
  if (touMatches.length) html+=renderFootMatchSection('🔴 Toulouse FC',touMatches);
  elFootballLive.hidden=!html;
  elFootballLive.innerHTML=html;
  if (html){ _footLiveHtml=html; _footLiveTs=Date.now(); }
  const hasLive=[...frSoccer,...toulouse,...worldCup].some(e=>e.status?.type==='inprogress');
  if (hasLive) scheduleLiveRefresh(()=>loadFootballLive({liveRefresh:true}));
}

function hideFootballLive(){
  if (elFootballLive){ elFootballLive.hidden=true; elFootballLive.innerHTML=''; }
  _footLiveHtml=null;
  stopLiveRefresh();
}

/* ---------- chargement catégorie ---------- */
// Les podcasts sortent souvent une fois par mois : 15 j les masquait tous.
function maxAge(tab){ return (tab==='pods' ? 90 : 15)*24*3600*1000; }
let _defaultUrls = null;
function DEFAULT_URLS(){
  if (!_defaultUrls) _defaultUrls = new Set((DEFAULTS?.categories||[]).flatMap(c=>[...(c.feeds||[]),...(c.feeds_en||[])]).map(f=>f.url));
  return _defaultUrls;
}
function cacheKey(id, tab){ return 'feedcache:'+id+(tab==='pods'?':pod':''); }

/* barre de sous-onglets Articles / Podcasts (affichée seulement si la catégorie a des podcasts) */
function renderSubtabs(cat){
  const hasRadio = !!(WEBRADIOS[cat.id]?.length);
  if (cat.id === 'rugby'){
    elSubtabs.hidden = false;
    const onRadio = currentTab === 'radio';
    elSubtabs.innerHTML =
      `<button class="subtab${_rugbySubMode==='main'&&!onRadio?' active':''}" data-rugby="main">🏉 Club & Intl</button>`+
      `<button class="subtab${_rugbySubMode==='u20'&&!onRadio?' active':''}" data-rugby="u20">🌱 -20 ans</button>`+
      (hasRadio?`<button class="subtab${onRadio?' active':''}" data-tab="radio">📻 Radio</button>`:'');
    return;
  }
  const hasPodSub = hasPods(cat) && hasNews(cat);
  if (!hasPodSub && !hasRadio){ elSubtabs.hidden=true; elSubtabs.innerHTML=''; return; }
  elSubtabs.hidden=false;
  let h = `<button class="subtab${currentTab==='news'?' active':''}" data-tab="news">📰 Articles</button>`;
  if (hasPodSub) h += `<button class="subtab${currentTab==='pods'?' active':''}" data-tab="pods">🎙️ Podcasts</button>`;
  if (hasRadio)  h += `<button class="subtab${currentTab==='radio'?' active':''}" data-tab="radio">📻 Radio</button>`;
  elSubtabs.innerHTML = h;
}

/* ---------- Offres bancaires (placement) ---------- */
const BANKING_OFFERS = {
  updated: '2026-07-08',
  note_livrets: '⚠️ Hausse du Livret A attendue au 1er août 2026 (vers 1,70–2,00 %)',
  livrets: [
    { nom:'Livret A',  taux:'1,50 %', plafond:'22 950 €',  net:true,  note:'Garanti, disponible, défiscalisé — hausse attendue le 1er août' },
    { nom:'LDDS',      taux:'1,50 %', plafond:'12 000 €',  net:true,  note:'Même taux que le Livret A — résidents fiscaux FR' },
    { nom:'LEP',       taux:'2,50 %', plafond:'10 000 €',  net:true,  note:'Sous conditions de revenus — hausse attendue le 1er août' },
    { nom:'PEL',       taux:'2,25 %', plafond:'61 200 €',  net:false, note:'Taux brut (ouvertures 2024+) — bloqué 4 ans minimum' },
    { nom:'CEL',       taux:'1,00 %', plafond:'15 300 €',  net:false, note:'Taux brut — droit à prêt immobilier' },
  ],
  primes: [
    { banque:'Hello bank!',  offre:'Compte + Hello Prime offerte', prime:'jusqu\'à 300 €', fin:'2026-08-10', cond:'Conditions sur le site',          lien:'https://www.hellobank.fr' },
    { banque:'BNP Paribas',  offre:'Compte courant',               prime:'jusqu\'à 270 €', fin:'2026-12-31', cond:'Voir conditions sur le site',     lien:'https://mabanque.bnpparibas.com' },
    { banque:'Fortuneo',     offre:'Compte + CB (25 ans)',          prime:'jusqu\'à 250 €', fin:'2026-12-31', cond:'Mobilité bancaire neoChange',      lien:'https://www.fortuneo.fr' },
    { banque:'Monabanq',     offre:'Compte courant',                prime:'jusqu\'à 200 €', fin:'2026-12-31', cond:'80 € souscription + CB Visa Prem', lien:'https://www.monabanq.com' },
  ],
  primes_epargne: [
    { banque:'Cashbee',          offre:'Livret Cashbee Plus',    prime:'50 €',          fin:'2026-12-31', cond:'Prime parrainage + taux boosté 3 mois',     lien:'https://www.cashbee.fr' },
    { banque:'Fortuneo',         offre:'Livret Fortuneo+',       prime:'jusqu\'à 80 €', fin:'2026-12-31', cond:'Offre couplée à l\'ouverture d\'un compte', lien:'https://www.fortuneo.fr' },
    { banque:'BoursoBank',       offre:'Livret BoursoLivret',    prime:'voir site',     fin:'2026-12-31', cond:'Conditions selon offre en cours',            lien:'https://www.boursobank.com' },
    { banque:'Placement Direct', offre:'Livret bienvenue',       prime:'taux boosté',   fin:'2026-12-31', cond:'Taux préférentiel garanti 3 mois',           lien:'https://www.placementdirect.fr' },
  ],
  livrets_boostes: [
    { banque:'Distingo Bank',     taux:'voir site', duree:'boosté',  plafond:'150 000 €',  lien:'https://www.distingo.com' },
    { banque:'Zesto (Renault)',   taux:'voir site', duree:'boosté',  plafond:'100 000 €',  lien:'https://www.renaultbank.fr' },
    { banque:'Cashbee',           taux:'voir site', duree:'boosté',  plafond:'75 000 €',   lien:'https://www.cashbee.fr' },
    { banque:'Placement Direct',  taux:'voir site', duree:'boosté',  plafond:'100 000 €',  lien:'https://www.placementdirect.fr' },
    { banque:'Meilleurtaux',      taux:'voir site', duree:'boosté',  plafond:'100 000 €',  lien:'https://placement.meilleurtaux.com' },
  ],
  top_actions: [
    { nom:'Brit. American Tobacco', ticker:'BATS', pays:'🇬🇧', rendement:'~9,5 %', dividende:'2,24 £', secteur:'Tabac',     marche:'LSE',      lien:'https://www.boursorama.com/cours/1rPBATS/' },
    { nom:'Vodafone',               ticker:'VOD',  pays:'🇬🇧', rendement:'~9,0 %', dividende:'0,09 €', secteur:'Télécom',   marche:'LSE',      lien:'https://www.boursorama.com/cours/1rPVOD/' },
    { nom:'Orange',                 ticker:'ORA',  pays:'🇫🇷', rendement:'~8,5 %', dividende:'0,70 €', secteur:'Télécom',   marche:'Euronext', lien:'https://www.boursorama.com/cours/1rPORA/' },
    { nom:'Altria',                 ticker:'MO',   pays:'🇺🇸', rendement:'~8,5 %', dividende:'4,08 $', secteur:'Tabac',     marche:'NYSE',     lien:'https://www.boursorama.com/cours/1rDMO/' },
    { nom:'Rio Tinto',              ticker:'RIO',  pays:'🇦🇺', rendement:'~8,0 %', dividende:'5,84 $', secteur:'Mines',     marche:'LSE/ASX',  lien:'https://www.boursorama.com/cours/1rPRIO/' },
    { nom:'BNP Paribas',            ticker:'BNP',  pays:'🇫🇷', rendement:'~8,0 %', dividende:'4,60 €', secteur:'Banque',    marche:'Euronext', lien:'https://www.boursorama.com/cours/1rPBNP/' },
    { nom:'Enbridge',               ticker:'ENB',  pays:'🇨🇦', rendement:'~7,0 %', dividende:'3,78 CA$',secteur:'Énergie',  marche:'TSX',      lien:'https://www.boursorama.com/cours/1rDENB/' },
    { nom:'AT&T',                   ticker:'T',    pays:'🇺🇸', rendement:'~6,5 %', dividende:'1,11 $', secteur:'Télécom',   marche:'NYSE',     lien:'https://www.boursorama.com/cours/1rDT/' },
    { nom:'BASF',                   ticker:'BAS',  pays:'🇩🇪', rendement:'~6,5 %', dividende:'2,25 €', secteur:'Chimie',    marche:'XETRA',    lien:'https://www.boursorama.com/cours/1zBBAS/' },
    { nom:'Verizon',                ticker:'VZ',   pays:'🇺🇸', rendement:'~6,5 %', dividende:'2,66 $', secteur:'Télécom',   marche:'NYSE',     lien:'https://www.boursorama.com/cours/1rDVZ/' },
  ],
  brokers: [
    { nom:'Trade Republic', pays:'🇩🇪', frais_ordre:'1 €',             garde:'0 €/an', atouts:'PEA · CTO · épargne programmée · fractionnées · intérêts sur liquidités',          lien:'https://www.traderepublic.com/fr-fr' },
    { nom:'DEGIRO',         pays:'🇳🇱', frais_ordre:'0,50 € + 0,004 %', garde:'0 €/an', atouts:'30+ bourses mondiales · app mobile · ETF Core gratuits',                           lien:'https://www.degiro.fr' },
    { nom:'Bourse Direct',  pays:'🇫🇷', frais_ordre:'0,99 €',           garde:'0 €/an', atouts:'PEA · SRD · meilleur service client FR · courtier agréé AMF',                     lien:'https://www.boursedirect.fr' },
    { nom:'XTB',            pays:'🇵🇱', frais_ordre:'0 € < 100k €/mois',garde:'0 €/an', atouts:'ETF gratuits · formation · CTO · levier · démo gratuite',                          lien:'https://www.xtb.com/fr' },
    { nom:'Interactive Brokers',pays:'🇺🇸',frais_ordre:'0,35–0,65 €',  garde:'0 €/an', atouts:'150+ marchés · multi-devises · options · professionnel · intérêts liquidités 4,5 %',lien:'https://www.interactivebrokers.com' },
    { nom:'Boursorama Bourse',pays:'🇫🇷',frais_ordre:'1,99 €',          garde:'0 €/an', atouts:'PEA · SRD · intégré au compte bancaire BoursoBank · bons plans',                  lien:'https://www.boursorama.com/bourse' },
    { nom:'Saxo Banque',    pays:'🇩🇰', frais_ordre:'dès 3 €',          garde:'0 €/an', atouts:'Options · devises · CFD · gamme pro · analyse intégrée',                           lien:'https://www.home.saxo/fr-fr' },
  ],
  avantages_actionnaires: [
    // France — avantages en nature
    { nom:'Eurotunnel',      ticker:'GET',  pays:'🇫🇷', condition:'1 action nominative',     avantage:'30 traversées Eurotunnel gratuites / an (valeur ~900 €)',                         lien:'https://www.boursorama.com/cours/1rPGET/' },
    { nom:'Accor',           ticker:'AC',   pays:'🇫🇷', condition:'Nominatif ≥ 1 an',        avantage:'Carte Accor Plus offerte — 30 % de remise dans les hôtels du groupe',            lien:'https://www.boursorama.com/cours/1rPAC/' },
    { nom:'Renault',         ticker:'RNO',  pays:'🇫🇷', condition:'Nominatif pur ≥ 4 ans',   avantage:'1 000 € de remise sur l\'achat d\'un véhicule neuf Renault ou Dacia',           lien:'https://www.boursorama.com/cours/1rPRNO/' },
    { nom:'SEB',             ticker:'SK',   pays:'🇫🇷', condition:'Nominatif pur ≥ 4 ans',   avantage:'-20 % sur les produits du groupe (Tefal, Krups, Rowenta, Moulinex…)',           lien:'https://www.boursorama.com/cours/1rPSK/' },
    { nom:'Hermès',          ticker:'RMS',  pays:'🇫🇷', condition:'1 action + présence AG',  avantage:'Objet artisanal signé offert à l\'AG (foulard, accessoire…) — très exclusif',   lien:'https://www.boursorama.com/cours/1rPRMS/' },
    { nom:'LVMH',            ticker:'MC',   pays:'🇫🇷', condition:'1 action + présence AG',  avantage:'Accès AG privé + cadeaux des maisons du groupe (mode, champagne…)',             lien:'https://www.boursorama.com/cours/1rPMC/' },
    { nom:'Pernod Ricard',   ticker:'RI',   pays:'🇫🇷', condition:'1 action + présence AG',  avantage:'Coffret de spiritueux offert à l\'assemblée générale (~60 €)',                   lien:'https://www.boursorama.com/cours/1rPRI/' },
    { nom:'Michelin',        ticker:'ML',   pays:'🇫🇷', condition:'Nominatif ≥ 4 ans',       avantage:'-30 % sur les pneumatiques via le réseau Euromaster',                           lien:'https://www.boursorama.com/cours/1rPML/' },
    { nom:'Air France-KLM',  ticker:'AF',   pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Réduction sur billets Air France + dividende majoré +10 %',                     lien:'https://www.boursorama.com/cours/1rPAF/' },
    // France — dividende majoré +10 %
    { nom:'TotalEnergies',   ticker:'TTE',  pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Dividende majoré +10 % (plafond 0,5 % du capital social)',                      lien:'https://www.boursorama.com/cours/1rPFP/' },
    { nom:'Saint-Gobain',    ticker:'SGO',  pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Dividende majoré +10 % (plafond 0,5 % du capital social)',                      lien:'https://www.boursorama.com/cours/1rPSGO/' },
    { nom:'Vinci',           ticker:'DG',   pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Dividende majoré +10 % (plafond 0,5 % du capital social)',                      lien:'https://www.boursorama.com/cours/1rPDG/' },
    { nom:'L\'Oréal',        ticker:'OR',   pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Dividende majoré +10 % (plafond 0,5 % du capital social)',                      lien:'https://www.boursorama.com/cours/1rPOR/' },
    { nom:'Danone',          ticker:'BN',   pays:'🇫🇷', condition:'Nominatif pur ≥ 2 ans',   avantage:'Dividende majoré +10 % (plafond 0,5 % du capital social)',                      lien:'https://www.boursorama.com/cours/1rPBN/' },
    // International — croisières
    { nom:'Royal Caribbean',  ticker:'RCL',  pays:'🇺🇸', condition:'≥ 100 actions',           avantage:'$100–$250 de crédit à bord par croisière réservée (valable toutes compagnies)',  lien:'https://www.boursorama.com/cours/1rDRCL/' },
    { nom:'Carnival Corp.',   ticker:'CCL',  pays:'🇺🇸', condition:'≥ 100 actions',           avantage:'$50–$250 de crédit à bord par croisière (Carnival, Costa, MSC, P&O…)',          lien:'https://www.boursorama.com/cours/1rDCCL/' },
    { nom:'Norwegian Cruise', ticker:'NCLH', pays:'🇺🇸', condition:'≥ 100 actions',           avantage:'$50–$250 de crédit à bord par croisière Norwegian/Regent/Oceania',              lien:'https://www.boursorama.com/cours/1rDNCLH/' },
    // International — Berkshire Hathaway
    { nom:'Berkshire Hathaway',ticker:'BRK.B',pays:'🇺🇸',condition:'1 action',               avantage:'AG Omaha : -8 % GEICO assurance · remises Nebraska Furniture Mart, See\'s Candies, Borsheims bijouterie…', lien:'https://www.boursorama.com/cours/1rDBRK/' },
    // Royaume-Uni
    { nom:'Whitbread',        ticker:'WTB',  pays:'🇬🇧', condition:'1 action nominative',     avantage:'Carte de réduction Premier Inn + restaurants Beefeater/Bar+Block',               lien:'https://www.boursorama.com/cours/1rPWTB/' },
  ],
  etf_dividendes: [
    { nom:'iShares MSCI Eur. High Dividend', ticker:'IDVY',  eligible:'PEA', rendement:'~4,5 %', ter:'0,40 %', frequence:'Trim.', isin:'IE00B0M63284', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00B0M63284' },
    { nom:'BNP Easy MSCI Europe Dividend+',  ticker:'EDIV',  eligible:'PEA', rendement:'~4,5 %', ter:'0,30 %', frequence:'Sem.',  isin:'FR0011550185', lien:'https://www.justetf.com/fr/etf-profile.html?isin=FR0011550185' },
    { nom:'Amundi MSCI Eur. High Dividend',  ticker:'EHDV',  eligible:'PEA', rendement:'~4,0 %', ter:'0,30 %', frequence:'Sem.',  isin:'LU1681041114', lien:'https://www.justetf.com/fr/etf-profile.html?isin=LU1681041114' },
    { nom:'Lyxor MSCI Europe Value',         ticker:'LVAL',  eligible:'PEA', rendement:'~3,5 %', ter:'0,20 %', frequence:'Ann.',  isin:'LU1215454460', lien:'https://www.justetf.com/fr/etf-profile.html?isin=LU1215454460' },
    { nom:'iShares STOXX Global Select Div', ticker:'ISPA',  eligible:'CTO', rendement:'~4,5 %', ter:'0,46 %', frequence:'Trim.', isin:'DE0002635299', lien:'https://www.justetf.com/fr/etf-profile.html?isin=DE0002635299' },
    { nom:'Vanguard FTSE All-World Hi Div',  ticker:'VHYL',  eligible:'CTO', rendement:'~3,5 %', ter:'0,29 %', frequence:'Trim.', isin:'IE00B8GKDB10', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00B8GKDB10' },
    { nom:'SPDR Global Dividend Aristocrats',ticker:'GBDV',  eligible:'CTO', rendement:'~4,0 %', ter:'0,45 %', frequence:'Trim.', isin:'IE00B9CQXS71', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00B9CQXS71' },
    { nom:'iShares MSCI World Quality Div',  ticker:'WQDV',  eligible:'CTO', rendement:'~3,5 %', ter:'0,38 %', frequence:'Trim.', isin:'IE00BYYHSQ67', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00BYYHSQ67' },
    { nom:'Global X SuperDividend UCITS',    ticker:'SDVD',  eligible:'CTO', rendement:'~7,0 %', ter:'0,45 %', frequence:'Mens.', isin:'IE00077FRP95', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00077FRP95' },
    { nom:'WisdomTree Global Qual. Div Gr.', ticker:'GGRG',  eligible:'CTO', rendement:'~2,5 %', ter:'0,38 %', frequence:'Trim.', isin:'IE00BZ56RN96', lien:'https://www.justetf.com/fr/etf-profile.html?isin=IE00BZ56RN96' },
  ],
};

const BANKING_JSON_URL='https://raw.githubusercontent.com/laurentsar/flux-rss/master/www/data/banking.json';

function renderPlacementOffers(o){
  if (!o) o = BANKING_OFFERS;
  const rawDate = o.generated || o.updated || '';
  const updDate = rawDate ? new Date(rawDate).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}) : '';

  const livretRows = o.livrets.map(l=>`
    <div class="bk-row">
      <span class="bk-name">${esc(l.nom)}</span>
      <span class="bk-rate ${l.net?'bk-net':''}">${esc(l.taux)}</span>
      <span class="bk-cap">${esc(l.plafond)}</span>
      <span class="bk-note">${esc(l.note)}</span>
    </div>`).join('');

  const primeRows = o.primes.map(p=>{
    const fin = new Date(p.fin+'T00:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
    return `<a class="bk-row bk-link" href="${esc(p.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(p.banque)}</span>
      <span class="bk-rate bk-bonus">${esc(p.prime)}</span>
      <span class="bk-cap">${esc(p.offre)}</span>
      <span class="bk-note">${esc(p.cond)} · jusqu'au ${fin}</span>
    </a>`;
  }).join('');

  const primeEpRows = (o.primes_epargne||[]).map(p=>{
    const fin = p.fin ? new Date(p.fin+'T00:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}) : '';
    return `<a class="bk-row bk-link" href="${esc(p.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(p.banque)}</span>
      <span class="bk-rate bk-bonus">${esc(p.prime)}</span>
      <span class="bk-cap">${esc(p.offre)}</span>
      <span class="bk-note">${esc(p.cond)}${fin?' · jusqu\'au '+fin:''}</span>
    </a>`;
  }).join('');

  const boostRows = o.livrets_boostes.map(b=>`
    <a class="bk-row bk-link" href="${esc(b.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(b.banque)}</span>
      <span class="bk-rate bk-net">${esc(b.taux)}</span>
      <span class="bk-cap">${esc(b.plafond)}</span>
      <span class="bk-note">Boosté ${esc(b.duree)} puis taux de base</span>
    </a>`).join('');

  const actionRows = (o.top_actions||[]).map(a=>`
    <a class="bk-row bk-link" href="${esc(a.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(a.pays||'')} ${esc(a.nom)} <span class="bk-ticker">${esc(a.ticker)}</span></span>
      <span class="bk-rate bk-net">${esc(a.rendement)}</span>
      <span class="bk-cap">${esc(a.dividende)}/an</span>
      <span class="bk-note">${esc(a.secteur)}${a.marche?' · '+esc(a.marche):''}</span>
    </a>`).join('');

  const brokerRows = (o.brokers||[]).map(b=>`
    <a class="bk-row bk-link" href="${esc(b.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(b.pays||'')} ${esc(b.nom)}</span>
      <span class="bk-rate bk-bonus">${esc(b.frais_ordre)}</span>
      <span class="bk-cap">${esc(b.garde)}</span>
      <span class="bk-note">${esc(b.atouts)}</span>
    </a>`).join('');

  const _avList = o.avantages_actionnaires||[];
  const SHOW_AV = 7;
  const avRows = _avList.map((a,i)=>`
    <a class="bk-row bk-link bk-av-row${i>=SHOW_AV?' bk-hidden':''}" href="${esc(a.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(a.pays||'')} ${esc(a.nom)} <span class="bk-ticker">${esc(a.ticker)}</span></span>
      <span class="bk-cap">${esc(a.condition)}</span>
      <span class="bk-note bk-av-span">${esc(a.avantage)}</span>
    </a>`).join('');
  const _avMore = Math.max(0,_avList.length-SHOW_AV);
  const avMoreBtn = _avMore>0?`<button class="bk-more-btn" onclick="this.closest('.bk-g-av').querySelectorAll('.bk-hidden').forEach(el=>el.classList.remove('bk-hidden'));this.remove()">Voir les ${_avMore} autres avantages ↓</button>`:'';

  const etfRows = (o.etf_dividendes||[]).map(e=>`
    <a class="bk-row bk-link" href="${esc(e.lien)}" target="_blank" rel="noopener">
      <span class="bk-name">${esc(e.nom)} <span class="bk-ticker">${esc(e.ticker)}</span></span>
      <span class="bk-rate bk-net">${esc(e.rendement)}</span>
      <span class="bk-cap">${esc(e.ter)} · ${esc(e.frequence)}</span>
      <span class="bk-note"><span class="bk-badge ${e.eligible==='PEA'?'bk-badge-pea':'bk-badge-cto'}">${esc(e.eligible)}</span> ${esc(e.isin||'')}</span>
    </a>`).join('');

  const noteHtml = (o.note || o.note_livrets) ? `<div class="bk-alert">${esc(o.note || o.note_livrets)}</div>` : '';
  return `<details class="rl-section bk-section">
    <summary class="rl-sh">💰 Meilleures offres bancaires &amp; placement <span class="bk-upd">vérifié ${updDate}</span></summary>
    <div class="bk-body">
      ${noteHtml}
      <details class="bk-sub">
        <summary class="bk-sub-sh">📈 Livrets réglementés <span class="bk-sub-detail">taux nets · garantis</span></summary>
        <div class="bk-header"><span>Produit</span><span>Taux</span><span>Plafond</span><span>Note</span></div>
        ${livretRows}
      </details>
      <details class="bk-sub">
        <summary class="bk-sub-sh">🎁 Primes de bienvenue <span class="bk-sub-detail">comptes courants &amp; épargne</span></summary>
        <div class="bk-header"><span>Banque</span><span>Prime</span><span>Offre</span><span>Conditions</span></div>
        ${primeRows}
        ${primeEpRows ? `<div class="bk-group-lbl" style="margin-top:10px">🏦 Comptes d'épargne</div>
        <div class="bk-header"><span>Banque</span><span>Prime</span><span>Produit</span><span>Conditions</span></div>
        ${primeEpRows}` : ''}
      </details>
      <details class="bk-sub">
        <summary class="bk-sub-sh">🚀 Livrets boostés <span class="bk-sub-detail">taux temporaires</span></summary>
        <div class="bk-header"><span>Banque</span><span>Taux</span><span>Plafond</span><span>Durée</span></div>
        ${boostRows}
      </details>
      ${actionRows ? `<details class="bk-sub">
        <summary class="bk-sub-sh">📊 Top 10 actions à dividende <span class="bk-sub-detail">Mondial · ${updDate}</span></summary>
        <div class="bk-header"><span>Société</span><span>Rendement</span><span>Dividende</span><span>Secteur · Marché</span></div>
        ${actionRows}
        <div class="bk-disclaimer">⚠️ Rendements indicatifs basés sur le cours actuel — varient quotidiennement. Hors fiscalité (PFU 30 % sauf PEA/PEA-PME). Retenue à la source pour actions étrangères.</div>
      </details>` : ''}
      ${etfRows.length ? `<details class="bk-sub">
        <summary class="bk-sub-sh">🧩 ETF à fort dividende <span class="bk-sub-detail">PEA &amp; CTO · ${updDate}</span></summary>
        <div class="bk-header"><span>ETF</span><span>Rendement</span><span>TER · Fréq.</span><span>Éligibilité · ISIN</span></div>
        ${etfRows}
        <div class="bk-disclaimer">💡 ETF PEA : dividendes réinvestis automatiquement, fiscalité allégée après 5 ans. ETF CTO : distribution soumise au PFU 30 %. Rendements nets de frais ETF, bruts de fiscalité personnelle.</div>
      </details>` : ''}
      ${brokerRows ? `<details class="bk-sub">
        <summary class="bk-sub-sh">🏛️ Brokers &amp; plateformes <span class="bk-sub-detail">gestion de portefeuille</span></summary>
        <div class="bk-header"><span>Broker</span><span>Frais/ordre</span><span>Garde/an</span><span>Atouts</span></div>
        ${brokerRows}
      </details>` : ''}
      ${avRows ? `<details class="bk-sub">
        <summary class="bk-sub-sh">🎖️ Avantages actionnaires</summary>
        <div class="bk-header bk-av-header"><span>Société</span><span>Condition</span><span>Avantage</span></div>
        <div class="bk-g-av">${avRows}${avMoreBtn}</div>
        <div class="bk-disclaimer">ℹ️ Avantages soumis à conditions — consultez les sites des émetteurs. Certains nécessitent l'inscription en nominatif pur (via votre broker ou directement chez l'émetteur).</div>
      </details>` : ''}
    </div>
  </details>`;
}

async function loadPlacementLive(){
  if (!elPlacementLive) return;
  elPlacementLive.hidden = false;
  elPlacementLive.innerHTML = renderPlacementOffers();  // fallback rapide
  let data = null;
  try{ data=await (await fetchWithTimeout(BANKING_JSON_URL+'?_='+Date.now(),{cache:'no-store'},10000)).json(); }catch(e){}
  if (!data){ try{ data=await (await fetch('data/banking.json')).json(); }catch(e){} }
  if (data) elPlacementLive.innerHTML = renderPlacementOffers(data);
}

function hidePlacementLive(){
  if (!elPlacementLive) return;
  elPlacementLive.hidden = true;
  elPlacementLive.innerHTML = '';
}

/* ---------- webradio ---------- */
function renderRadioStations(stations){
  if (!stations.length) return '<div class="rl-loading">Aucune webradio disponible.</div>';
  const np = _radioNowPlaying;
  const playing = np && _audioEl && !_audioEl.paused;
  return `<div class="radio-list">${stations.map((s,i)=>{
    const active = np?.u === s.u;
    const status = active
      ? `<div class="radio-card-status${playing?'':' paused'}">${playing?'En direct':'En pause'}</div>`
      : '';
    return `<button class="radio-card${active?' playing':''}" data-radio-idx="${i}">
      <span class="radio-card-emoji">${esc(s.e||'📻')}</span>
      <div class="radio-card-info"><div class="radio-card-name">${esc(s.n)}</div>${status}</div>
      <span class="radio-card-pp">${active?(playing?'⏸':'▶'):'▶'}</span>
    </button>`;
  }).join('')}</div>`;
}
function loadRadioTab(cat){
  hideChangelogLive(); hideRugbyLive(); hideFootballLive(); hidePlacementLive();
  elArticles.innerHTML = renderRadioStations(WEBRADIOS[cat.id]||[]);
  elStatus.textContent = '📻 Webradio';
}
function _reRenderRadioList(){
  if (currentTab !== 'radio') return;
  const cat = DATA?.categories?.find(c=>c.id===current);
  if (cat) elArticles.innerHTML = renderRadioStations(WEBRADIOS[cat.id]||[]);
}
function updateRadioBar(){
  const bar = document.getElementById('radio-bar');
  if (!bar) return;
  if (!_radioNowPlaying){ bar.hidden=true; return; }
  const playing = _audioEl && !_audioEl.paused;
  bar.hidden = false;
  bar.innerHTML =
    `<span class="radio-bar-info">${esc(_radioNowPlaying.e||'📻')} ${esc(_radioNowPlaying.n)}</span>`+
    `<button class="radio-bar-pp" id="radio-bar-pp">${playing?'⏸':'▶'}</button>`+
    `<button class="radio-bar-stop" id="radio-bar-stop">✕</button>`;
  document.getElementById('radio-bar-pp').onclick = toggleRadio;
  document.getElementById('radio-bar-stop').onclick = stopRadio;
}
function playStation(idx){
  const stations = WEBRADIOS[current]||[];
  const s = stations[idx]; if (!s) return;
  if (!_audioEl){
    _audioEl = new Audio();
    _audioEl.preload = 'none';
    _audioEl.onplay = _audioEl.onpause = ()=>{ updateRadioBar(); _reRenderRadioList(); };
  }
  if (_radioNowPlaying?.u === s.u){
    _audioEl.paused ? _audioEl.play().catch(()=>{}) : _audioEl.pause();
  } else {
    _radioNowPlaying = s;
    _audioEl.src = s.u;
    _audioEl.play().catch(()=>{});
  }
  updateRadioBar();
  _reRenderRadioList();
}
function toggleRadio(){
  if (!_audioEl) return;
  _audioEl.paused ? _audioEl.play().catch(()=>{}) : _audioEl.pause();
}
function stopRadio(){
  if (_audioEl){ _audioEl.pause(); _audioEl.src=''; }
  _radioNowPlaying = null;
  updateRadioBar();
  _reRenderRadioList();
}

async function loadCategory(cat, {silent=false}={}){
  _footLiveHtml = null;
  current = cat.id;
  if (!hasNews(cat) && hasPods(cat)) currentTab='pods';      // catégorie 100% podcasts (ex. Podcasts globale)
  else if (currentTab==='pods' && !hasPods(cat)) currentTab='news';
  else if (currentTab==='radio' && !WEBRADIOS[cat.id]?.length) currentTab='news';
  const [a,b] = CAT_COLORS[cat.id] || ['#F26522','#A8400F'];
  document.documentElement.style.setProperty('--a',a);
  document.documentElement.style.setProperty('--b',b);
  $('#hero-sub').textContent = cat.label;
  renderSubtabs(cat);
  if (cat.id==='rugby' && currentTab==='news') loadRugbyLive(); else hideRugbyLive();
  if (cat.id==='football' && currentTab==='news') loadFootballLive(); else hideFootballLive();
  if (cat.id==='placement' && currentTab==='news') loadPlacementLive(); else hidePlacementLive();
  const _hasChangelog = cat.feeds_changelog?.length || ['tesla','domotique','ia','vr','solaire'].includes(cat.id);
  if (_hasChangelog && currentTab==='news') loadChangelogLive(cat); else hideChangelogLive();

  if (currentTab === 'radio'){ loadRadioTab(cat); return; }

  // cache immédiat
  let cached = null;
  try{ cached = JSON.parse(localStorage.getItem(cacheKey(cat.id, currentTab)) || 'null'); }catch(e){}
  if (cached?.items) { const _c=Date.now()-maxAge(currentTab); cached.items=cached.items.filter(it=>!it.ts||it.ts>=_c); }
  const isSlowConn = slowConnection();
  if (cached && cached.items && cached.items.length){
    render(cached.items, cat.id, cached.ts);
    // Connexion lente + cache < 30 min → on garde le cache, pas de requête réseau
    if (isSlowConn && Date.now() - (cached.ts||0) < 30*60*1000){
      elStatus.textContent += ' · 📶 cache (connexion lente)';
      return;
    }
  } else if (!silent){
    elArticles.innerHTML = '';
    elStatus.innerHTML = '<span class="spinner"></span>Chargement des flux…';
  }

  elRefresh.classList.add('spinning');
  const tab = currentTab;
  const activeFeeds = feedsForTab(cat, tab);
  if (!activeFeeds.length){
    elRefresh.classList.remove('spinning');
    elArticles.innerHTML=''; RENDERED=[];
    elStatus.textContent = tab==='pods' ? "Aucun podcast dans cette catégorie pour l'instant." : 'Aucune source.';
    return;
  }
  // Limite la concurrence : 2 requêtes simultanées sur connexion lente, 4 sinon
  const pool = makePool(isSlowConn ? 2 : 4);

  // Dédoublonne (URL, puis titre normalisé — Google News ressert souvent le
  // même article sous des liens de redirection différents selon la requête),
  // écarte les articles de plus de 15 j, trie du plus récent.
  const prepare = (list) => {
    const seen = new Set();
    const seenTitles = new Set();
    const cutoff = Date.now() - maxAge(tab);
    return list
      .filter(it => it.link && !seen.has(it.link) && seen.add(it.link))
      .filter(it => !it.ts || it.ts >= cutoff)
      .sort((x,y) => y.ts - x.ts)
      .filter(it => {
        const key = slug(it.title, '');
        if (!key) return true; // titre atypique : ne pas dédoublonner à l'aveugle
        if (seenTitles.has(key)) return false;
        seenTitles.add(key);
        return true;
      })
      .slice(0, MAX_SHOW);
  };

  // Affichage au fil de l'eau : un flux lent (ou une passerelle CORS qui met
  // 10 s à échouer) ne doit plus laisser la catégorie vide en attendant les
  // autres. On repeint dès qu'un flux répond, avec un léger regroupement.
  let acc = [], paintT = 0;
  const paint = () => {
    if (current !== cat.id || currentTab !== tab) return;
    const partial = prepare(acc);
    if (partial.length) render(partial, cat.id, Date.now());
  };
  const schedulePaint = () => { clearTimeout(paintT); paintT = setTimeout(paint, 200); };

  const ready = await haFeeds(cat.id);
  await Promise.allSettled(activeFeeds.map(f => pool(async () => {
    const kind = tab==='pods' ? (f.kind||'audio') : null;
    let got;
    try{
      if (ready[f.url]){
        got = parseFeed(ready[f.url], f.name, kind);
        if (got.length){ acc = acc.concat(got); schedulePaint(); return got; }
      }
      // Flux par défaut absent du cache = site en panne : ne pas attendre 30 s les passerelles.
      if (Object.keys(ready).length && DEFAULT_URLS().has(f.url)) return [];
      got = parseFeed(await httpGet(f.url), f.name, kind);
      if (!got.length) throw new Error('flux vide');
    }catch(e){
      if (isNative) throw e;   // natif : pas de CORS, inutile de sous-traiter
      got = await fetchViaRss2json(f.url, f.name, kind);
    }
    acc = acc.concat(got);
    schedulePaint();
    return got;
  })));
  clearTimeout(paintT);
  elRefresh.classList.remove('spinning');
  if (current !== cat.id || currentTab !== tab) return; // l'utilisateur a changé de catégorie/onglet

  const items = prepare(acc);

  if (items.length){
    const ts = Date.now();
    localStorage.setItem(cacheKey(cat.id, tab), JSON.stringify({ts, items}));
    render(items, cat.id, ts);
  } else if (!cached){
    elStatus.textContent = isNative || Object.keys(ready).length
      ? (tab==='pods' ? 'Aucun épisode récent.' : 'Aucun article récupéré. Vérifie ta connexion.')
      : "Aucun article : les passerelles CORS ne répondent pas. Réessaie plus tard (l'APK, elle, lit les flux directement).";
  }
}

/* ---------- rendu ---------- */
function fmtDate(d){
  const t = Date.parse(d); if (!t) return '';
  const dt = new Date(t);
  const p = (n)=> String(n).padStart(2,'0');
  return `${p(dt.getDate())}/${p(dt.getMonth()+1)} ${p(dt.getHours())}:${p(dt.getMinutes())}`;
}
function esc(s){ return (s||'').replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function setStatus(n){
  if (currentTab==='pods'){ elStatus.textContent = `${n} épisode${n>1?'s':''} · ${lastUpdated}`; return; }
  elStatus.textContent = n ? `${n} articles · ${lastUpdated}` : `Tous les articles lus 🎉 · ${lastUpdated}`;
}
function renderPodcasts(items, ts){
  RENDERED = items;
  lastUpdated = ts ? `Mis à jour ${fmtDate(new Date(ts).toISOString())}` : '';
  setStatus(items.length);
  elArticles.innerHTML = items.map((it, i) => {
    const accent = PALETTE[i % PALETTE.length];
    const dateHtml = it.date ? `<span class="date">🕒 ${esc(fmtDate(it.date))}</span>` : '';
    const src = `<span class="src">${esc(it.source)}</span>`;
    const cover = it.image ? `<img class="pod-cover" src="${esc(it.image)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()">` : '';
    const head = `<div class="pod-head">${cover}<span class="ctitle"><b>${esc(it.title)}</b>${dateHtml}${src}</span></div>`;
    if (it.audio){
      return `<div class="card pod" style="--accent:${accent}">${head}
        <audio class="pod-audio" controls preload="none" src="${esc(it.audio)}"></audio></div>`;
    }
    // vidéo (YouTube) ou audio sans flux direct : vignette + ouverture externe
    return `<a class="card pod podlink" style="--accent:${accent}" href="${esc(it.link)}" target="_blank" rel="noopener">
      ${head}<span class="pod-play">▶︎ ${it.kind==='video'?'Voir la vidéo':'Écouter'}</span></a>`;
  }).join('');
  window.scrollTo(0, 0);
}
function render(items, catId, ts){
  if (currentTab==='pods'){ renderPodcasts(items, ts); return; }
  items = items.filter(it => !READ.has(it.link));
  RENDERED = items;
  lastUpdated = ts ? `Mis à jour ${fmtDate(new Date(ts).toISOString())}` : '';
  setStatus(items.length);
  const html = items.map((it, i) => {
    const accent = PALETTE[i % PALETTE.length];
    const dateHtml = it.date ? `<span class="date">🕒 ${esc(fmtDate(it.date))}</span>` : '';
    const src = `<span class="src">${esc(it.source)}</span>`;
    const excerpt = it.summary.length > 280 ? esc(it.summary.slice(0,280))+'…' : esc(it.summary);
    const thumb = it.image ? `<img class="thumb" src="${esc(it.image)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()">` : '';
    if (it.summary.length > 40){
      const img = it.image ? `<img class="lead" src="${esc(it.image)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()">` : '';
      return `<details class="card" style="--accent:${accent}">
        <summary><span class="dot"></span>${thumb}<span class="ctitle"><b>${esc(it.title)}</b>${dateHtml}${src}</span><span class="chev">▾</span></summary>
        <div class="cbody">${img}${excerpt}<br><a class="read" href="${esc(it.link)}" target="_blank" rel="noopener">Lire l'article →</a></div>
      </details>`;
    }
    return `<a class="card" style="--accent:${accent}" href="${esc(it.link)}" target="_blank" rel="noopener">
      <span class="dot"></span>${thumb}<span class="ctitle"><b>${esc(it.title)}</b>${dateHtml}${src}</span></a>`;
  }).join('');
  const mag = CAT_MAGAZINES[catId];
  const magHtml = mag
    ? `<button class="mag-launch" data-mag="${catId}">📖 <b>${esc(mag.title)}</b><span class="mag-sub">Magazine · Cafeyn</span><span class="mag-go">▸</span></button>`
    : '';
  elArticles.innerHTML = magHtml + html;
  window.scrollTo(0, 0);
}

function isFranceMatch(e){
  const h=(e.homeTeam?.name||'').toLowerCase(), a=(e.awayTeam?.name||'').toLowerCase();
  return h.includes('france')||a.includes('france');
}

async function fetchFranceSoccer(){
  if (_frSocCache && Date.now()-_frSocCacheTs<5*60*1000) return _frSocCache;
  const SOCCER_IDS=['fifa.world','uefa.nations'];
  const BASE='https://site.api.espn.com/apis/site/v2/sports/soccer';
  function isFR(comp){ const n=(comp?.team?.name||'').toLowerCase(),a=(comp?.team?.abbreviation||'').toUpperCase(); return n.includes('france')||a==='FRA'; }
  const results=await Promise.allSettled(
    SOCCER_IDS.map(id=>fetchJson(`${BASE}/${id}/scoreboard?dates=${dateRange(1)}`).then(d=>(d.events||[]).map(e=>({...e,_lid:id,_lname:d.leagues?.[0]?.name}))))
  );
  const seen=new Set();
  const raw=results.flatMap(r=>r.status==='fulfilled'?r.value:[])
    .filter(e=>(e.competitions?.[0]?.competitors||[]).some(c=>isFR(c)))
    .filter(e=>!seen.has(e.id)&&seen.add(e.id));
  const events=await Promise.all(raw.map(e=>normalizeEspnSoccerEvent(e,
    {idPrefix:'espn-soc-', defaultTournament:'Football', defaultLeagueId:SOCCER_IDS[0], extra:{sport:'football'}})));
  _frSocCache=events; _frSocCacheTs=Date.now();
  return events;
}

function renderFranceLive(rugbyLive, soccerEvents){
  const all=[
    ...rugbyLive.map(e=>({...e,sport:'rugby'})),
    ...soccerEvents.filter(e=>e.status?.type==='inprogress'||e.status?.type==='finished'),
  ];
  if(!all.length) return '';
  const allNames=all.map(e=>`${e.homeTeam?.name||''} ${e.awayTeam?.name||''}`).join(' ');
  const hasYouthA=/u\s*\d+|under|moins\s*de|junior/i.test(allNames);
  const agLabel=hasYouthA?'🇫🇷 Équipes de France':'🇫🇷 France';
  const renderCard = e => {
    const st=e.status?.type,live=st==='inprogress',fin=st==='finished';
    const hs=e.homeScore?.current??'',as_=e.awayScore?.current??'';
    const hw=fin&&parseInt(hs)>parseInt(as_),aw=fin&&parseInt(as_)>parseInt(hs);
    const badge=live?'<span class="rl-live-dot"></span>':'';
    const time=live?(e.status?.description||'⏱'):'';
    const score=(live||fin)?`<b>${esc(hs)}</b><span class="rl-vs">–</span><b>${esc(as_)}</b>${time?`<span class="rl-time"> ${esc(time)}</span>`:''}`:''
    const icon=e.sport==='football'?'⚽ ':'🏉 ';
    const hn2=e.homeTeam?.name||'?', an2=e.awayTeam?.name||'?';
    const matchCard=`<div class="rl-match"><span class="rl-tn ${hw?'rl-w':''}">${icon}${teamBadge(hn2)}${esc(hn2)}</span><span class="rl-sb">${badge}${score}</span><span class="rl-tn rl-tnr ${aw?'rl-w':''}">${teamBadge(an2)}${esc(an2)}</span></div>`;
    const gs=e.goals||[];
    const hg=gs.filter(g=>g.isHome).map(g=>`${g.nm} ${g.min}`).join(', ');
    const ag=gs.filter(g=>!g.isHome).map(g=>`${g.nm} ${g.min}`).join(', ');
    const scorerLine=(live||fin)&&gs.length?`<div class="rl-scorers"><span>${esc(hg)}</span><span>${esc(ag)}</span></div>`:'';
    const roundLbl=e.tournament?.round?` · ${esc(e.tournament.round)}`:'';
    const chans=e.sport==='football'?footChannel(e.tournament?.name):rugbyChannel(e.tournament?.name, null);
    const chaineHtml=matchChaineHtml(e, chans, `${hn2} - ${an2}`);
    const compLine=(e.tournament?.name||chaineHtml)?`<div class="rl-jlbl">${icon}${esc(e.tournament?.name||'')}${roundLbl}${chaineHtml}</div>`:'';
    return compLine+matchCard+scorerLine;
  };
  const liveAll=all.filter(e=>e.status?.type==='inprogress');
  const doneAll=all.filter(e=>e.status?.type!=='inprogress');
  let html='';
  if(liveAll.length)
    html+=`<div class="rl-section rl-live-section"><div class="rl-sh">🔴 ${agLabel} en direct<button class="rl-refresh-btn" onclick="manualRefreshLive()" title="Actualiser">⟳</button></div>${liveAll.map(renderCard).join('')}</div>`;
  if(doneAll.length)
    html+=`<details class="rl-section"><summary class="rl-sh">${agLabel} — Résultats récents</summary>${doneAll.map(renderCard).join('')}</details>`;
  return html;
}

/* ---------- Agenda ---------- */
let _agendaJson = null;
let _upcomingRugby = null, _upcomingRugbyTs = 0;
let _agendaTimer = null;

async function loadAgendaEvents(){
  if (!_agendaJson){
    // Fichier local embarqué : devrait être quasi instantané, mais un
    // timeout explicite évite qu'un souci de WebView/réseau (ex : économie
    // de batterie qui bride les requêtes) ne bloque l'agenda indéfiniment
    // sur son spinner.
    try{ _agendaJson = await (await fetchWithTimeout('data/events.json',{},8000)).json(); }
    catch(e){ _agendaJson = {events:[]}; }
  }
  const now = Date.now();
  const horizon = Date.now() + 365*86400*1000;
  return (_agendaJson.events||[])
    .filter(ev=>(ev.cats||[]).includes('rugby'))
    .filter(ev=>{
      const end = Date.parse(ev.dateEnd || ev.date);
      const start = Date.parse(ev.date);
      return end >= now && start <= horizon;
    })
    .sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
}

/* Chaînes TV des compétitions de rugby (France, droits 2025-2026) — ÉDITABLE.
   Clé = motif sur le nom de ligue ESPN. Toutes les chaînes, Canal+ compris. */
const RUGBY_TV = [
  [/top\s*14/i,                         ['Canal+']],
  [/pro\s*d2/i,                         ['Canal+']],
  [/champions cup/i,                    ['beIN Sports', 'France 2']],
  [/challenge cup/i,                    ['beIN Sports', 'France 3']],
  [/six nations|6 nations|tournoi/i,    ['France TV', 'TF1']],
  [/autumn|automne|test match|tourn[ée]e/i, ['TF1', "La Chaîne L'Équipe"]],
  [/united rugby|\burc\b/i,             ['Canal+']],
  [/premiership/i,                      ['Canal+']],
  [/rugby championship/i,               ['beIN Sports']],
  [/world cup|coupe du monde/i,         ['TF1', 'France TV', 'M6']],
];
// Renvoie la/les chaîne(s) : d'abord ESPN si renseigné, sinon la table ci-dessus.
function rugbyChannel(league, espnBroadcasts){
  if (espnBroadcasts && espnBroadcasts.length){
    const names = espnBroadcasts
      .map(b=>(b.names&&b.names.join('/'))||b.media?.shortName||b.shortName||b.name)
      .filter(Boolean);
    if (names.length) return [...new Set(names)];
  }
  for (const [re,ch] of RUGBY_TV){ if (re.test(league||'')) return ch; }
  return null;
}

/* Chaînes TV des compétitions de football suivies (France, 2025-2026) — ÉDITABLE. */
const FOOT_TV = [
  [/ligue 1/i,                              ['Ligue 1+', 'beIN Sports']],
  [/ligue 2/i,                              ['beIN Sports']],
  [/champions league|ligue des champions/i, ['Canal+', 'beIN Sports']],
  [/europa league|ligue europa/i,           ['Canal+']],
  [/conference league/i,                    ['Canal+']],
  [/coupe de france/i,                       ['beIN Sports', 'France TV']],
  [/nations league|ligue des nations/i,      ['TF1', 'M6']],
  [/world cup|coupe du monde/i,              ['TF1', 'France TV', 'M6']],
  [/euro|championnat d.europe/i,             ['TF1', 'M6']],
  [/friendly|amical|france/i,                ['TF1', 'M6']],
];
function footChannel(comp){
  for (const [re,ch] of FOOT_TV){ if (re.test(comp||'')) return ch; }
  return null;
}

/* Lecteur IPTV : modèle d'URL ouvert au clic sur une chaîne (aucun flux
   embarqué). Variables {chaine} et {q}. Par défaut, l'appli « Lecteur IPTV »
   reçoit le NOM de la chaîne et la retrouve elle-même dans la playlist
   active (lecteuriptv://chaine, voir lecteur-iptv www/catalogue.js
   trouverChaine). Un modèle personnel le remplace ; « aucun » = pas de lien. */
const IPTV_KEY = 'iptvTemplate';
const IPTV_DEFAULT = 'lecteuriptv://chaine?nom={chaine}&id={id}&q={q}';
function getIptvSaisi(){ try{ return localStorage.getItem(IPTV_KEY) || ''; }catch(e){ return ''; } }
function getIptv(){
  const v = getIptvSaisi().trim();
  if (/^(aucun|non|off|-)$/i.test(v)) return '';
  return v || IPTV_DEFAULT;
}
function setIptv(v){ try{ v ? localStorage.setItem(IPTV_KEY, v) : localStorage.removeItem(IPTV_KEY); }catch(e){} }
// {id} : identifiant(s) EPG de la chaîne (« beIN.SPORTS.3.fr »), séparés par
// des virgules — les mêmes que le tvg-id des playlists, ce qui permet au
// lecteur d'ouvrir directement la bonne chaîne sans deviner d'après le nom.
function iptvUrl(tpl, chaine, title, ids){
  return tpl.replace(/\{chaine\}/g, encodeURIComponent(chaine))
            .replace(/\{id\}/g, encodeURIComponent((ids||[]).join(',')))
            .replace(/\{q\}/g, encodeURIComponent(title || ''));
}
function tvgIds(tvg, ch){ const v=tvg&&tvg[ch]; return Array.isArray(v)?v:(v?[v]:[]); }

/* Chaîne RÉELLE d'un match rugby d'après la grille EPG (rugby_tv.json :
   « Béziers / Dax » sur Canal+ Sport, avec son identifiant EPG), plutôt que
   la chaîne supposée pour toute la compétition (RUGBY_TV). Les deux équipes
   doivent se retrouver dans le titre, à moins de 3 h du coup d'envoi. */
function _motsEquipe(s){
  return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9]+/g,' ').split(' ')
    .filter(w=>w.length>=3 && !/^(stade|club|rugby|racing|union|sporting|olympique|athletic|xv|rc|us|ca|as|fc|aviron|section|des|les)$/.test(w));
}
function _memeEquipe(a, b){
  const A=_motsEquipe(a), B=_motsEquipe(b);
  return A.some(x=>B.some(y=>x===y || (x.length>=5 && y.length>=5 && (x.startsWith(y)||y.startsWith(x)))));
}
// Date/heure de la grille (heure de Paris) en horodatage absolu, quel que
// soit le fuseau de l'appareil — comparable à startTimestamp (ESPN).
function parisTs(date, time){
  const [y,mo,d]=date.split('-').map(Number), [h,mi]=time.split(':').map(Number);
  const guess=Date.UTC(y,mo-1,d,h,mi);
  const f=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Paris',hourCycle:'h23',
    year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})
    .formatToParts(new Date(guess)).map(x=>[x.type,x.value]));
  const vu=Date.UTC(+f.year,+f.month-1,+f.day,+f.hour,+f.minute);
  return (guess-(vu-guess))/1000;
}
function epgChaineMatch(home, away, startTs){
  let liste=null;
  try{ liste=_epgRugby; }catch(e){ return null; } // script pas encore entièrement évalué
  if (!liste){ loadRugbyEpg().catch(()=>{}); return null; } // prêt au prochain affichage
  if (!startTs) return null;
  for (const p of liste){
    if (!p.time || !p.chaine || !p.chaine.length) continue;
    const parts=String(p.title||'').split(/\s+\/\s+|\s+-\s+/);
    if (parts.length!==2) continue;
    const ok=(_memeEquipe(parts[0],home)&&_memeEquipe(parts[1],away)) || (_memeEquipe(parts[0],away)&&_memeEquipe(parts[1],home));
    if (!ok) continue;
    const ts=parisTs(p.date, p.time);
    if (Math.abs(ts-startTs) > 3*3600) continue;
    return {chaine:p.chaine, tvg:p.tvg||null};
  }
  return null;
}
// Badges d'un match : chaîne réelle (EPG) si trouvée, sinon celle de la compétition.
function matchChaineHtml(e, fallback, title){
  const m = e.sport==='football' ? null : epgChaineMatch(e.homeTeam?.name, e.awayTeam?.name, e.startTimestamp);
  return m ? chaineLinksHtml(m.chaine, title, m.tvg) : chaineLinksHtml(fallback, title);
}
// Petit(s) badge(s) chaîne, cliquables vers le lecteur IPTV si un modèle
// d'URL est configuré (sinon simple indication de la chaîne) — utilisé par
// les vues "direct" rugby et football, en plus de l'agenda.
function chaineLinksHtml(chaines, queryTitle, tvg){
  if (!chaines || !chaines.length) return '';
  const iptv = getIptv();
  return chaines.map(ch=>{
    if (iptv){
      const url = iptvUrl(iptv, ch, queryTitle, tvgIds(tvg, ch));
      return `<a class="rl-chaine" href="${esc(url)}" target="_blank" rel="noopener" title="Voir en direct (IPTV)">📺 ${esc(ch)} ▶</a>`;
    }
    return `<span class="rl-chaine">📺 ${esc(ch)}</span>`;
  }).join('');
}

/* Émissions TV récurrentes consacrées au rugby (France) — ÉDITABLE.
   day : 0=dimanche … 6=samedi. Générées seulement pendant la saison. */
const RUGBY_SHOWS = [
  // Canal+ (diffuseur du Top 14 / Pro D2)
  {title:'Canal Rugby Club',        chaine:'Canal+',            day:0, time:'21:00', desc:'Le magazine du Top 14'},
  {title:'Late Rugby Club',         chaine:'Canal+',            day:0, time:'22:45', desc:'Débrief en plateau de la journée'},
  {title:'Jour de Rugby',           chaine:'Canal+ Sport',      day:6, time:'23:00', desc:'Résumés et temps forts du multiplex'},
  // France Télévisions
  {title:'Stade 2',                 chaine:'France 3',          day:0, time:'18:05', desc:'Magazine multisport, forte place au rugby'},
  {title:'Rugby Magazine Occitanie',chaine:'France 3 Occitanie',day:1, time:'',      desc:'Magazine régional consacré au rugby'},
];
const RUGBY_SHOW_SEASON = [9,10,11,12,1,2,3,4,5,6]; // sept → juin
// Date locale "YYYY-MM-DD" SANS passer par UTC (toISOString décalerait d'un
// jour dans les fuseaux à offset positif comme Europe/Paris).
function localISO(d){
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function upcomingRugbyShows(weeks){
  const out=[], today=new Date(); today.setHours(0,0,0,0);
  for (const s of RUGBY_SHOWS){
    for (let i=0;i<weeks;i++){
      const d=new Date(today);
      d.setDate(d.getDate()+(((s.day - today.getDay())+7)%7)+i*7);
      if (!RUGBY_SHOW_SEASON.includes(d.getMonth()+1)) continue;
      const iso=localISO(d);
      out.push({
        id:`show-${s.title}-${iso}`.replace(/\s+/g,'-'),
        title:s.title, desc:s.desc, date:iso,
        time:s.time, cats:['rugby'], chaine:s.chaine, approx:true,
      });
    }
  }
  return out;
}

async function fetchUpcomingMatches(){
  if (_upcomingRugby && Date.now()-_upcomingRugbyTs < 5*60*1000) return _upcomingRugby;
  const ESPN_IDS = ['270559','180659','271937','289688','17567'];
  const CLUB_IDS_UP = new Set(['270559','271937']);
  const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports/rugby';
  const results = await Promise.allSettled(
    ESPN_IDS.map(id=>fetchJson(`${ESPN_BASE}/${id}/scoreboard`).then(d=>(d.events||[]).map(e=>({...e,_lid:id}))))
  );
  const seen = new Set();
  const matches = results.flatMap(r=>r.status==='fulfilled'?r.value:[])
    .filter(e=>{ const st=e.competitions?.[0]?.status?.type?.state||''; return st==='pre'; })
    .filter(e=>!seen.has(e.id)&&seen.add(e.id))
    .filter(e=>{
      if (CLUB_IDS_UP.has(e._lid)) return true;
      const comps=e.competitions?.[0]?.competitors||[];
      return comps.some(c=>/france/i.test(c.team?.displayName||c.team?.name||''));
    })
    .map(e=>{
      const comp=e.competitions?.[0]||{};
      const comps=comp.competitors||[];
      const home=comps.find(c=>c.homeAway==='home'), away=comps.find(c=>c.homeAway==='away');
      const d=new Date(e.date||0);
      const timeStr=d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
      return {
        id:'espn-'+e.id,
        title:`${home?.team?.displayName||home?.team?.name||'?'} — ${away?.team?.displayName||away?.team?.name||'?'}`,
        desc:(e.league?.name||'Rugby')+(comp.venue?.fullName?` · ${comp.venue.fullName}`:''),
        date:localISO(d),
        time:timeStr,
        cats:['rugby'],
        chaine:rugbyChannel(e.league?.name, comp.broadcasts||comp.geoBroadcasts),
        approx:false,
      };
    });
  _upcomingRugby = matches;
  _upcomingRugbyTs = Date.now();
  return matches;
}

function fmtEventDate(date, dateEnd){
  const d=new Date(Date.parse(date));
  const d1=d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  if (!dateEnd||dateEnd===date) return d1;
  const d2=new Date(Date.parse(dateEnd));
  if (d.getMonth()===d2.getMonth()&&d.getFullYear()===d2.getFullYear())
    return `${d.getDate()}–${d2.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}`;
  return `${d1} – ${d2.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}`;
}

// Horodatage de tri = jour + heure (sinon deux événements du même jour
// s'affichent dans l'ordre d'insertion, pas chronologique).
function eventTs(ev){
  let t=Date.parse(ev.date)||0;
  if (ev.time && /^\d{1,2}:\d{2}$/.test(ev.time)){
    const [h,m]=ev.time.split(':').map(Number);
    t+=(h*60+m)*60000;
  }
  return t;
}
function renderAgendaCard(ev){
  const cats=ev.cats||[];
  const color=(CAT_COLORS[cats[0]]||['#6366F1'])[0];
  const dateLabel=fmtEventDate(ev.date,ev.dateEnd);
  const timeHtml=ev.time?`<span class="ag-time"> ${esc(ev.time)}</span>`:'';
  const approxHtml=ev.approx?'<span class="ag-approx">~approx.</span>':'';
  const locHtml=ev.loc?`<div class="ag-loc">📍 ${esc(ev.loc)}</div>`:'';
  const badges=cats.map(cid=>{
    const lbl=CAT_LABELS[cid]||cid;
    const c=(CAT_COLORS[cid]||['#6366F1'])[0];
    return `<span class="ag-badge" style="background:${c}22;color:${c}">${esc(lbl)}</span>`;
  }).join('');
  const regionBadge=ev.region?`<span class="ag-badge ag-badge-local">📍 Local</span>`:'';
  const chaines=ev.chaine?(Array.isArray(ev.chaine)?ev.chaine:[ev.chaine]):[];
  const iptv=getIptv();
  // Lien direct seulement si modèle IPTV renseigné ET carte non déjà cliquable
  // (évite une balise <a> imbriquée dans le <a> de la carte).
  const canLink=iptv && !ev.url;
  const tvStyle='background:#11182788;color:#fff;border:1px solid #ffffff2e';
  const tvHtml=chaines.map(ch=>{
    if (canLink){
      const url=iptvUrl(iptv, ch, ev.title, tvgIds(ev.tvg, ch));
      return `<a class="ag-badge ag-tv" href="${esc(url)}" target="_blank" rel="noopener" title="Voir en direct (IPTV)" style="${tvStyle}">📺 ${esc(ch)} ▶</a>`;
    }
    return `<span class="ag-badge ag-tv" style="${tvStyle}">📺 ${esc(ch)}</span>`;
  }).join('');
  const Tag=ev.url?'a':'div';
  const linkAttr=ev.url?` href="${esc(ev.url)}" target="_blank" rel="noopener"`:' ';
  const compLine=ev.competition?`<div class="ag-comp">🏉 ${esc(ev.competition)}</div>`:'';
  return `<${Tag} class="ag-card"${linkAttr}style="--accent:${color}">
    <div class="ag-date">${esc(dateLabel)}${timeHtml}${approxHtml}</div>
    <div class="ag-body">
      ${compLine}<b>${esc(ev.title)}</b>
      ${ev.desc?`<div class="ag-desc">${esc(ev.desc)}</div>`:''}
      ${locHtml}
      <div class="ag-badges">${badges}${regionBadge}${tvHtml}</div>
    </div>
  </${Tag}>`;
}

// HTML des événements au-delà de la semaine affichée par défaut (voir
// renderAgenda) : calculé une fois, injecté seulement au clic sur le bouton
// "+N événements" pour ne pas alourdir le rendu initial de l'agenda.
let _agendaLaterHtml = '';

function renderAgenda(staticEvents, matchEvents){
  const _now=Date.now();
  const _today=new Date(); _today.setHours(0,0,0,0);
  const all=[...staticEvents,...matchEvents]
    // Use end-of-day (T23:59:59 = local time) to avoid midnight-UTC vs local-time confusion
    .filter(ev=>{ const end=new Date(`${ev.dateEnd||ev.date}T23:59:59`).getTime(); return end>=_now; })
    .sort((a,b)=>eventTs(a)-eventTs(b));
  if (!all.length) return '<div class="rl-loading">Aucun événement à venir.</div>';

  // Semaine en cours affichée directement, regroupée jour par jour ; le
  // reste (souvent plusieurs mois, EPG rugby compris) est calculé mais
  // seulement inséré dans le DOM à la demande — la majorité du volume
  // n'est jamais rendue tant que l'utilisateur ne clique pas "+ voir plus".
  const weekEnd = _today.getTime() + 7*86400000;
  const weekEvents = all.filter(ev=>Date.parse(ev.date) < weekEnd);
  const laterEvents = all.filter(ev=>Date.parse(ev.date) >= weekEnd);

  const byDay={};
  weekEvents.forEach(ev=>{
    const startD=new Date(Date.parse(ev.date));
    const d=startD<_today ? _today : startD;
    const key=localISO(d);
    if (!byDay[key]) byDay[key]={
      label:d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),
      events:[]
    };
    byDay[key].events.push(ev);
  });
  const weekHtml = Object.values(byDay).map(day=>
    `<div class="ag-day"><div class="ag-day-lbl">${esc(day.label)}</div>${day.events.map(renderAgendaCard).join('')}</div>`
  ).join('');

  const byMonth={};
  laterEvents.forEach(ev=>{
    const d=new Date(Date.parse(ev.date));
    const key=`${d.getFullYear()}-${d.getMonth()}`;
    if (!byMonth[key]) byMonth[key]={
      label:d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}),
      events:[]
    };
    byMonth[key].events.push(ev);
  });
  _agendaLaterHtml = Object.values(byMonth).map((month,idx)=>
    `<details class="ag-month"${idx===0?' open':''}><summary class="ag-month-lbl">${esc(month.label)} <span class="ag-chev">▾</span></summary><div class="ag-month-body">${month.events.map(renderAgendaCard).join('')}</div></details>`
  ).join('');

  const moreBtn = laterEvents.length
    ? `<button id="ag-more-btn" class="rl-more-btn">📋 +${laterEvents.length} événement${laterEvents.length>1?'s':''} à venir</button>`
    : '';
  return weekHtml + moreBtn;
}

/* Grille TV rugby = fichier généré par l'EPG (tools/rugby_epg.py, mis à jour
   par cron). Récupéré au runtime depuis GitHub raw (toujours frais, sans
   reconstruire l'APK), avec repli sur la copie embarquée puis sur rien. */
const RUGBY_EPG_URL='https://raw.githubusercontent.com/laurentsar/flux-rss/master/www/data/rugby_tv.json';
let _epgRugby=null, _epgRugbyTs=0;
// Filtre les programmes passés et associe chaque match à sa compétition
// (ex : "Rugby : Top 14" générique + titre de match au même horaire).
function processEpgData(data){
  const list=(data&&data.programmes)||[];
  const floor=Date.now()-3600000;
  const filtered=list.filter(p=>{
    // Combine date+time so "2026-07-08T08:00:00" is parsed as LOCAL time (no timezone = local per spec)
    const ts=p.time ? new Date(`${p.date}T${p.time}:00`).getTime() : new Date(`${p.date}T23:59:59`).getTime();
    return !isNaN(ts) && ts>=floor;
  });
  // Group by date+time+channel: pair generic "Rugby : Competition" with specific match titles
  const groups={};
  filtered.forEach(p=>{
    const key=`${p.date}|${p.time}|${(p.chaine||[]).join(',')}`;
    if (!groups[key]) groups[key]=[];
    groups[key].push(p);
  });
  const exclude=new Set();
  filtered.forEach(p=>{
    const key=`${p.date}|${p.time}|${(p.chaine||[]).join(',')}`;
    const grp=groups[key];
    if (grp.length>=2){
      const compEntry=grp.find(q=>q.title.includes(' : '));
      const matchEntry=grp.find(q=>!q.title.includes(' : '));
      if (compEntry && matchEntry){
        matchEntry.competition=compEntry.title.split(' : ').slice(1).join(' : ');
        exclude.add(compEntry);
      }
    } else if (p.title.includes(' : ')){
      p.competition=p.title.split(' : ').slice(1).join(' : ');
    }
  });
  return filtered.filter(p=>!exclude.has(p));
}

// Copie locale (embarquée dans l'APK, même origine) d'abord — quasi
// instantanée — sans attendre le fichier distant (mis à jour par cron,
// plus frais, mais sur un autre domaine donc parfois lent sur mobile).
// Ce dernier n'est tenté qu'en arrière-plan et ne fait que rafraîchir
// l'agenda déjà affiché s'il apporte du nouveau.
async function loadRugbyEpg(){
  if (_epgRugby && Date.now()-_epgRugbyTs < 30*60*1000) return _epgRugby;
  let data=null;
  try{ data=await (await fetchWithTimeout('data/rugby_tv.json',{},8000)).json(); }catch(e){}
  const out=processEpgData(data);
  _epgRugby=out; _epgRugbyTs=Date.now();
  fetchWithTimeout(RUGBY_EPG_URL+'?_='+Date.now(),{cache:'no-store'},5000)
    .then(r=>r.json())
    .then(fresh=>{
      // Met juste le cache à jour : un rechargement complet de l'agenda ici
      // ferait clignoter la liste déjà affichée pour un gain minime ; la
      // prochaine ouverture de l'onglet (ou le rafraîchissement horaire
      // existant) profitera de cette version plus fraîche.
      _epgRugby=processEpgData(fresh);
      _epgRugbyTs=Date.now();
    })
    .catch(()=>{}); // repli silencieux sur la copie locale déjà affichée
  return out;
}

async function reloadAgendaLive(){
  const agLiveEl = document.getElementById('ag-live');
  if (!agLiveEl) return;
  const slow = slowConnection();
  const espnRugby = slow ? {events:[]} : await withDeadline(fetchSportsEvents().catch(()=>({events:[]})), 25000, {events:[]});
  const frRugbyLive=(espnRugby.events||[]).filter(e=>isFranceMatch(e)&&(e.status?.type==='inprogress'||e.status?.type==='finished'));
  agLiveEl.innerHTML=renderFranceLive(frRugbyLive,[]);
  const hasLive=(espnRugby.events||[]).some(e=>e.status?.type==='inprogress');
  if (hasLive) scheduleLiveRefresh(()=>reloadAgendaLive());
}

async function loadAgenda(){
  hideChangelogLive();
  hideRugbyLive();
  elSubtabs.hidden=true; elSubtabs.innerHTML='';
  elArticles.innerHTML='<div class="rl-loading"><span class="spinner"></span>Chargement de l\'agenda…</div>';
  elStatus.textContent='';
  const slow = slowConnection();
  const [staticEvents, epgRugby, espnRugby] = await Promise.all([
    withDeadline(loadAgendaEvents(), 10000, []),
    slow ? Promise.resolve([]) : withDeadline(loadRugbyEpg().catch(()=>[]), 10000, []),
    slow ? Promise.resolve({events:[]}) : withDeadline(fetchSportsEvents().catch(()=>({events:[]})), 25000, {events:[]}),
  ]);
  // France rugby national live/terminé (inchangé)
  const frRugbyLive=(espnRugby.events||[]).filter(e=>isFranceMatch(e)&&(e.status?.type==='inprogress'||e.status?.type==='finished'));
  const liveHtml=renderFranceLive(frRugbyLive,[]);
  // Rugby = grille TV réelle (EPG, toutes chaînes) ; repli sur la liste figée.
  const rugbyAgenda = epgRugby.length ? epgRugby : upcomingRugbyShows(4);
  const total=staticEvents.length+rugbyAgenda.length;
  elArticles.innerHTML=(liveHtml?`<div id="ag-live">${liveHtml}</div>`:'')+renderAgenda(staticEvents,rugbyAgenda);
  elStatus.textContent=`${total} événement${total>1?'s':''} à venir`;
  const hasAgendaLive=(espnRugby.events||[]).some(e=>e.status?.type==='inprogress');
  if (hasAgendaLive) scheduleLiveRefresh(()=>reloadAgendaLive());
  if (_agendaTimer) clearTimeout(_agendaTimer);
  _agendaTimer = setTimeout(()=>{ if(current==='agenda'){ loadAgenda(); } }, 3600000);
}

/* ---------- Tendances Google (actives, France) ---------- */
// Flux officiel Google Trends « Tendances actuelles » : terme + trafic approximatif + heure.
// Il ne contient plus d'articles -> au tap, 3 titres Google News sur le terme (chargés à la demande).
const TRENDS_URL = 'https://trends.google.com/trending/rss?geo=FR';
const TRENDS_NS  = 'https://trends.google.com/trending/rss';
let _trendsTimer = null;

function trendsNews(term){
  return 'https://news.google.com/rss/search?q=' + encodeURIComponent(term) + '&hl=fr&gl=FR&ceid=FR:fr';
}
function agoFr(d){
  const t = Date.parse(d); if (!t) return '';
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 60) return `il y a ${m} min`;
  const h = Math.round(m / 60);
  return h < 24 ? `il y a ${h} h` : fmtDate(d);
}
function trafficNum(s){
  const m = String(s||'').replace(/[\s ]/g,'').match(/^([\d.,]+)\s*([KkMm])?/);
  if (!m) return 0;
  return parseFloat(m[1].replace(',', '.')) * (/k/i.test(m[2]||'') ? 1e3 : /m/i.test(m[2]||'') ? 1e6 : 1);
}
function parseTrends(xml){
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  if (doc.querySelector('parsererror')) return [];
  const ht = (it, tag) => {
    const n = it.getElementsByTagNameNS(TRENDS_NS, tag)[0] || it.getElementsByTagName('ht:'+tag)[0];
    return n ? (n.textContent||'').trim() : '';
  };
  return [...doc.getElementsByTagName('item')].map(it => {
    const news = [...(it.getElementsByTagNameNS(TRENDS_NS,'news_item').length
      ? it.getElementsByTagNameNS(TRENDS_NS,'news_item') : it.getElementsByTagName('ht:news_item'))]
      .map(n => ({title: ht(n,'news_item_title'), link: ht(n,'news_item_url'), source: ht(n,'news_item_source'),
                   picture: ht(n,'news_item_picture')}))
      .filter(n => n.title && n.link);
    return {term: txt(it,'title'), traffic: ht(it,'approx_traffic'), date: txt(it,'pubDate'),
            picture: ht(it,'picture'), news};
  }).filter(t => t.term);
}
function renderTrendNews(list){
  if (!list.length) return '<div class="tr-empty">Aucun article trouvé.</div>';
  return list.slice(0, 3).map(n =>
    `<a class="tr-news" href="${esc(n.link)}" target="_blank" rel="noopener">`+
      `<span class="tr-news-t">${esc(n.title)}</span>`+
      (n.source ? `<span class="tr-news-s">${esc(n.source)}${n.date ? ' · '+esc(agoFr(n.date)) : ''}</span>` : '')+
    `</a>`).join('');
}
async function toggleTrend(el){
  const box = el.querySelector('.tr-body');
  if (!box) return;
  if (!box.hidden){ box.hidden = true; el.classList.remove('open'); return; }
  box.hidden = false; el.classList.add('open');
  if (box.dataset.loaded) return;
  box.innerHTML = '<div class="rl-loading"><span class="spinner"></span>Articles…</div>';
  try{
    let items;
    try{ items = parseFeed(await httpGet(trendsNews(el.dataset.term)), 'Google News'); }
    catch(e){ if (isNative) throw e; items = await fetchViaRss2json(trendsNews(el.dataset.term), 'Google News'); }
    items = items
      .map(it => {
        // Google News : « Titre - Source » dans le titre
        const m = (it.title||'').match(/^(.*) - ([^-]+)$/);
        return {title: m ? m[1] : it.title, source: m ? m[2] : (it.source||''), link: it.link, date: it.date};
      });
    box.innerHTML = renderTrendNews(items);
    box.dataset.loaded = '1';
  }catch(e){
    box.innerHTML = '<div class="tr-empty">Articles indisponibles (réseau).</div>';
  }
  box.insertAdjacentHTML('beforeend', trendLinks(el.dataset.term));
}
function trendLinks(term){
  const q = encodeURIComponent(term);
  return `<div class="tr-links"><a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">🔍 Google</a>`+
         `<a href="https://news.google.com/search?q=${q}&hl=fr&gl=FR&ceid=FR:fr" target="_blank" rel="noopener">📰 Google News</a></div>`;
}
// Image d'une tendance : ht:picture de Google si fourni, sinon vignette Wikipédia FR de la page
// EXACTE du terme (redirections OK, homonymies exclues) — pas de recherche floue, qui donnait des
// images hors-sujet sur les mots génériques. Mémorisé localement (terme -> url ou '').
const WIKI_IMG = 'https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages|pageprops'+
                 '&ppprop=disambiguation&piprop=thumbnail&pithumbsize=200&';
const _wikiPool = makePool(3);
let _trendImgCache = null;
function trendImgCache(){
  if (!_trendImgCache){ try{ _trendImgCache = JSON.parse(localStorage.getItem('trendImg')||'{}'); }catch(e){ _trendImgCache = {}; } }
  return _trendImgCache;
}
function normTerm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim(); }
async function trendImage(term){
  const cache = trendImgCache(), k = normTerm(term);
  if (k in cache) return cache[k];
  const ok = p => p && !('missing' in p) && !(p.pageprops && 'disambiguation' in p.pageprops) && p.thumbnail && p.thumbnail.source;
  let url = '';
  try{
    const variants = [term, term.replace(/(^|[\s-])(\p{L})/gu, (m,a,b)=>a+b.toUpperCase())];
    if (term.length <= 6) variants.push(term.toUpperCase());          // sigles : uefa -> UEFA
    const titles = [...new Set(variants)].join('|');
    const d = await fetchJson(WIKI_IMG + 'redirects=1&titles=' + encodeURIComponent(titles));
    const hit = Object.values((d.query||{}).pages||{}).find(ok);
    if (hit) url = hit.thumbnail.source;
    else {
      const r = await fetchJson(WIKI_IMG + 'generator=search&gsrlimit=5&gsrsearch=' + encodeURIComponent(term));
      const m = Object.values((r.query||{}).pages||{})
        .find(p => ok(p) && normTerm(p.title.replace(/\s*\(.*\)$/,'')) === k);
      if (m) url = m.thumbnail.source;
    }
  }catch(e){ return ''; }            // réseau : on réessaiera au prochain chargement
  cache[k] = url;
  const keys = Object.keys(cache);
  if (keys.length > 300) keys.slice(0, keys.length - 300).forEach(x => delete cache[x]);
  try{ localStorage.setItem('trendImg', JSON.stringify(cache)); }catch(e){}
  return url;
}
function fillTrendImages(list){
  elArticles.querySelectorAll('.tr-item').forEach((el, i) => {
    const t = list[i]; if (!t) return;
    const put = url => {
      if (!url || current !== 'trends') return;
      const box = el.querySelector('.tr-img');
      const img = new Image();
      img.alt = ''; img.referrerPolicy = 'no-referrer';
      img.onload = () => { box.replaceChildren(img, ...box.querySelectorAll('b')); box.classList.add('has-img'); };
      img.src = url;
    };
    // Wikipédia d'abord (photo du sujet), sinon image fournie par Google (tendance ou 1er article)
    const google = t.picture || (t.news.find(n => n.picture) || {}).picture || '';
    _wikiPool(() => trendImage(t.term)).then(url => put(url || google));
  });
}
async function loadTrends(){
  hideChangelogLive(); hideRugbyLive(); hideFootballLive(); hidePlacementLive();
  elSubtabs.hidden = true; elSubtabs.innerHTML = '';
  elArticles.innerHTML = '<div class="rl-loading"><span class="spinner"></span>Chargement des tendances…</div>';
  elStatus.textContent = '';
  let list = [];
  try{ list = parseTrends(await httpGet(TRENDS_URL)); }catch(e){}
  // Web : passerelles CORS HS -> rss2json (sans le trafic, propre à Google)
  if (!list.length && !isNative){
    try{ list = (await fetchViaRss2json(TRENDS_URL, 'Google Trends'))
      .map(it => ({term: it.title, traffic: '', date: it.date, news: []})).filter(t => t.term); }catch(e){}
  }
  if (current !== 'trends') return;
  if (!list.length){
    elArticles.innerHTML = '<div class="rl-loading">Tendances indisponibles. Réessaie plus tard.</div>';
    return;
  }
  const max = Math.max(...list.map(t => trafficNum(t.traffic)), 1);
  elArticles.innerHTML = '<div class="tr-head">🔥 Recherches en forte hausse en France — touche une tendance pour voir l\'actu</div>' +
    list.map((t, i) => {
      const w = Math.max(6, Math.round(100 * Math.log10(1 + trafficNum(t.traffic)) / Math.log10(1 + max)));
      return `<div class="tr-item" data-term="${esc(t.term)}">`+
        `<div class="tr-row"><span class="tr-img">${esc((t.term[0]||'?').toUpperCase())}<b>${i+1}</b></span>`+
          `<span class="tr-main"><span class="tr-term">${esc(t.term)}</span>`+
          `<span class="tr-meta">${t.traffic ? esc(t.traffic)+' recherches · ' : ''}${esc(agoFr(t.date))}</span>`+
          (t.traffic ? `<span class="tr-bar"><i style="width:${w}%"></i></span>` : '')+`</span>`+
          `<span class="tr-chev">›</span></div>`+
        `<div class="tr-body" hidden>${t.news.length ? renderTrendNews(t.news) + trendLinks(t.term) : ''}</div>`+
      `</div>`;
    }).join('');
  elArticles.querySelectorAll('.tr-body').forEach(b => { if (b.innerHTML) b.dataset.loaded = '1'; });
  fillTrendImages(list);
  elStatus.textContent = `${list.length} tendance${list.length>1?'s':''} · MAJ ${fmtDate(new Date().toString()).slice(6)}`;
  if (_trendsTimer) clearTimeout(_trendsTimer);
  _trendsTimer = setTimeout(()=>{ if (current==='trends') loadTrends(); }, 15*60000);
}

/* ---------- Magazines / Cafeyn ---------- */
// Un magazine Cafeyn par catégorie (lanceur affiché en tête de l'onglet)
const CAT_MAGAZINES = {
  cyber:     { id:'informaticien', title:"L'Informaticien", url:'https://www.cafeyn.co/fr/magazines/linformaticien' },
  placement: { id:'revenu',        title:'Le Revenu',       url:'https://www.cafeyn.co/fr/magazines/le-revenu-2' },
  bricolage: { id:'systemed',      title:'Système D',       url:'https://www.cafeyn.co/fr/magazines/systeme-d' },
  jeux:      { id:'jeuxvideo',     title:'Jeux Vidéo Magazine', url:'https://www.cafeyn.co/fr/magazines/jeux-video-magazine' },
  rugby:     { id:'rugby',         title:'Rugby Magazine',  url:'https://www.cafeyn.co/fr/magazines/rugby-magazine' },
};

// URL de lecture exploitable pour « reprendre » (pas l'accueil / la home)
function isResumableCafeyn(u){
  if (!u || u.indexOf('cafeyn.co') < 0) return false;
  if (/\/(home|accueil)/.test(u)) return false;
  if (/cafeyn\.co\/fr\/?(\?|#|$)/.test(u)) return false;
  return true;
}

// Mini-menu Reprendre / Dernier numéro (résout 'resume' | 'latest' | null)
function magazineChoice(title){
  return new Promise(resolve => {
    const ov = document.createElement('div');
    ov.className = 'modal';
    ov.innerHTML =
      `<div class="modal-card" style="max-width:480px">`+
        `<div class="modal-head" style="background:linear-gradient(180deg,#7B3F00,#3D1F00)">`+
          `<h2>📖 ${esc(title)}</h2><button data-act="cancel" aria-label="Fermer">✕</button></div>`+
        `<div class="modal-body" style="display:flex;flex-direction:column;gap:10px">`+
          `<button data-act="resume" style="padding:14px;border-radius:12px;border:1px solid var(--line);background:#1e293b;color:var(--text);font-size:1em;text-align:left;cursor:pointer">▶ Reprendre la lecture</button>`+
          `<button data-act="latest" style="padding:14px;border-radius:12px;border:1px solid var(--line);background:#1e293b;color:var(--text);font-size:1em;text-align:left;cursor:pointer">🗞 Dernier numéro</button>`+
        `</div>`+
      `</div>`;
    const done = v => { ov.remove(); resolve(v); };
    ov.addEventListener('click', e => {
      if (e.target === ov) return done(null);
      const b = e.target.closest('[data-act]');
      if (!b) return;
      done(b.dataset.act === 'cancel' ? null : b.dataset.act);
    });
    document.body.appendChild(ov);
  });
}

async function openMagazine(mag){
  if (!mag) return;
  const UP = window.Capacitor?.Plugins?.UpdatePlugin;
  const lastKey = 'cafeynLast_' + mag.id;
  const resume = localStorage.getItem(lastKey);
  let target = mag.url;
  if (resume){
    const choice = await magazineChoice(mag.title);   // menu seulement si une lecture en cours existe
    if (choice === null) return;
    target = choice === 'resume' ? resume : mag.url;
  }
  if (isNative && UP){
    try {
      await UP.authenticate({reason: `Accès à ${mag.title}`});
    } catch(e){
      return;
    }
    try {
      const res = await UP.openInAppWebView({url: target, title: `📖 ${mag.title}`, barColor: '#7B3F00'});
      if (res && isResumableCafeyn(res.lastUrl)) localStorage.setItem(lastKey, res.lastUrl);
    } catch(e){}
  } else {
    window.open(target, '_blank', 'noopener');
  }
}

/* ---------- catégories ---------- */
function renderChips(){
  const [agA,agB]=CAT_COLORS.agenda;
  const agOn=current==='agenda';
  const agStyle=agOn?`style="--a:${agA};--b:${agB}"`:'';
  elCats.innerHTML=
    `<button class="chip${agOn?' active':''}" data-id="agenda" ${agStyle}>📅 Agenda</button>`+
    `<button class="chip${current==='trends'?' active':''}" data-id="trends">🔥 Tendances</button>`+
    DATA.categories.filter(c=>!c.off).map(c=>
      `<button class="chip" data-id="${c.id}">${esc(c.label)}</button>`).join('');
  elCats.querySelectorAll('.chip').forEach(btn=>{
    btn.addEventListener('click', ()=>selectCat(btn.dataset.id));
  });
  updateLiveBadge();
}
function selectCat(id){
  stopLiveRefresh();
  if (_agendaTimer) { clearTimeout(_agendaTimer); _agendaTimer = null; }
  if (_trendsTimer) { clearTimeout(_trendsTimer); _trendsTimer = null; }
  localStorage.setItem('lastCat', id);
  elCats.querySelectorAll('.chip').forEach(b=>{
    const on=b.dataset.id===id;
    b.classList.toggle('active', on);
    if (on){
      const [a,b2]=CAT_COLORS[id]||['#F26522','#A8400F'];
      b.style.setProperty('--a',a); b.style.setProperty('--b',b2);
      b.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    }
  });
  if (id==='agenda'){
    current='agenda'; currentTab='news';
    const [a,b]=CAT_COLORS.agenda;
    document.documentElement.style.setProperty('--a',a);
    document.documentElement.style.setProperty('--b',b);
    $('#hero-sub').textContent='📅 Agenda';
    loadAgenda();
    return;
  }
  if (id==='trends'){
    current='trends'; currentTab='news';
    const [a,b]=CAT_COLORS.trends;
    document.documentElement.style.setProperty('--a',a);
    document.documentElement.style.setProperty('--b',b);
    $('#hero-sub').textContent='🔥 Tendances Google';
    loadTrends();
    return;
  }
  const cat = DATA.categories.find(c => c.id === id);
  if (!cat) return;
  currentTab = 'news';
  loadCategory(cat);
}

/* ---------- configuration personnalisable ---------- */
let DEFAULTS = null;
const clone = (o) => JSON.parse(JSON.stringify(o));
const slug = (s, fallback='cat') => (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
  .replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'') || fallback;
let _savePrefTimer = null;
function saveConfig(){
  const json = JSON.stringify(DATA);
  localStorage.setItem('fluxConfig', json);
  // Sauvegarde native (SharedPreferences) → incluse dans Google Auto Backup
  // Debouncé 1 s pour éviter une écriture disque par frappe dans les settings
  if (isNative && window.Capacitor?.Plugins?.Preferences){
    clearTimeout(_savePrefTimer);
    _savePrefTimer = setTimeout(()=>{
      window.Capacitor.Plugins.Preferences.set({key:'fluxConfig', value:json});
      window.Capacitor.Plugins.Preferences.set({key:'srcLang', value:lang});
    }, 1000);
  }
}
function newCatId(base){ let id=slug(base), n=2; while(DATA.categories.some(c=>c.id===id)){ id=slug(base)+'_'+n; n++; } return id; }

function firstEnabled(){ return DATA.categories.find(c=>!c.off); }
function refreshAfterConfig(){
  if (!DATA.categories.length){ DATA.categories=clone(DEFAULTS.categories); saveConfig(); }
  renderChips();
  if (current==='agenda' || current==='trends'){ selectCat(current); return; }
  let cat = DATA.categories.find(c=>c.id===current && !c.off) || firstEnabled();
  if (cat){ selectCat(cat.id); }
  else { elCats.innerHTML=''; elArticles.innerHTML=''; elStatus.textContent='Toutes les catégories sont désactivées (⚙️).'; }
}

/* ---------- menu réglages ---------- */
const elModal = $('#modal'), elCard = $('#modal-card');
function openSettings(){ renderSettings(); elModal.hidden=false; }
function closeSettings(){ elModal.hidden=true; refreshAfterConfig(); }

/* tableau de sources édité = celui de la langue active */
function catFeeds(ci){
  const c = DATA.categories[ci];
  if (lang === 'en'){ if(!c.feeds_en) c.feeds_en = []; return c.feeds_en; }
  return c.feeds;
}
function renderSettings(){
  const cats = DATA.categories.map((c,ci) => {
    const color = (CAT_COLORS[c.id]||['#F26522'])[0];
    const farr = catFeeds(ci);
    const feeds = farr.map((f,fi) => `
      <div class="feed-row ${f.off?'off':''}">
        <button class="iconbtn tg" data-act="toggle-feed" data-ci="${ci}" data-fi="${fi}" title="${f.off?'Activer':'Désactiver'}">${f.off?'🚫':'👁️'}</button>
        <input class="f-name" data-ci="${ci}" data-fi="${fi}" value="${esc(f.name)}">
        <input class="f-url" data-ci="${ci}" data-fi="${fi}" value="${esc(f.url)}">
        <button class="iconbtn mv" data-act="feed-up" data-ci="${ci}" data-fi="${fi}" title="Monter" ${fi===0?'disabled':''}>↑</button>
        <button class="iconbtn mv" data-act="feed-down" data-ci="${ci}" data-fi="${fi}" title="Descendre" ${fi===farr.length-1?'disabled':''}>↓</button>
        <button class="iconbtn" data-act="del-feed" data-ci="${ci}" data-fi="${fi}">✕</button>
      </div>`).join('');
    const isFirst = ci === 0, isLast = ci === DATA.categories.length - 1;
    return `<details class="st-cat ${c.off?'off':''}" style="--accent:${color}">
      <summary class="st-cat-sh">
        <button class="iconbtn tg" data-act="toggle-cat" data-ci="${ci}" title="${c.off?'Activer':'Désactiver'}">${c.off?'🚫':'👁️'}</button>
        <span class="st-cat-name">${esc(c.label)}</span>
        <button class="iconbtn mv" data-act="cat-up" data-ci="${ci}" title="Monter" ${isFirst?'disabled':''}>↑</button>
        <button class="iconbtn mv" data-act="cat-down" data-ci="${ci}" title="Descendre" ${isLast?'disabled':''}>↓</button>
        <button class="iconbtn" data-act="del-cat" data-ci="${ci}">🗑️</button>
      </summary>
      <div class="st-cat-body">
        <input class="cat-label" data-ci="${ci}" value="${esc(c.label)}" placeholder="Nom de la catégorie" style="width:100%;margin-bottom:8px">
        ${feeds}
        <div class="feed-add">
          <input class="nf-name" data-ci="${ci}" placeholder="Nom du flux">
          <input class="nf-url" data-ci="${ci}" placeholder="https://…/feed">
          <button class="btn add" data-act="add-feed" data-ci="${ci}">+ Ajouter</button>
        </div>
      </div>
    </details>`;
  }).join('');
  elCard.innerHTML = `
    <div class="modal-head"><h2>⚙️ Réglages</h2><button data-act="close">✕</button></div>
    <div class="modal-body">

      <details class="st-section">
        <summary class="st-sh">📡 Sources <span class="st-sh-sub">${lang==='en'?'🇬🇧 EN':'🇫🇷 FR'}</span></summary>
        <div class="st-body">
          <div class="hint">👁️/🚫 activer · ↑↓ réordonner · ✕/🗑️ supprimer. Bascule de langue via le drapeau en haut. Sauvegarde auto.</div>
          ${cats}
          <div class="add-cat">
            <input id="new-cat" placeholder="Nouvelle catégorie (ex : 🎮 Jeux)">
            <button class="btn cat" data-act="add-cat">+ Catégorie</button>
          </div>
        </div>
      </details>

      <details class="st-section">
        <summary class="st-sh">🔄 Mise à jour</summary>
        <div class="st-body">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <span style="color:var(--muted);font-size:.88em">Version installée</span>
            <span style="font-weight:700">v${APP_VERSION}</span>
          </div>
          ${isNative ? `<button class="btn" style="width:100%;background:#1e293b;border:1px solid var(--line)" data-act="check-update">🔄 Vérifier les mises à jour</button>` :
            `<div style="color:var(--muted);font-size:.85em">Version web : la mise à jour est automatique (il suffit de recharger la page).</div>`}
          <div id="st-upd-status" style="text-align:center;font-size:.85em;margin-top:8px;min-height:1.2em"></div>
        </div>
      </details>

      <details class="st-section">
        <summary class="st-sh">🗄️ Sauvegarde</summary>
        <div class="st-body" style="display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;gap:8px">
            <button class="btn" style="flex:1;background:#1e293b;border:1px solid var(--line);color:#86efac" data-act="export-cfg">⬇ Exporter</button>
            <label class="btn" style="flex:1;background:#1e293b;border:1px solid var(--line);color:#93c5fd;text-align:center;cursor:pointer">
              ⬆ Importer<input type="file" accept=".json" style="display:none" id="import-cfg-file">
            </label>
          </div>
          <button class="btn reset" data-act="reset">↺ Restaurer les flux par défaut</button>
          <div id="backup-panel"></div>
        </div>
      </details>

      <details class="st-section">
        <summary class="st-sh">📺 IPTV</summary>
        <div class="st-body">
          <div class="hint">Au clic sur une chaîne de l'agenda TV, l'appli <b>Lecteur IPTV</b> s'ouvre et retrouve la chaîne par son nom dans ta playlist. Pour une autre appli, saisis un modèle d'URL (variables <code>{chaine}</code>, <code>{q}</code>) ; <code>aucun</code> = pas de lien.</div>
          <input id="iptv-tpl" placeholder="${esc(IPTV_DEFAULT)} (par défaut)" value="${esc(getIptvSaisi())}" style="width:100%;margin-top:6px">
        </div>
      </details>

    </div>`;
  if (typeof AutoBackup !== 'undefined') AutoBackup.mount(document.getElementById('backup-panel'));
}

function onSettingsChange(e){
  const t=e.target, ci=+t.dataset.ci, fi=+t.dataset.fi, v=t.value.trim();
  if (t.id==='iptv-tpl'){ setIptv(v); return; }
  if (t.classList.contains('cat-label')) DATA.categories[ci].label=v;
  else if (t.classList.contains('f-name')) catFeeds(ci)[fi].name=v;
  else if (t.classList.contains('f-url')) catFeeds(ci)[fi].url=v;
  else return;
  saveConfig();
}
function onSettingsClick(e){
  // Empêcher le toggle des <details> catégorie quand on clique sur un bouton dans le <summary>
  if (e.target.closest('summary.st-cat-sh') && e.target.closest('[data-act]')) e.preventDefault();
  const btn=e.target.closest('[data-act]'); if(!btn) return;
  const act=btn.dataset.act, ci=+btn.dataset.ci, fi=+btn.dataset.fi;
  if (act==='close'){ closeSettings(); return; }
  if (act==='check-update'){
    const statusEl=document.getElementById('st-upd-status');
    btn.disabled=true; btn.textContent='⏳ Vérification…';
    if(statusEl) statusEl.textContent='';
    (async()=>{
      try{
        const data=await fetchJson(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
        const tag=data.tag_name||'';
        if(!tag) throw new Error();
        if(!versionGt(tag,APP_VERSION)){
          if(statusEl) statusEl.innerHTML=`<span style="color:#22c55e">✅ Déjà à jour (v${APP_VERSION})</span>`;
        } else {
          const asset=(data.assets||[]).find(a=>a.name&&a.name.endsWith('.apk'));
          if(statusEl) statusEl.innerHTML=`🆕 <b>${esc(tag)}</b> disponible`;
          if(asset){ localStorage.removeItem('dismissedUpdate'); showUpdateBanner(tag,asset.browser_download_url); }
        }
      }catch(e){ if(statusEl) statusEl.innerHTML=`<span style="color:#f59e0b">⚠️ Impossible de vérifier</span>`; }
      finally{ btn.disabled=false; btn.textContent='🔄 Vérifier les mises à jour'; }
    })();
    return;
  }
  if (act==='del-feed'){ catFeeds(ci).splice(fi,1); }
  else if (act==='del-cat'){ if(!confirm('Supprimer cette catégorie ?')) return; DATA.categories.splice(ci,1); }
  else if (act==='toggle-cat'){ const c=DATA.categories[ci]; c.off=!c.off; }
  else if (act==='toggle-feed'){ const f=catFeeds(ci)[fi]; f.off=!f.off; }
  else if (act==='add-feed'){
    const name=elCard.querySelector(`.nf-name[data-ci="${ci}"]`).value.trim();
    const url=elCard.querySelector(`.nf-url[data-ci="${ci}"]`).value.trim();
    if(!name||!/^https?:\/\//i.test(url)){ alert('Indique un nom et une URL valide (http…).'); return; }
    catFeeds(ci).push({name,url});
  }
  else if (act==='add-cat'){
    const label=elCard.querySelector('#new-cat').value.trim();
    if(!label){ alert('Donne un nom de catégorie.'); return; }
    DATA.categories.push({id:newCatId(label),label,lang:'fr',feeds:[],feeds_en:[]});
  }
  else if (act==='cat-up'){ if(ci>0){ const tmp=DATA.categories[ci-1]; DATA.categories[ci-1]=DATA.categories[ci]; DATA.categories[ci]=tmp; } }
  else if (act==='cat-down'){ if(ci<DATA.categories.length-1){ const tmp=DATA.categories[ci+1]; DATA.categories[ci+1]=DATA.categories[ci]; DATA.categories[ci]=tmp; } }
  else if (act==='feed-up'){ const a=catFeeds(ci); if(fi>0){ const tmp=a[fi-1]; a[fi-1]=a[fi]; a[fi]=tmp; } }
  else if (act==='feed-down'){ const a=catFeeds(ci); if(fi<a.length-1){ const tmp=a[fi+1]; a[fi+1]=a[fi]; a[fi]=tmp; } }
  else if (act==='reset'){ if(!confirm('Restaurer les catégories et flux d\'origine ?')) return; DATA=clone(DEFAULTS); }
  else if (act==='export-cfg'){
    const blob = new Blob([JSON.stringify({fluxConfig:DATA, srcLang:lang}, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fluxrss-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    return;
  }
  else return;
  saveConfig(); renderSettings();
}

/* ---------- mise à jour automatique ---------- */
function versionGt(tag, current){
  const p = v => v.replace(/^v/,'').split('.').map(Number);
  const [la, lb = 0] = p(tag), [ca, cb = 0] = p(current);
  return la > ca || (la === ca && lb > cb);
}

function showUpdateBanner(tag, apkUrl){
  const existing = document.getElementById('update-banner');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'update-banner';
  el.innerHTML =
    `<span class="upd-msg">🆕 <b>${esc(tag)}</b> disponible</span>`+
    `<button class="upd-btn" id="btn-update">⬇ Installer</button>`+
    `<button class="upd-x" id="btn-dismiss-update">✕</button>`;
  document.body.appendChild(el);

  document.getElementById('btn-dismiss-update').addEventListener('click', ()=>{
    localStorage.setItem('dismissedUpdate', tag);
    el.remove();
  });
  document.getElementById('btn-update').addEventListener('click', async ()=>{
    const btn = document.getElementById('btn-update');
    btn.textContent = '⏳…'; btn.disabled = true;
    try {
      await window.Capacitor.Plugins.UpdatePlugin.downloadAndInstall({url: apkUrl});
    } catch(e) {
      btn.textContent = '⬇ Installer'; btn.disabled = false;
      if (e && e.message && e.message.includes('permission')) {
        alert('Autorise l\'installation d\'apps depuis cette source dans les paramètres Android, puis réessaie.');
      } else {
        alert('Erreur : ' + (e && e.message || e));
      }
    }
  });
}

const UPDATE_POLL_INTERVAL = 6*3600*1000; // évite de cogner l'API GitHub (60 req/h non-authentifiées) à chaque lancement
async function checkForUpdate(){
  if (!isNative || slowConnection()) return;
  const lastPoll = parseInt(localStorage.getItem('updatePollTs'),10) || 0;
  if (Date.now() - lastPoll < UPDATE_POLL_INTERVAL) return;
  try {
    const data = await fetchJson(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    localStorage.setItem('updatePollTs', String(Date.now()));
    const tag = data.tag_name || '';
    if (!tag || !versionGt(tag, APP_VERSION)) return;
    if (localStorage.getItem('dismissedUpdate') === tag) return;
    const asset = (data.assets || []).find(a => a.name && a.name.endsWith('.apk'));
    if (!asset) return;
    showUpdateBanner(tag, asset.browser_download_url);
  } catch(e) { /* pas de réseau ou API indispo — silencieux */ }
}

/* ---------- init ---------- */
async function init(){
  try{
    DEFAULTS = await (await fetch('data/feeds.json')).json();
  }catch(e){
    elStatus.textContent = 'Erreur de chargement de la configuration — réinstallez l\'application.';
    return;
  }
  const saved = localStorage.getItem('fluxConfig');
  let restoredFromBackup = false;
  if (saved){
    DATA = JSON.parse(saved);
  } else if (isNative && window.Capacitor?.Plugins?.Preferences){
    // Pas de config localStorage → vérifier si un backup natif existe (Auto Backup Google)
    try {
      const {value: cfgVal} = await window.Capacitor.Plugins.Preferences.get({key:'fluxConfig'});
      const {value: langVal} = await window.Capacitor.Plugins.Preferences.get({key:'srcLang'});
      if (cfgVal){
        DATA = JSON.parse(cfgVal);
        if (langVal){ lang = langVal; localStorage.setItem('srcLang', lang); }
        localStorage.setItem('fluxConfig', cfgVal); // recopie dans localStorage
        restoredFromBackup = true;
      } else {
        DATA = clone(DEFAULTS);
      }
    } catch(e){ DATA = clone(DEFAULTS); }
  } else {
    DATA = clone(DEFAULTS);
  }
  // migration : ajoute les catégories par défaut absentes + resync des flux par défaut
  // (noms harmonisés, 8/catégorie) en préservant tes ajouts perso et tes désactivations.
  if (saved){
    let changed=false;
    // fusion des deux anciennes catégories voyage en une seule (« Voyage & bons plans »)
    const dvCat = DATA.categories.find(c=>c.id==='deals_voyage');
    if (dvCat){
      const v = DATA.categories.find(c=>c.id==='voyage');
      if (v){
        const urls = new Set([...(v.feeds||[]),...(v.feeds_en||[])].map(f=>f.url));
        (dvCat.feeds||[]).forEach(f=>{ if(!urls.has(f.url)){ (v.feeds=v.feeds||[]).push(f); urls.add(f.url); } });
        (dvCat.feeds_en||[]).forEach(f=>{ if(!urls.has(f.url)){ (v.feeds_en=v.feeds_en||[]).push(f); urls.add(f.url); } });
        DATA.categories = DATA.categories.filter(c=>c.id!=='deals_voyage');
      } else { dvCat.id='voyage'; }
      if (localStorage.getItem('lastCat')==='deals_voyage') localStorage.setItem('lastCat','voyage');
      changed=true;
    }
    const dv = DEFAULTS.version || 1;
    const prevVer = DATA.version || 1;
    const defById = {};
    DEFAULTS.categories.forEach(c=> defById[c.id]=c);
    // migration ponctuelle (transition vers v10) : retrait de l'ancien fourre-tout 'anglais'
    if (prevVer < 10) DATA.categories = DATA.categories.filter(c=> c.id!=='anglais');
    // v15 : purge des flux morts/hors-sujet + correction des podcasts Radio France réassignés + ajout des podcasts
    if (prevVer < 15){
      const DEAD = new Set([
        'https://www.journaldugeek.com/feed/','https://www.objetconnecte.com/feed/',
        'https://www.lesnumeriques.com/maison-connectee/rss.xml','https://casques-vr.com/rss',
        'https://www.lesnumeriques.com/casque-realite-virtuelle/rss.xml','https://www.lebigdata.fr/feed',
        'https://next.ink/category/ia-algorithmes/feed/','https://siecledigital.fr/feed/',
        'https://lenergeek.com/feed/','https://www.lesnumeriques.com/bons-plans/rss.xml',
        'https://www.boursorama.com/bourse/actualites/rss/actualites',
        'https://rss.art19.com/la-story','https://rss.art19.com/l-heure-du-monde',
        'https://rss.acast.com/generationdoityourself','https://www.chosesasavoir.com/feed/podcast/',
        'https://podcast.rtl.fr/grosses-tetes/rss',
        'https://feeds.audiomeans.fr/feed/87476e72-eb04-4f8f-8cf9-51d7e6a8ec29.xml'
      ]);
      const RENAME = {
        'https://radiofrance-podcast.net/podcast09/rss_14312.xml':'La Science, CQFD (France Culture)',
        'https://radiofrance-podcast.net/podcast09/rss_10078.xml':'Les Pieds sur terre (France Culture)'
      };
      DATA.categories.forEach(c=>{
        ['feeds','feeds_en'].forEach(k=>{
          if (!Array.isArray(c[k])) return;
          c[k] = c[k].filter(f=> !DEAD.has(f.url));
          c[k].forEach(f=>{ if (RENAME[f.url]){ f.name=RENAME[f.url]; f.pod=true; f.kind='audio'; } });
        });
      });
      changed=true;
    }
    // v16 : suppression catégories YouTube FR + Podcasts globale, renommage ve -> Voiture électrique (FR & EN)
    if (prevVer < 16){
      DATA.categories = DATA.categories.filter(c=> c.id!=='youtube' && c.id!=='podcasts');
      const veCat = DATA.categories.find(c=>c.id==='ve');
      if (veCat) veCat.label = '🚗 Voiture électrique';
      const lc = localStorage.getItem('lastCat');
      if (lc==='youtube' || lc==='podcasts') localStorage.removeItem('lastCat');
      changed=true;
    }
    // flux par défaut abandonnés (site mort, adresse changée) : retirés aussi des configs enregistrées
    const RETIRED = new Set(DEFAULTS.retired || []);
    if (prevVer < dv && RETIRED.size) DATA.categories.forEach(c=>{
      ['feeds','feeds_en'].forEach(k=>{
        if (!Array.isArray(c[k])) return;
        const n = c[k].length;
        c[k] = c[k].filter(f=> !RETIRED.has(f.url));
        if (c[k].length !== n) changed=true;
      });
    });
    // nouvelles catégories par défaut -> AJOUTÉES EN FIN (ne bouscule pas TON ordre)
    const haveCats = new Set(DATA.categories.map(c=>c.id));
    DEFAULTS.categories.forEach(c=>{ if(!haveCats.has(c.id)){ DATA.categories.push(clone(c)); haveCats.add(c.id); changed=true; } });
    // v22 : fusion xv_direct dans rugby (en tête de liste) + suppression catégorie séparée
    if (prevVer < 22){
      const XV_URLS = [
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=XV+de+France+rugby+direct',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=France+rugby+score+en+direct',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=France+rugby+r%C3%A9sultat+match',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=test+match+XV+de+France'
      ];
      const XV_NAMES = ['XV de France — direct','France rugby — score en direct','France rugby — résultat','Test match XV de France'];
      const rugbyCat = DATA.categories.find(c=>c.id==='rugby');
      if (rugbyCat){
        const haveUrls = new Set((rugbyCat.feeds||[]).map(f=>f.url));
        const toAdd = XV_URLS.map((url,i)=>({name:XV_NAMES[i],url})).filter(f=>!haveUrls.has(f.url));
        if (toAdd.length){ rugbyCat.feeds = [...toAdd, ...(rugbyCat.feeds||[])]; changed=true; }
      }
      const xvIdx = DATA.categories.findIndex(c=>c.id==='xv_direct');
      if (xvIdx > -1){ DATA.categories.splice(xvIdx,1); changed=true; }
      if (localStorage.getItem('lastCat')==='xv_direct') localStorage.setItem('lastCat','rugby');
    }
    // v32 : purge des requêtes Google News redondantes (même sujet interrogé
    // plusieurs fois -> articles en double), remplacées par de vrais flux
    // dédiés (Rugby, Tesla, IA, Football, Domotique, VR) dans DEFAULTS.
    // Retirer un flux de DEFAULTS ne le retire jamais tout seul d'une config
    // déjà sauvegardée (mergeNew n'ajoute que du neuf) : purge explicite.
    if (prevVer < 32){
      const PURGE = new Set([
        // Rugby — retirées de DEFAULTS en v31, jamais purgées jusqu'ici
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=XV+de+France+rugby+direct',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=France+rugby+score+en+direct',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=France+rugby+r%C3%A9sultat+match',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=test+match+XV+de+France',
        // Tesla
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+Model+Y',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+Model+3',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+FSD+autonomie',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+Cybertruck',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+Superchargeur',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Tesla+mise+%C3%A0+jour+logicielle+firmware',
        // IA
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=intelligence%20artificielle',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=ChatGPT%20OpenAI',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=IA%20g%C3%A9n%C3%A9rative',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Claude+Anthropic+mise+%C3%A0+jour+nouveaut%C3%A9',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Gemini+Google+IA+mise+%C3%A0+jour+nouveaut%C3%A9',
        // Football
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Toulouse+FC+TFC+football',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=%C3%A9quipe+de+France+football+%22les+bleus%22',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Ligue+1+football+France',
        // Domotique
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Home%20Assistant%20Matter',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Home+Assistant+mise+%C3%A0+jour+release',
        // VR
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=r%C3%A9alit%C3%A9%20virtuelle',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Meta%20Quest',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=Apple%20Vision%20Pro',
        'https://news.google.com/rss/search?hl=fr&gl=FR&ceid=FR:fr&q=r%C3%A9alit%C3%A9%20augment%C3%A9e',
      ]);
      DATA.categories.forEach(c=>{
        ['feeds','feeds_en'].forEach(k=>{
          if (!Array.isArray(c[k])) return;
          const before = c[k].length;
          c[k] = c[k].filter(f=> !PURGE.has(f.url));
          if (c[k].length !== before) changed=true;
        });
      });
    }
    // nouveaux flux par défaut -> AJOUTÉS EN FIN de leur catégorie, en préservant TON ordre,
    // tes renommages, tes désactivations ET tes suppressions (suivi via _knownDefaultFeeds).
    const known = new Set(DATA._knownDefaultFeeds || []);
    const firstTrack = !DATA._knownDefaultFeeds; // 1re exécution du suivi -> on n'ajoute rien (évite de ressusciter tes suppressions)
    const mergeNew = (userArr, defArr) => {
      userArr = userArr || [];
      if (firstTrack) return userArr;
      const haveUrls = new Set(userArr.map(f=>f.url));
      (defArr||[]).forEach(f=>{ if(!haveUrls.has(f.url) && !known.has(f.url)){ const nf={name:f.name,url:f.url}; if(f.pod){ nf.pod=true; if(f.kind) nf.kind=f.kind; } userArr.push(nf); haveUrls.add(f.url); changed=true; } });
      return userArr;
    };
    DATA.categories.forEach(c=>{
      const dc = defById[c.id]; if(!dc) return;
      c.feeds = mergeNew(c.feeds, dc.feeds);
      c.feeds_en = mergeNew(c.feeds_en, dc.feeds_en);
      // feeds_changelog n'est pas éditable par l'utilisateur : on le resync toujours depuis DEFAULTS
      if (dc.feeds_changelog) c.feeds_changelog = clone(dc.feeds_changelog);
    });
    // recentrage « voyage » sur les deals uniquement (une seule fois, transition v10)
    if (prevVer < 10){
      const vCat = DATA.categories.find(c=>c.id==='voyage'), vDef = defById['voyage'];
      if (vCat && vDef){ vCat.label = vDef.label; vCat.feeds = clone(vDef.feeds); vCat.feeds_en = clone(vDef.feeds_en); }
    }
    // mémorise les URLs par défaut connues -> distingue « nouveau flux » de « flux que tu as supprimé » au prochain MAJ
    const curDefUrls = [];
    DEFAULTS.categories.forEach(c=>{ (c.feeds||[]).forEach(f=>curDefUrls.push(f.url)); (c.feeds_en||[]).forEach(f=>curDefUrls.push(f.url)); });
    if (JSON.stringify(DATA._knownDefaultFeeds||[]) !== JSON.stringify(curDefUrls)){ DATA._knownDefaultFeeds = curDefUrls; changed=true; }
    if (DATA.version !== dv){ DATA.version = dv; changed=true; }
    if (changed) saveConfig();
  }
  const verEl = document.getElementById('app-ver');
  if (verEl) verEl.textContent = 'v' + APP_VERSION;
  renderChips();
  const last = localStorage.getItem('lastCat');
  if (last==='agenda' || last==='trends'){
    selectCat(last);
  } else {
    const startCat = DATA.categories.find(c=>c.id===last && !c.off) || firstEnabled();
    if (startCat) selectCat(startCat.id);
    else elStatus.textContent='Toutes les catégories sont désactivées (⚙️).';
  }
  // Vérifie les matchs en direct en arrière-plan et bascule sur Rugby si besoin
  checkLiveAndSwitch();
  if (restoredFromBackup){
    setTimeout(()=>{
      const t = document.createElement('div');
      t.textContent = '✅ Réglages restaurés depuis le backup';
      Object.assign(t.style,{position:'fixed',bottom:'calc(env(safe-area-inset-bottom)+80px)',left:'50%',transform:'translateX(-50%)',background:'#16a34a',color:'#fff',padding:'10px 18px',borderRadius:'12px',fontWeight:'700',fontSize:'.9em',zIndex:'999',boxShadow:'0 4px 14px rgba(0,0,0,.4)',opacity:'1',transition:'opacity 1s'});
      document.body.appendChild(t);
      setTimeout(()=>{ t.style.opacity='0'; setTimeout(()=>t.remove(),1000); }, 3000);
    }, 800);
  }
  elRefresh.addEventListener('click', () => {
    if (current==='agenda'){ _upcomingRugby=null; _espnCache=null; _frSocCache=null; loadAgenda(); return; }
    if (current==='trends'){ loadTrends(); return; }
    const cat = DATA.categories.find(c => c.id === current);
    if (cat) loadCategory(cat);
  });
  // article ouvert (carte courte ou « Lire l'article ») = consulté -> masqué et mémorisé
  elSubtabs.addEventListener('click', (e)=>{
    const b = e.target.closest('.subtab'); if(!b) return;
    const rugbyMode = b.dataset.rugby;
    if (rugbyMode){
      if (rugbyMode === _rugbySubMode && currentTab !== 'radio') return;
      _rugbySubMode = rugbyMode;
      localStorage.setItem('rugbySubMode', rugbyMode);
      if (currentTab === 'radio'){
        currentTab = 'news';
        elArticles.innerHTML = ''; elStatus.textContent = '';
        const cat = DATA.categories.find(c=>c.id===current);
        if (cat){ renderSubtabs(cat); loadCategory(cat); }
        return;
      }
      elSubtabs.querySelectorAll('.subtab').forEach(x=>x.classList.toggle('active', x.dataset.rugby===rugbyMode));
      // -20 ans n'est chargé qu'à la demande (voir loadRugbyU20) : le premier
      // clic déclenche le scrape, les suivants réutilisent le cache tant
      // qu'il est frais.
      if (rugbyMode==='u20') loadRugbyU20();
      else showRugbyContent();
      return;
    }
    const tab = b.dataset.tab;
    if (tab === currentTab) return;
    currentTab = tab;
    elSubtabs.querySelectorAll('.subtab').forEach(x=>x.classList.toggle('active', x.dataset.tab===tab));
    const cat = DATA.categories.find(c => c.id === current);
    if (cat) loadCategory(cat);
  });
  elArticles.addEventListener('click', (e)=>{
    if (e.target.id==='ag-more-btn'){ e.target.outerHTML = _agendaLaterHtml; return; }
    const tr = e.target.closest('.tr-row');
    if (tr){ toggleTrend(tr.parentElement); return; }
    if (e.target.closest('.tr-body')) return;
    const rc = e.target.closest('.radio-card');
    if (rc){ playStation(parseInt(rc.dataset.radioIdx)); return; }
    const ml = e.target.closest('.mag-launch');
    if (ml){ e.preventDefault(); openMagazine(CAT_MAGAZINES[ml.dataset.mag]); return; }
    const a = e.target.closest('a.card, a.read'); if(!a || a.classList.contains('podlink') || currentTab==='pods') return;
    markRead(a.getAttribute('href'));
    const card = a.closest('.card'); if (card) card.remove();
    RENDERED = RENDERED.filter(it => !READ.has(it.link));
    setStatus(elArticles.querySelectorAll('.card').length);
  });
  const langBtn = $('#lang-btn');
  const updateLangBtn = ()=>{ langBtn.textContent = lang==='en' ? '🇬🇧' : '🇫🇷'; langBtn.classList.toggle('en', lang==='en'); };
  updateLangBtn();
  langBtn.addEventListener('click', ()=>{
    lang = (lang==='en') ? 'fr' : 'en';
    localStorage.setItem('srcLang', lang);
    updateLangBtn();
    const cat = DATA.categories.find(c=>c.id===current && !c.off) || firstEnabled();
    if (cat) loadCategory(cat);
  });
  $('#settings-btn').addEventListener('click', openSettings);
  elCard.addEventListener('click', onSettingsClick);
  elCard.addEventListener('change', onSettingsChange);
  elModal.addEventListener('change', (e)=>{
    if (e.target.id !== 'import-cfg-file') return;
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const bk = JSON.parse(ev.target.result);
        if (!bk.fluxConfig) { alert('Fichier invalide — pas de fluxConfig trouvé.'); return; }
        if (!confirm('Importer ce backup ? Tes réglages actuels seront remplacés.')) return;
        DATA = bk.fluxConfig;
        if (bk.srcLang) { lang = bk.srcLang; localStorage.setItem('srcLang', lang); }
        saveConfig();
        renderSettings();
        alert('Réglages importés avec succès !');
      } catch(err) { alert('Erreur lors de la lecture du fichier : ' + err.message); }
    };
    reader.readAsText(file);
  });
  elModal.addEventListener('click', (e)=>{ if(e.target===elModal) closeSettings(); });
  // Badges chaîne (.rl-chaine en direct, .ag-tv agenda) : en natif, un flux
  // (.m3u8...) cliqué dans la WebView déclenche son propre téléchargement au
  // lieu de laisser Android proposer les applications compatibles (le
  // lecteur IPTV installé) — on force donc un vrai Intent.ACTION_VIEW via le
  // plugin natif, hors WebView, plutôt que la navigation par défaut du lien.
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a.rl-chaine, a.ag-tv');
    if (!a) return;
    const url = a.getAttribute('href');
    if (!url) return;
    if (isNative && window.Capacitor?.Plugins?.UpdatePlugin){
      e.preventDefault();
      window.Capacitor.Plugins.UpdatePlugin.openExternalUrl({url}).catch(()=>window.open(url,'_blank'));
    }
  });
  elRugbyLive.addEventListener('click', e=>{
    const compBtn = e.target.closest('.rl-comp-btn');
    if (compBtn){
      _rlCompMode = compBtn.dataset.comp;
      localStorage.setItem('rlCompMode', _rlCompMode);
      elRugbyLive.querySelectorAll('.rl-comp-btn').forEach(b=>b.classList.toggle('active', b.dataset.comp===_rlCompMode));
      if (_rlCompHtml[_rlCompMode]) showCompContent();
      else loadCompContent(_rlCompMode);
      return;
    }
    if (!e.target.classList.contains('rl-more-btn')) return;
    if (e.target.dataset.far){
      e.target.outerHTML = _rlFarCache[e.target.dataset.far] || '';
      return;
    }
    if (e.target.dataset.key==='prod2'){
      _proD2Shown = Math.min(_proD2Shown + 3, _proD2Journees.length);
      const el = elRugbyLive.querySelector('.rl-results-prod2');
      if (el) el.outerHTML = renderRLResults(_proD2Journees,'Résultats Pro D2',_proD2Shown,[],'prod2',_rugbySeason);
      return;
    }
    if (e.target.dataset.key==='xiii'){
      _eliteOneShown = Math.min(_eliteOneShown + 3, _eliteOneJournees.length);
      const el = elRugbyLive.querySelector('.rl-results-xiii');
      if (el) el.outerHTML = renderRLResults(_eliteOneJournees,'Résultats Rugby à XIII',_eliteOneShown,[],'xiii',_eliteOneSeason);
      return;
    }
    _rlTop14Shown = Math.min(_rlTop14Shown + 3, _rlTop14Journees.length);
    const el = elRugbyLive.querySelector('.rl-results-top14');
    if (el) el.outerHTML = renderRLResults(_rlTop14Journees,'Résultats Top 14',_rlTop14Shown,_rlTop14EspnEvents,'top14',_rugbySeason);
  });
  if ('serviceWorker' in navigator){
    if (isNative){
      // Sur Capacitor Android, le SW cache les assets et bloque les mises à jour APK.
      // On le désactive et on désinscrit tout SW existant.
      navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister()));
    } else {
      try{
        navigator.serviceWorker.register('sw.js');
        navigator.serviceWorker.addEventListener('controllerchange', () => { window.location.reload(); });
      }catch(e){}
    }
  }
  // Swipe horizontal → onglet suivant/précédent
  let _tsX=null,_tsY=null;
  document.addEventListener('touchstart',e=>{
    _tsX=e.touches[0].clientX; _tsY=e.touches[0].clientY;
  },{passive:true});
  document.addEventListener('touchend',e=>{
    if(_tsX===null) return;
    const dx=e.changedTouches[0].clientX-_tsX;
    const dy=e.changedTouches[0].clientY-_tsY;
    _tsX=null; _tsY=null;
    if(Math.abs(dx)<40||Math.abs(dy)>Math.abs(dx)) return;
    const ids=['agenda','trends',...DATA.categories.filter(c=>!c.off).map(c=>c.id)];
    const idx=ids.indexOf(current);
    if(idx===-1) return;
    const next=ids[idx+(dx<0?1:-1)];
    if(next) selectCat(next);
  },{passive:true});
  document.addEventListener('touchcancel',()=>{_tsX=null;_tsY=null;},{passive:true});

  // Pause toutes les animations CSS quand l'écran est éteint / app en arrière-plan
  document.addEventListener('visibilitychange', ()=>{
    document.body.classList.toggle('page-hidden', document.hidden);
  });
  // Vérification de mise à jour non bloquante (3 s après le démarrage)
  setTimeout(checkForUpdate, 3000);
}
init();
