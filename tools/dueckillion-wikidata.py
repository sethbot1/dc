#!/usr/bin/env python3
"""Grow the Dueckillion answer lists from open data: Wikidata (wikidata.org) and dariusk/corpora on GitHub.
Both are CC0 (public domain), so they're free to reuse. No Krillion data is used.

For each category below, this asks Wikidata for every item matching the given statements (for example
"instance of: dog breed"), with its English name, Italian name and English nicknames, and how many Wikipedias
have an article about it (a good measure of how well known it is). New answers are added after the hand-written
ones, most-known first, so the rarity order stays: everyone says "Labrador", hardly anyone says "Lagotto".

  python3 tools/dueckillion-wikidata.py fetch          # downloads into tools/wikidata-cache/ (slow: it's polite)
  python3 tools/dueckillion-wikidata.py corpora        # downloads the corpora lists (quick)
  python3 tools/dueckillion-wikidata.py merge          # writes the new answers into beta/data/dueckillion.txt
Only standard-library Python is needed. Fetching again re-uses the cache; delete a cache file to refresh it.
"""
import json, os, re, sys, time, unicodedata, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "wikidata-cache")
BANK = os.path.join(ROOT, "beta", "data", "dueckillion.txt")
UA = {"User-Agent": "DueckillionQuestionBuilder/1.0 (open trivia word lists; Python urllib)"}
API = "https://www.wikidata.org/w/api.php?"

# category id: ([search queries], minimum number of Wikipedias, kind)
#   a query is CirrusSearch syntax; haswbstatement:P31=Q39367 means "instance of dog breed"
#   kind: "thing" (default), "person" (surnames count as separate words), "species" (skip Latin names)
SP = lambda what: f'"{what}" haswbstatement:P105=Q7432'
CATS = {
    "fruit": (["haswbstatement:P279=Q3314483", "haswbstatement:P31=Q3314483", "haswbstatement:P279=Q1364"], 4, "thing"),
    "vegetable": (["haswbstatement:P279=Q11004", "haswbstatement:P31=Q11004"], 4, "thing"),
    "cheese": (["haswbstatement:P279=Q10943", "haswbstatement:P31=Q10943"], 3, "thing"),
    "dogbreed": (["haswbstatement:P31=Q39367"], 4, "thing"),
    "catbreed": (["haswbstatement:P31=Q43577"], 3, "thing"),
    "pasta": (["haswbstatement:P279=Q178", "haswbstatement:P31=Q178"], 2, "thing"),
    "dessert": (["haswbstatement:P279=Q182940", "haswbstatement:P31=Q182940"], 4, "thing"),
    "bread": (["haswbstatement:P279=Q7802", "haswbstatement:P31=Q7802"], 3, "thing"),
    "sandwich": (["haswbstatement:P279=Q28803", "haswbstatement:P31=Q28803"], 3, "thing"),
    "soup": (["haswbstatement:P279=Q41415", "haswbstatement:P31=Q41415"], 3, "thing"),
    "cookie": (["haswbstatement:P279=Q13266", "haswbstatement:P279=Q13270"], 3, "thing"),
    "sauce": (["haswbstatement:P279=Q178359", "haswbstatement:P31=Q178359"], 3, "thing"),
    "spice": (["haswbstatement:P279=Q42527", "haswbstatement:P31=Q42527", "haswbstatement:P279=Q207123"], 5, "thing"),
    "candy": (["haswbstatement:P279=Q185583", "haswbstatement:P31=Q185583", "haswbstatement:P31=Q1072112"], 3, "thing"),
    "cheese2": ([], 0, "thing"),
    "animal": ([SP("species of mammal"), SP("species of bird"), SP("species of reptile"), SP("species of fish"), SP("species of insect"), SP("species of amphibian")], 60, "species"),
    "bird": ([SP("species of bird")], 40, "species"),
    "insect": ([SP("species of insect"), SP("species of arachnid")], 30, "species"),
    "sea": ([SP("species of fish"), SP("species of mollusc"), SP("species of crustacean"), SP("species of cetacean")], 40, "species"),
    "reptile": ([SP("species of reptile"), SP("species of amphibian")], 30, "species"),
    "primate": ([SP("species of primate")], 25, "species"),
    "shark": ([SP("species of shark"), SP("species of cetacean"), SP("species of whale")], 25, "species"),
    "fishfood": ([SP("species of fish")], 40, "species"),
    "dino": (['dinosaur haswbstatement:P105=Q34740', '"genus of dinosaurs"', '"genus of reptiles" dinosaur'], 4, "species"),
    "pokemon": (["haswbstatement:P31=Q3966183"], 1, "thing"),
    "videogame": (["haswbstatement:P31=Q7889"], 25, "thing"),
    "boardgame": (["haswbstatement:P31=Q131436"], 4, "thing"),
    "cardgame": (["haswbstatement:P31=Q142714"], 4, "thing"),
    "movie": (["haswbstatement:P31=Q202866"], 25, "thing"),
    "pixar": (["haswbstatement:P272=Q127552 haswbstatement:P31=Q11424", "haswbstatement:P272=Q127552 haswbstatement:P31=Q202866"], 3, "thing"),
    "disney": (['"Disney character"', 'haswbstatement:P1080=Q1047337'], 4, "person"),
    "superhero": (["haswbstatement:P31=Q188784"], 6, "person"),
    "marvel": (['haswbstatement:P31=Q1062729 Marvel', 'haswbstatement:P1080=Q931597 villain'], 4, "person"),
    "harrypot": (['"Harry Potter" fictional character', '"Harry Potter character"'], 2, "person"),
    "starwars": (['"Star Wars character"', '"Star Wars" fictional character'], 3, "person"),
    "mario": (['"Mario" character Nintendo fictional', '"Mario franchise"'], 3, "person"),
    "simpsons": (["haswbstatement:P1441=Q886"], 2, "person"),
    "sponge": (["haswbstatement:P1441=Q83279"], 1, "person"),
    "scientist": (["haswbstatement:P106=Q901", "haswbstatement:P106=Q169470", "haswbstatement:P106=Q593644", "haswbstatement:P106=Q864503", "haswbstatement:P106=Q170790", "haswbstatement:P106=Q11063"], 40, "person"),
    "painter": (["haswbstatement:P106=Q1028181"], 40, "person"),
    "composer": (["haswbstatement:P106=Q36834 haswbstatement:P136=Q9730", "haswbstatement:P106=Q36834 haswbstatement:P136=Q1344"], 40, "person"),
    "writer": (["haswbstatement:P106=Q6625963", "haswbstatement:P106=Q214917", "haswbstatement:P106=Q4853732"], 60, "person"),
    "athlete": (["haswbstatement:P106=Q937857", "haswbstatement:P106=Q3665646", "haswbstatement:P106=Q10833314", "haswbstatement:P106=Q10871364", "haswbstatement:P106=Q19204627", "haswbstatement:P106=Q11338576", "haswbstatement:P106=Q10843402", "haswbstatement:P106=Q11513337", "haswbstatement:P106=Q10349745", "haswbstatement:P106=Q11774891"], 40, "person"),
    "emperor": (["haswbstatement:P39=Q842606"], 5, "person"),
    "godroman": (["haswbstatement:P31=Q22989102", "haswbstatement:P31=Q11688446"], 4, "person"),
    "mythical": (["haswbstatement:P31=Q2239243"], 6, "thing"),
    "river": (["haswbstatement:P31=Q4022"], 30, "thing"),
    "mountain": (["haswbstatement:P31=Q8502", "haswbstatement:P31=Q46831"], 30, "thing"),
    "lake": (["haswbstatement:P31=Q23397"], 20, "thing"),
    "island": (["haswbstatement:P31=Q23442"], 30, "thing"),
    "ocean": (["haswbstatement:P31=Q165", "haswbstatement:P31=Q9430"], 10, "thing"),
    "gem": (["haswbstatement:P31=Q12089225", "haswbstatement:P279=Q83437"], 15, "thing"),
    "language": (["haswbstatement:P31=Q1288568", "haswbstatement:P31=Q34770"], 40, "thing"),
    "currency": (["haswbstatement:P31=Q8142"], 15, "thing"),
    "programming": (["haswbstatement:P31=Q9143"], 10, "thing"),
    "instrument": (["haswbstatement:P279=Q34379", "haswbstatement:P31=Q34379"], 8, "thing"),
    "sport": (["haswbstatement:P31=Q349", "haswbstatement:P279=Q349", "haswbstatement:P31=Q31629"], 10, "thing"),
    "genre": (["haswbstatement:P31=Q188451"], 15, "thing"),
    "car": (["haswbstatement:P31=Q786820", "haswbstatement:P31=Q17377208"], 8, "thing"),
    "band": (["haswbstatement:P31=Q5741069", "haswbstatement:P31=Q215380"], 35, "thing"),
    "taylor": (["haswbstatement:P175=Q26876 haswbstatement:P31=Q7366"], 1, "thing"),
    "musical": (["haswbstatement:P31=Q2743"], 6, "thing"),
    "holiday": (["haswbstatement:P31=Q1197685", "haswbstatement:P31=Q1445650"], 15, "thing"),
    "color": (["haswbstatement:P31=Q1075"], 8, "thing"),
    "tool": (["haswbstatement:P279=Q39546", "haswbstatement:P279=Q1501161"], 12, "thing"),
    "furniture": (["haswbstatement:P279=Q14745"], 6, "thing"),
    "clothing": (["haswbstatement:P279=Q11460", "haswbstatement:P279=Q80151", "haswbstatement:P279=Q22676"], 10, "thing"),
    "hat": (["haswbstatement:P279=Q80151"], 4, "thing"),
    "shoes": (["haswbstatement:P279=Q22676"], 4, "thing"),
    "transport": (["haswbstatement:P279=Q42889", "haswbstatement:P279=Q1420", "haswbstatement:P279=Q1229765"], 15, "thing"),
    "toys": (["haswbstatement:P279=Q11422", "haswbstatement:P31=Q11422"], 6, "thing"),
    "teamserie": (["haswbstatement:P31=Q476028 haswbstatement:P17=Q38"], 8, "thing"),
    "italycity": (["haswbstatement:P31=Q747074"], 25, "thing"),
    "uscity": (["haswbstatement:P31=Q1093829"], 40, "thing"),
    "worldcity": (["haswbstatement:P31=Q1549591", "haswbstatement:P31=Q515"], 60, "thing"),
    "dance": (["haswbstatement:P31=Q11639", "haswbstatement:P279=Q11639", "haswbstatement:P31=Q1150958"], 6, "thing"),
    "drink": (["haswbstatement:P279=Q40050", "haswbstatement:P279=Q147538", "haswbstatement:P31=Q147538"], 8, "thing"),
    "soda": (["haswbstatement:P31=Q147538", "haswbstatement:P279=Q147538", "haswbstatement:P31=Q2095 soda"], 3, "thing"),
    "emotion": (["haswbstatement:P31=Q9415", "haswbstatement:P279=Q9415"], 10, "thing"),
    "element": ([], 0, "thing"),
}
# people nobody should be rewarded for naming in a party game
BAD = re.compile(r"\bsex|adult|erotic|porn|fetish|bondage|condom|dildo|vibrator|lingerie|nude|naked|drug|cocaine|heroin|marijuana|cannabis|weed\b|gun\b|rifle|pistol|bomb|grenade|torture|execution|gallows|guillotine|noose|Hitler|Goebbels|Himmler|Göring|Goering|Mussolini|Stalin|Pol Pot|bin Laden|Mengele|Eichmann|Heydrich|Manson|Bundy|Dahmer|Epstein|Kim Jong|Saddam|Gaddafi|Franco\b|Pinochet|Idi Amin|Mao Zedong|Lenin|Ted Kaczynski|Charles Manson|Osama", re.I)
BLOCK = re.compile(r"\b(Disney|Voices|International|Studios?|Pictures|Entertainment|franchise|series|universe|Super Mario|Bros|music|staff|Eaters?|Koopalings|Bowsette|Springfield|Beer|Mart|Show|D.oh|Krusty Krab|Krabby|Bikini Bottom|Chum Bucket|Episodes?|Season|Hogwarts|Ministry|Quidditch|Galaxy|Death Star|Millennium Falcon|Lightsabers?|Kingdom|Order of|House of|Template|Category|Fox McCloud|Falco|Wolf O.Donnell|Enderman|Star Fox|house|Tavern|Terrace|Bar|Restaurant|School|Plant|microphone|multimedia|phonograph|beatboxing|idiophone|membranophone|aerophone|chordophone|electrophone|Mixing|Vocaloid|String|Stellantis|Groupe|colorfulness|monochrome|Clothing|Weapons?|Feminism|Translation|Footwear|Undergarment|Seat|Street furniture|January|February|March|April|May|June|July|August|September|October|November|December)\b", re.I)  # companies and franchises, not answers
CATS.pop("cheese2"); CATS.pop("element")

last = [0.0]
def get(params):
    url = API + urllib.parse.urlencode({**params, "format": "json", "maxlag": 5})
    for attempt in range(8):
        wait = 1.3 - (time.time() - last[0])
        if wait > 0: time.sleep(wait)
        last[0] = time.time()
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                j = json.load(r)
            if "error" in j and j["error"].get("code") == "maxlag": time.sleep(10); continue
            return j
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:
                ra = e.headers.get("Retry-After"); time.sleep(min(120, int(ra) if ra and ra.isdigit() else 20 * (attempt + 1))); continue
            raise
        except Exception:
            time.sleep(5 * (attempt + 1))
    raise RuntimeError("Wikidata didn't answer: " + url)

def query(q, lang):
    """One search: every matching item (up to 500, best linked first) with its name, nicknames and Wikipedia count."""
    out, cont = {}, {}
    while True:
        j = get({"action": "query", "generator": "search", "gsrsearch": q, "gsrlimit": 500, "gsrsort": "incoming_links_desc",
                 "prop": "entityterms|pageprops", "wbetterms": "label|alias", "wbetlanguage": lang, "ppprop": "wb-sitelinks", **cont})
        for pg in j.get("query", {}).get("pages", {}).values():
            t = pg.get("entityterms", {}); o = out.setdefault(pg["title"], {"lab": None, "al": [], "sl": 0})
            o["lab"] = o["lab"] or (t.get("label") or [None])[0]; o["al"] += t.get("alias", [])
            o["sl"] = max(o["sl"], int(pg.get("pageprops", {}).get("wb-sitelinks", 0)))
        if "continue" not in j or "gsroffset" in j["continue"]: return out  # props done; stop at 500 items
        cont = j["continue"]

def fetch(only=None):
    os.makedirs(CACHE, exist_ok=True)
    for cid, (qs, mn, kind) in CATS.items():
        if only and cid not in only: continue
        f = os.path.join(CACHE, cid + ".json")
        if os.path.exists(f) or not qs: continue
        ents = {}
        try:
            res = [(query(q, "en"), query(q, "it")) for q in qs]
        except RuntimeError as e:
            print(f"{cid}: skipped for now ({e})", flush=True); continue
        for en, it in res:
            for qid, e in en.items():
                if qid in ents: continue
                ents[qid] = {"en": e["lab"], "it": (it.get(qid) or {}).get("lab"), "al": e["al"][:6], "sl": e["sl"]}
        with open(f, "w") as fh: json.dump(ents, fh)
        print(f"{cid}: {len(ents)} items", flush=True)

# ---------- dariusk/corpora ----------
RAW = "https://raw.githubusercontent.com/dariusk/corpora/master/data/"
def _l(key, f=None): return lambda d: [f(x) if f else x for x in d[key]]
CORPORA = {  # category id: [(file, how to get the names)]
    "cheese": [("foods/curds", _l("curds"))],
    "dogbreed": [("animals/dogs", _l("dogs"))],
    "catbreed": [("animals/cats", _l("cats"))],
    "animal": [("animals/common", _l("animals"))],
    "dino": [("animals/dinosaurs", _l("dinosaurs"))],
    "bird": [("animals/birds_north_america", lambda d: [m for fam in d["birds"] for m in fam["members"]])],
    "sea": [("foods/fish", _l("fish")), ("foods/shellfish", _l("fish"))],
    "fishfood": [("foods/fish", _l("fish"))],
    "pokemon": [("games/pokemon", _l("pokemon", lambda x: x["name"]))],
    "boardgame": [("games/board_games", _l("games"))],
    "uscity": [("geography/us_cities", _l("cities", lambda x: x["city"]))],
    "sport": [("sports/sports", _l("sports"))],
    "genre": [("music/genres", _l("genres"))],
    "job": [("humans/occupations", _l("occupations"))],
    "scientist": [("humans/scientists", _l("scientists"))],
    "vegetable": [("foods/vegetables", _l("vegetables"))],
    "fruit": [("foods/fruits", _l("fruits"))],
    "pizzatop": [("foods/pizzaToppings", _l("pizzaToppings"))],
    "bread": [("foods/breads_and_pastries", lambda d: d["breads"] + d["pastries"])],
    "sandwich": [("foods/sandwiches", _l("sandwiches", lambda x: x["name"]))],
    "spice": [("foods/herbs_n_spices", lambda d: d["herbs"] + d["spices"])],
    "sauce": [("foods/condiments", _l("condiments"))],
    "drink": [("foods/iba_cocktails", _l("cocktails"))],
    "flower": [("plants/flowers", _l("flowers"))],
    "gem": [("materials/gemstones", _l("gemstones"))],
    "instrument": [("music/instruments", _l("instruments"))],
    "clothing": [("objects/clothing", _l("clothes"))],
    "kitchen": [("technology/appliances", _l("appliances"))],
    "godroman": [("mythology/greek_gods", _l("greek_gods")), ("mythology/roman_deities", _l("roman_deities"))],
    "mythical": [("mythology/greek_monsters", _l("greek_monsters"))],
    "teamnfl": [("sports/nfl_teams", _l("nfl_teams", lambda x: x["name"]))],
    "teamnba": [("sports/nba_teams", _l("nba_teams", lambda x: x["name"]))],
    "car": [("corporations/cars", _l("cars"))],
}
def corpora():
    d = os.path.join(CACHE, "corpora"); os.makedirs(d, exist_ok=True)
    for f in sorted({f for v in CORPORA.values() for f, _ in v}):
        out = os.path.join(d, f.replace("/", "_") + ".json")
        if os.path.exists(out): continue
        with urllib.request.urlopen(urllib.request.Request(RAW + f + ".json", headers=UA), timeout=60) as r: open(out, "wb").write(r.read())
        print("got", f, flush=True); time.sleep(.3)

def corpora_names(cid):
    names = []
    for f, how in CORPORA.get(cid, []):
        p = os.path.join(CACHE, "corpora", f.replace("/", "_") + ".json")
        if os.path.exists(p): names += [str(x) for x in how(json.load(open(p, encoding="utf8")))]
    return names

# ---------- merge ----------
def norm(s):  # same as the game
    s = unicodedata.normalize("NFD", str(s or "")); s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    s = s.replace("&", " and "); s = re.sub(r"\bst\b\.?", "saint", s); s = re.sub(r"\bmt\b\.?", "mount", s).strip()
    s = re.sub(r"^(the|a|an)\s+", "", s); return re.sub(r"[^a-z0-9]", "", s)

MARK = "# more answers from open data (Wikidata, dariusk/corpora; CC0), most known first"
BIN = re.compile(r"^[A-Z][a-z]+ [a-z]+(us|um|a|is|ae|ii|i|o|ensis|oides|ix|ex|es|on)( [a-z]+)?( L\.)?$")  # Latin species name, like "Allium sativum"
JUNK = re.compile(r"[;/|#{}<>\[\]=_]|^Q\d+$|\b(list of|category:|template:|disambiguation)\b", re.I)
SUFFIX = re.compile(r"\s+(PDO|PGI|DOP|IGP|TSG|STG)$")
CORP = re.compile(r"\s+(Motor Company|Motor Corporation|Motor Co\.?|Motor Cars|Automobiles|Automobili|Group|AG|S\.p\.A\.|SpA|Company|Corporation)$")
TEAM = re.compile(r"^(SSC|SS|AC|AS|US|ACF|FC|SSD|ASD|ACR|UC|U\.C\.|A\.C\.|S\.S\.|A\.S\.|U\.S\.|F\.C\.|S\.C\.)\s+|\s+(FC|F\.C\.|BC|SC|S\.C\.|Calcio|Football Club|\d{4})$")
NOUN = re.compile(r"\s+(cheese|cat|dog|language|river|lake|island)$", re.I)

GENERIC = re.compile(r"^(Italian|French|British|Spanish|German|Swiss|Dutch|Greek|American|English|Irish|Japanese|Chinese|Indian|Mexican|Turkish|Polish|Portuguese|Russian|Korean|Thai|Austrian|Belgian|Danish|Swedish|Norwegian|fresh|raw|industrial|farmstead|sheep|cow'?s?|goat|dairy|stuffed|egg|durum|frozen|Christmas|cold|traditional|regional|homemade|processed|aged|soft|hard|semi.?hard|semi.?soft|brined|dried|instant|filled|mixed|domestic|wild|extinct|fictional|type of|types of|cuisine of|.*-milk|.*-shaped|.*-like)\\b", re.I)
def clean(s, kind):
    if not s: return None
    if " " in s.strip() and GENERIC.match(s.strip()): return None
    if re.search(r"\b(products?|dish(es)?|cuisine|breeds?|group|family|genus|species|stub|list|variety|varieties|in .+ cuisine|fruits?|vegetables?|pasta|desserts?|foods?|sweets|confectionery|drinks?|beverages?|sauces|soups|breads|cookies|biscuits|instruments?|vehicles?|games|sports|genres?|tools|languages|people|characters?)$", s, re.I): return None
    if re.search(r"\b(subsp|var|cv|Ltd|Inc|Co|GmbH|S\.p\.A|restaurant|pizzeria|trattoria|osteria|company|brand)\b|,", s, re.I): return None
    s = re.sub(r"\s*\([^)]*\)", "", s).strip()
    if JUNK.search(s) or len(s) < 2 or len(s) > 38: return None
    if BIN.match(s) or re.match(r"^[A-Z][a-z]+(us|um) [a-z]+$", s): return None
    if not re.search(r"[A-Za-z]", s): return None
    return s[0].upper() + s[1:]

def merge():
    txt = open(BANK, encoding="utf8").read()
    lines = txt.split("\n"); out = []; i = 0; added = {}
    while i < len(lines):
        line = lines[i]; out.append(line)
        m = re.match(r"^#([a-z0-9_]+)\|", line.strip())
        if not m or (m.group(1) not in CATS and m.group(1) not in CORPORA): i += 1; continue
        cid = m.group(1); qs, mn, kind = CATS.get(cid, ([], 0, "thing"))
        f = os.path.join(CACHE, cid + ".json")
        # copy this category's existing answer lines
        j = i + 1; body = []
        while j < len(lines) and lines[j].strip() and not lines[j].lstrip().startswith("#"): body.append(lines[j]); j += 1
        out += body
        # drop an earlier Wikidata block so merging twice doesn't double up
        if j < len(lines) and lines[j].strip() == MARK: j += 2
        if True:
            have = set()
            for b in body:
                for part in b.split(";"):
                    for a in part.split("/"):
                        k = norm(a)
                        if k: have.add(k)
            if cid == "worldcity":  # "a city outside the US": treat every US city as already taken
                us = os.path.join(CACHE, "uscity.json")
                for n in corpora_names("uscity") + ([x["en"] for x in json.load(open(us)).values() if x["en"]] if os.path.exists(us) else []):
                    have.add(norm(n))
            ents = sorted(json.load(open(f)).values(), key=lambda e: -e["sl"]) if os.path.exists(f) and cid in CATS else []
            ents += [{"en": n, "it": None, "al": [], "sl": 10**6} for n in corpora_names(cid)]
            new = []
            for e in ents:
                if e["sl"] < mn: continue
                e["en"] = CORP.sub("", e["en"] or "")
                for _ in range(3): e["en"] = TEAM.sub("", e["en"])
                d = clean(SUFFIX.sub("", e["en"]), kind)
                if not d and kind == "species":  # a Latin label: use its English nickname instead, if it has one
                    d = next((c for c in (clean(SUFFIX.sub("", a), kind) for a in e.get("al", [])) if c), None)
                if not d or BLOCK.search(d) or BAD.search(" ".join(filter(None, [e["en"], d] + e.get("al", [])))): continue
                al = [d]
                short = NOUN.sub("", d) if (e["en"] or "")[:1].isupper() else d  # "Roquefort cheese" -> "Roquefort", but not "fresh cheese" -> "Fresh"
                for x in [e["en"], short if short != d and len(short) >= 4 else None, e.get("it")] + e.get("al", [])[:3]:
                    c = clean(SUFFIX.sub("", x or ""), kind)
                    if c and c not in al and len(norm(c)) >= 3: al.append(c)
                ks = [norm(a) for a in al]
                if not ks[0] or any(k in have for k in ks[:2]): continue
                if kind == "person" and any(norm(w) in have for w in re.split(r"[\s-]+", d) if len(norm(w)) >= 3): continue  # "Homer Simpson" when "Homer" is listed  # already on the list (maybe as "Persian" for "Persian cat")
                al = [a for a, k in zip(al, ks) if k and k not in have]
                if not al: continue
                for a in al: have.add(norm(a))
                new.append("/".join(a.replace(";", ",").replace("/", "-") for a in al))
            if new:
                out += [MARK, ";".join(new)]; added[cid] = len(new)
        i = j
    open(BANK, "w", encoding="utf8").write("\n".join(out))
    print("added:", sum(added.values()), added)

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "fetch": fetch(set(sys.argv[2:]) or None)
    elif cmd == "corpora": corpora()
    elif cmd == "merge": merge()
    else: print(__doc__)
