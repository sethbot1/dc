"""Turns the harvested open data and the hand-written lists into ../data/*.txt and ../data/prompts.json.
Usage: python build.py <folder with raw/, alias.json, pv.json, props_*.json, vlabels.json, words2.json>"""
import json,re,sys,os,glob,math,unicodedata,collections
src=sys.argv[1];here=os.path.dirname(os.path.abspath(__file__));out=os.path.join(here,'..','data');os.makedirs(out,exist_ok=True)
J=lambda f,d=None:json.load(open(os.path.join(src,f),encoding='utf8')) if os.path.exists(os.path.join(src,f)) else d
RAW={os.path.basename(f)[:-5]:json.load(open(f,encoding='utf8')) for f in glob.glob(src+('/raw2' if os.path.isdir(src+'/raw2') else '/raw')+'/*.json')}
for f in glob.glob(src+'/raw3/*.json'): # names the first pass missed (see README)
    d=RAW.setdefault(os.path.basename(f)[:-5],{})
    for a,b in json.load(open(f,encoding='utf8')).items():d.setdefault(a,b)
AL=J('alias.json',{});PV=J('pv.json',{});VL=J('vlabels.json',{});W=J('words2.json',{})
CRIC=J('cric.json',{}) # who has played cricket for which country, from Wikipedia's pages
for a,t in CRIC.get('titles',{}).items():RAW.setdefault('cricketer',{}).setdefault(a,[t,3,''])
SAME={'Q42406':['Q21','Q145'],'Q170072':['Q55'],'Q844930':['Q41'],'Q11772':['Q41'],'Q1747689':['Q38'],'Q172579':['Q38'],'Q43287':['Q183'],'Q41304':['Q183'],'Q7318':['Q183'],'Q34266':['Q159'],'Q713750':['Q183'],'Q174193':['Q145'],'Q161885':['Q145'],'Q179876':['Q21','Q145'],'Q70972':['Q142'],'Q188712':['Q17'],'Q12560':['Q43'],'Q2184':['Q159'],'Q148540':['Q38'],'Q4948':['Q38'],'Q13426199':['Q148'],'Q9903':['Q148'],'Q8733':['Q148'],'Q29999':['Q55'],'Q756617':['Q35']} # old countries count for today's one too: Rembrandt is Dutch
for a,t in {'Q21':'England','Q22':'Scotland','Q25':'Wales','Q145':'United Kingdom'}.items():VL.setdefault(a,t)
def norm(s):
    s=re.sub(r'(?<=[a-zA-Z])[+#]+',lambda m:' plus'*m[0].count('+')+' sharp'*m[0].count('#')+' ',s) # C, C++ and C# are three answers
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if not unicodedata.combining(c));s=re.sub(r"['’‘ʻ`´.]",'',s.replace('&',' and ').replace('ø','o').replace('ł','l').replace('ß','ss').replace('æ','ae').replace('ı','i'))
    return re.sub(r'^(the|a|an) (?=.)','',re.sub(r'[^a-z0-9\u0370-\uffff]+',' ',s).strip())
# fame = how much an article is read, steadied by how many languages have one
xs=[(math.log(n),math.log(PV[t]+1)) for d in RAW.values() for t,n,x in d.values() if PV.get(t)]
if len(xs)<500:xs=[(math.log(n),2+2*math.log(n)) for n in range(5,300)]
mx=sum(a for a,b in xs)/len(xs);my=sum(b for a,b in xs)/len(xs);sl=sum((a-mx)*(b-my) for a,b in xs)/sum((a-mx)**2 for a,b in xs);ic=my-sl*mx
def fame(t,n):
    e=ic+sl*math.log(max(n,.6));v=PV.get(t);return .68*math.log(v+1)+.32*e if v else e-.4
print('readership for',len(PV),'titles; fit',round(sl,2),round(ic,2))
# a plain word like "eagle": how often it turns up in print
usual=lambda w:9.4+.85*math.log(max(.02,min(W.get(x,[.05])[0] for x in w.split())))
BADT=('MediaWiki:','Draft:','Module:','Talk:','Book:','Template:','Portal:','Category:','Wikipedia:','List of','Lists of','Help:','File:','User:','Index of','Outline of','History of')
RUDE=re.compile(r'\b(porn\w*|sex\w*|fuck\w*|shit\w*|cunt\w*|penis\w*|vagin\w*|nigg\w*|fagg?ot\w*|rape\w*|rapist\w*|masturbat\w*|hentai|erotic\w*|orgasm\w*|dildo\w*|whore\w*|slut\w*|bdsm|incest\w*|pedophil\w*|paedophil\w*|genital\w*|clitor\w*|testic\w*|scrot\w*|semen|ejaculat\w*|anal|anus|nude|nazi\w*|hitler)\b',re.I)
# key: (what the prompt says, pack, level 1 easy..3 hard, options) ; h=people (surname is enough) x=drop these words for a short name d=also accept the family name ("eagle") m=merge lists
C={}
def c(k,t,p,l,**o):C[k]=(t,p,l,o)
c('city','a city anywhere in the world','geo',1,m=['city_*','capital','ucity'],top=16000)
c('capital','a capital city','geo',1)
c('river','a river','geo',1,x=r' River$|^River ');c('lake','a lake','geo',2,x=r'^Lake | Lake$');c('mountain','a mountain','geo',2,x=r'^(Mount|Mt\.?) | Mountain$',m=['volcano']);c('volcano','a volcano','geo',2,x=r'^(Mount|Mt\.?) | [Vv]olcano$')
c('range','a mountain range','geo',3,x=r' (Mountains|Mountain Range|Range)$');c('island','an island','geo',1,x=r' Island$| Islands$|^Isle of ');c('desert','a desert','geo',2,x=r' Desert$');c('park','a national park','geo',2,x=r' National Park( and Preserve)?$')
c('language','a language','geo',1,x=r' language$| \(language\)$');c('currency','a currency, past or present','geo',2);c('bridge','a famous bridge','geo',3,x=r' Bridge$');c('castle','a castle','geo',3,x=r' Castle$|^Schloss |^Château de |^Burg ');c('airport','an airport','geo',3,x=r' (International )?Airport$');c('museum','a museum or historic site','geo',2,x=r' Museum$');c('university','a university','geo',2,x=r'^University of | University$')
c('skyscraper','a skyscraper','geo',2,x=r' (Tower|Building)$');c('waterfall','a waterfall','geo',3,x=r' (Falls|Waterfall|Waterfalls)$');c('sea','a sea or ocean','geo',2,x=r' (Sea|Ocean)$|^Sea of ');c('heritage','a World Heritage Site','geo',2);c('stadium','a stadium','sports',2,x=r' Stadium$');c('themepark','a theme park','geo',2);c('metro','a subway or metro system','geo',3,x=r' (Metro|Subway|Underground|metro)$')
c('usstate','a U.S. state','geo',1);c('ucity','a town or city in the United States','geo',1,top=9400,m=['city_usa','city_wQ13218391','city_wQ110071194','city_wQ21518270']);c('bay','a bay or gulf','geo',3,x=r' (Bay|Gulf)$|^(Bay|Gulf) of ');c('strait','a strait or channel','geo',3,x=r' (Strait|Channel)$|^Strait of ');c('canal','a canal','geo',3,x=r' Canal$');c('cave','a cave','geo',3,x=r' (Cave|Caves|Cavern|Caverns)$');c('lighthouse','a lighthouse','geo',3,x=r' (Light|Lighthouse)$');c('zoo','a zoo or aquarium','geo',3,x=r' Zoo$');c('cathedral','a cathedral or great church','geo',3,x=r' Cathedral$');c('tower','a famous tower','geo',2);c('palace','a palace','geo',2,x=r' Palace$|^Palace of ');c('peninsula','a peninsula','geo',3,x=r' Peninsula$')
c('bird','a bird','nature',1,d=1);c('mammal','a mammal','nature',1,d=1);c('reptile','a reptile','nature',1,d=1,no=['bird'],add='crocodile,snake,lizard,turtle,tortoise,alligator,gecko,iguana,chameleon,cobra,python,viper,rattlesnake,skink,terrapin');c('amphibian','a frog, toad, newt or other amphibian','nature',2,d=1);c('fish','a kind of fish','nature',1,d=1,m=['shark'],add='salmon,tuna,cod,trout,shark,goldfish,clownfish,swordfish,seahorse,eel,carp,haddock,mackerel,herring,sardine,anchovy,piranha,stingray,catfish,bass,pike,halibut,sole,plaice');c('shark','a shark or ray','nature',2,d=1)
0;c('butterfly','a butterfly or moth','nature',2,d=1);c('spider','a spider, scorpion or other arachnid','nature',2,d=1,add='tarantula,scorpion,tick,mite,harvestman,black widow,house spider,wolf spider,jumping spider');c('crustacean','a crab, shrimp or other crustacean','nature',2,d=1);c('mollusc','a snail, squid, clam or other mollusc','nature',2,d=1)
c('dino','a dinosaur','nature',1,no=['bird'],keeplatin=1);c('primate','a monkey, ape or other primate','nature',2,d=1);c('carnivoran','a cat, dog, bear, seal or other meat-eating mammal','nature',2,d=1);c('snake','a snake','nature',2,d=1);c('turtle','a turtle or tortoise','nature',2,d=1);c('flower','a plant, flower or tree','nature',1,d=1,add='rose,tulip,daisy,sunflower,lily,oak,pine,maple,birch,orchid,daffodil,cactus,bamboo,ivy,grass,willow,palm tree,cherry blossom,fern,violet,poppy,lavender,dandelion');c('fungus','a mushroom or fungus','nature',2,d=1)
c('dog','a dog breed','nature',1,d=1,x=r' [Dd]og$| \(dog\)$');c('cat','a cat breed','nature',2,x=r' [Cc]at$');c('horse','a horse or pony breed','nature',2,x=r' ([Hh]orse|[Pp]ony)$')
c('mineral','a mineral','science',2,m=['gem']);c('gem','a gemstone','science',1);c('element','a chemical element','science',1,m=[]);c('constellation','a constellation','science',2,x=r' \(constellation\)$');c('moon','a moon of any planet','science',2);c('star','a star','science',2);c('spacecraft','a spacecraft, probe or satellite','science',2);c('disease','a disease or illness','science',1);c('medicine','a medicine or drug','science',2);c('bone','a bone','science',2,x=r' bone$');c('muscle','a muscle','science',2,x=r' muscle$');c('phobia','a phobia','science',2);c('unit','a unit of measurement','science',1);c('fabric','a fabric or textile','everyday',2);c('shape','a shape','science',2,m=[])
c('dish','a dish from anywhere in the world','food',1,m=['soup','dessert','sandwich','pasta','sausage','cake','sauce','bread']);0;c('pasta','a pasta shape or dish','food',2);0;c('softdrink','a soft drink','food',1);0;0;c('dessert','a dessert or sweet treat','food',1,m=['cake']);c('spice','a herb or spice','food',1);0;c('restaurant','a restaurant chain','food',1);c('grape',"a grape variety",'food',3)
c('film','a movie','screen',1,m=['animfilm']);c('animfilm','an animated movie','screen',1);c('tv','a TV show','screen',1,m=['sitcom','animtv','miniseries','cartoon2']);c('sitcom','a sitcom','screen',1);c('animtv','a cartoon or animated series','screen',1,m=['cartoon2']);c('anime','an anime or manga','screen',2);c('miniseries','a miniseries','screen',3);c('director','a film director','screen',2,h=1);c('actor','an actor or actress','screen',1,h=1,m=['filmactor']);c('charanim','an animated character','screen',1);c('oscarwin','a winner of an acting Oscar','screen',2,h=1);c('bestpic','a Best Picture winner at the Oscars','screen',2);c('youtuber','a YouTuber','screen',1,h=1);c('comedian','a comedian','people',1,h=1);c('fictional','a fictional character','screen',1,m=['charanim','comics','hero','charvg','charmarvel','chardc','charhp','charlotr','chargot']);c('hero','a superhero','screen',1);c('comics','a comic book character, hero or villain','screen',1,m=['hero','hero2']);c('charmarvel','a Marvel character','screen',1,m=['marvel2']);c('charlotr',"a character or place from Tolkien's books",'screen',2);c('charhp','something or someone from Harry Potter','screen',1);c('tvchannel','a TV channel','screen',2)
c('singer','a singer','music',1,h=1);c('rapper','a rapper','music',1,h=1);c('band','a band or music group','music',1);c('album','an album','music',1);c('single','a song','music',1,x=r' \(.*song\)$');c('composer','a composer','music',2,h=1);c('guitarist','a guitarist','music',2,h=1);c('drummer','a drummer','music',3,h=1);c('dj','a DJ','music',2,h=1);c('instrument','a musical instrument','music',1);c('genre','a music genre','music',1,x=r' music$');c('dance','a dance','music',2,x=r' [Dd]ance$');c('musical','a stage musical','music',2,m=['musical2']);c('opera','an opera','music',3,m=['opera2']);c('festival','a music festival','music',2,x=r' Festival$')
c('videogame','a video game','games',1,m=['gameseries']);c('gameseries','a video game series','games',1);c('console','a game console','games',1);c('boardgame','a board game','games',1);c('cardgame','a card game','games',2);c('pokemon','a Pokémon','games',1,m=['pokemon2']);c('charvg','a video game character','games',1);c('toy','a toy','games',1)
c('book','a book, play or poem','culture',1,m=['novel','fairytale']);c('novel','a novel','culture',1);c('writer','a writer','culture',1,h=1,m=['novelist','poet']);c('poet','a poet','culture',2,h=1);c('fairytale','a fairy tale','culture',2);c('painting','a painting','culture',2);c('painter','a painter','culture',1,h=1);c('sculpture','a statue or sculpture','culture',2);c('god','a god or goddess from any religion','culture',1);c('greek','a figure from Greek mythology','culture',1);c('norse','a figure from Norse mythology','culture',2);c('myth','a mythical creature','culture',1);c('architect','an architect','culture',3,h=1);c('battle','a battle','culture',2,x=r'^(First |Second )?Battle of (the )?');c('war','a war','culture',1);c('empire','an empire or kingdom from history','culture',2,m=['empire2']);c('religion','a religion or belief','culture',2);c('holiday','a holiday or special day','culture',1);c('newspaper','a newspaper','culture',2);c('magazine','a magazine','culture',2)
c('model','a fashion model','people',2,h=1);c('chef','a chef','people',2,h=1);c('philosopher','a philosopher','people',1,h=1);c('mathematician','a mathematician','people',2,h=1);c('physicist','a physicist','people',1,h=1);c('chemist','a chemist','people',2,h=1);c('inventor','an inventor','people',1,h=1);c('explorer','an explorer','people',1,h=1);c('astronaut','an astronaut or cosmonaut','people',2,h=1);c('activist','an activist','people',2,h=1);c('monarch','a king, queen or emperor','people',1);c('president','a U.S. president','people',1,h=1);c('primemin','a British prime minister','people',2,h=1);c('pope','a pope','people',2,x=r'^(Pope|Antipope) ');c('nobel','a Nobel Prize winner','people',1,h=1);c('saint','a saint','people',2,x=r'^Saint ');c('politician','a politician or world leader','people',1,h=1)
c('footballer','a soccer player','sports',1,h=1);c('basketballer','a basketball player','sports',1,h=1);c('tennis','a tennis player','sports',1,h=1);c('f1','a Formula One driver','sports',2,h=1);c('boxer','a boxer','sports',2,h=1);c('golfer','a golfer','sports',2,h=1);c('nfl','an American football player','sports',1,h=1);c('baseballer','a baseball player','sports',2,h=1);c('hockey','an ice hockey player','sports',2,h=1);c('cricketer','a cricketer','sports',2,h=1);c('wrestler','a pro wrestler','sports',1,h=1);c('swimmer','an Olympic-level swimmer','sports',3,h=1);c('runner','a track and field athlete','sports',2,h=1);c('chess','a chess player','sports',2,h=1);c('skater','a figure skater','sports',3,h=1);c('club','a soccer club','sports',1,x=r' (F\.?C\.?|A\.?F\.?C\.?|CF|SC)$|^(FC|AC|AS|SV|SC|CF|CD|RCD|SK|FK|US|UC|VfB|VfL|RC|AFC) ')
c('carbrand','a car or motorcycle maker','brands',1);c('car','a car model','brands',1,m=['car2','car3']);c('motorbike','a motorcycle model','brands',3);c('company','a company','brands',1,m=['company2','company3','restaurant','carbrand','airline','bank','fashion']);c('airline','an airline','brands',1);c('bank','a bank','brands',2);0;c('progl','a programming language','brands',2,hand='progls');c('website','a website','brands',1);c('app','a mobile app','brands',1);c('software','a piece of software','brands',1,m=['app']);c('font','a typeface or font','brands',2);c('phone','a smartphone model','brands',1,m=['phone2']);c('aircraft','an aircraft','brands',2);c('ship','a famous ship','brands',2);c('tank','a tank (the army kind)','brands',3,m=['tank2'])
c('profession','a job or profession','everyday',1);c('tool','a tool','everyday',1);c('furniture','a piece of furniture','everyday',1);c('hat','a hat or headwear','everyday',2);0;c('clothing','a piece of clothing','everyday',1);c('vehicle','a vehicle or way to get around','everyday',1);c('color','a color','everyday',1);c('weapon','a weapon','culture',2);c('hairstyle','a hairstyle','everyday',2)
# types of things: the hand-written list says what's obvious, the open data adds the long tail
for k,t,p,l,hand,src_ in [('instrument','a musical instrument','music',1,'instrument',['t_instrument']),('weapon','a weapon','culture',1,'weapon',['t_weapon','t_sword']),('vehicle','a vehicle or way to get around','everyday',1,'vehicle',['t_vehicle']),('furniture','a piece of furniture','everyday',1,'furniture',['t_furniture']),('toy','a toy','games',1,'toy',['t_toy']),('tool','a tool','everyday',1,'tool',['t_tool']),('color','a color','everyday',1,'color',[]),('spice','a herb or spice','food',1,'spice',['t_spice','spice']),('fabric','a fabric','everyday',2,'fabric',['t_fabric']),('softdrink','a soft drink','food',1,'soda',['softdrink']),('console','a game console','games',1,'consoles',['t_console']),('cheese','a cheese','food',1,'cheeses',['cheese']),('bread','a kind of bread','food',1,'breads',['bread']),('sauce','a sauce, dip or condiment','food',1,'sauces',['sauce']),('dessert','a dessert or sweet treat','food',1,'desserts',['dessert','cake']),('insect','an insect','nature',1,'insects',['butterfly']),('soup','a soup or stew','food',1,'soups',['soup']),('fashion','a clothing, shoe or fashion brand','brands',1,'fashion',['fashion']),('shoe','a kind of shoe or footwear','everyday',1,'shoes',['shoe']),('unit','a unit of measurement','science',1,'unit',[]),('pasta','a pasta shape','food',1,'pasta',['t_pasta','pasta']),('dance','a dance','music',1,'dance',['t_dance','dance']),('clothing','something you wear','everyday',1,'clothes',['t_clothing','t_hat','t_shoe']),('profession','a job','everyday',1,'jobs',['t_profession','profession']),('shape','a 2D or 3D shape','science',1,'shapes',[]),('veg','a vegetable','food',1,'veg2',['t_veg']),('fruit','a fruit','food',1,'fruit2',['t_fruit']),('sport','a sport','sports',1,'sports2',['t_sport','t_martial']),('animal','an animal','nature',1,'animals',['dino','mammal','bird','reptile','amphibian','fish','shark','insect_all','spider','mollusc','crustacean','dino'])]:
    c(k,t,p,l,hand=hand,raw=src_,**({'d':1} if k in('animal','insect') else {'x':r' ([Cc]heese|[Bb]read|[Ss]auce|[Ss]oup)$'} if k in('cheese','bread','sauce','soup') else {}))
for k in ('hat','shoe','bone','muscle','phobia','medicine','bread','soup','dessert','sauce','sausage','cheese','gem','disease','aircraft'):
    if k in C:C[k][3]['m']=C[k][3].get('m',[])+['t_'+k]
C['dish'][3]['m']+=['t_'+x for x in 'dish soup dessert sandwich pasta sausage cake sauce bread'.split()]
c('martial','a martial art or fighting style','sports',2,m=['t_martial'])
HAND={}
UP={x.lower():x for x in ['H&M','ASOS','UGG','DKNY','BAPE','DC Shoes','CP Company','COS','PSP','NES','SNES','MSX','ROG Ally','RC Cola','PlayStation','PlayStation 2','PlayStation 3','PlayStation 4','PlayStation 5','PlayStation Classic','GameCube','ColecoVision','TurboGrafx-16','ZX Spectrum','PS Vita','BBC Micro','TK Maxx','L&P','A&W','IBC','NOS','V8','BodyArmor','LaCroix','AriZona','Mk2','2DS','3DS','DSi','Wii U','Philips CD-i','PC-FX','SG-1000','NES Classic','FM Towns Marty','R. White\'s','J.Crew','McDonald\'s','iPhone','iPad','TV','ATM','DVD','CD','USB stick','MDF','Hollandaise','XO sauce','BBQ','IKEA sign','NASA logo','BMW logo','QR code','X logo','T-shirt','Uno card','UNO']}
for fn in ('lists1.txt','lists2.txt','lists3.txt','lists4.txt','lists5.txt','lists6.txt','lists7.txt','lists8.txt','lists9.txt'):
    L=open(os.path.join(here,fn),encoding='utf8').read().splitlines()
    for a,b in zip(L[0::2],L[1::2]):
        k,t,pk=a[1:].split('|');R=[];seen=set()
        for it in b.split(','):
            v=[x.strip() for x in it.split('/') if x.strip()]
            if not v or norm(v[0]) in seen or RUDE.search(it) or v[0] in('condom','handcuffs','jockstrap','bong water'):continue
            seen.add(norm(v[0]));cap=lambda z:' '.join(w if w in('and','the','of') and i else w[:1].upper()+w[1:] for i,w in enumerate(z.split())) if k.startswith('country') or k in('fashion','consoles','soda','hobbygame') else z[0].upper()+z[1:]
            R.append((UP.get(v[0],cap(v[0])),v[1:]))
        HAND[k]=(t,pk,R)
USED=set()
# which country well-known dishes belong to, and names that are no dish at all (the line that starts with -)
ORIGIN={};NODISH=set()
for z in open(os.path.join(here,'origin.txt'),encoding='utf8').read().splitlines():
    a,b=z.split(': ',1);v=[[y.strip() for y in x.split('/')] for x in b.split(',')]
    if a=='-':NODISH={norm(x[0]) for x in v}
    else:ORIGIN[a]=v
C['dish'][3]['hand']='dishes'
have={norm(z) for nm,al in HAND['dishes'][2] for z in [nm]+al}
for L in ORIGIN.values():
    for x in L:
        if not any(norm(y) in have for y in x):HAND['dishes'][2].append((x[0][:1].upper()+x[0][1:],x[1:]));have|={norm(y) for y in x}
# "Name a ___" made from links between answers: list, property, text with {} for the other end, most groups to keep, fewest answers
G=[('film','P161','a movie with {} in it',130,14,1),('film','P57','a movie directed by {}',60,12,1),('film','P577','a movie from {}',62,60,1),('film','P136','{} movie',26,60,2),('film','P272','a movie made by {}',22,40,2),('tv','P449','a TV show first shown on {}',24,30,2),('tv','P136','{} TV show',18,30,2),('animtv','P449','a cartoon first shown on {}',7,12,2),('anime','P136','{} anime or manga',12,30,3),
('album','P175','an album by {}',70,9,2),('single','P175','a song by {}',150,12,1),('single','P577','a hit song from {}',50,60,2),('album','P577','an album from {}',40,60,2),('band','P136','{} band',20,50,2),('band','P495','a band from {}',16,20,2),
('videogame','P178','a video game developed by {}',26,15,2),('videogame','P400','a video game you can play on {}',34,40,1),('videogame','P136','{} video game',24,40,2),('videogame','P179','a game in the {} series',30,10,2),('videogame','P577','a video game from {}',34,40,2),('book','P50','a book, play or poem by {}',45,12,2),('book','P136','{} book',12,40,3),('car','P176','a {} model',34,14,2),('aircraft','P176','an aircraft made by {}',12,14,3),('phone','P176','a phone made by {}',6,10,2),
('footballer','P54','a soccer player who has played for {}',50,40,2),('footballer','P27','a soccer player from {}',26,40,2),('basketballer','P54','a basketball player who has played for the {}',30,30,2),('nfl','P54','an American football player who has played for the {}',32,20,2),('baseballer','P54','a baseball player who has played for the {}',30,20,3),('hockey','P54','an ice hockey player who has played for the {}',30,30,3),('tennis','P27','a tennis player from {}',14,14,3),('f1','P27','a Formula One driver from {}',10,12,3),('cricketer','P27','a cricketer from {}',14,20,3),('club','P17','a soccer club from {}',18,16,2),('boxer','P27','a boxer from {}',8,20,3),('wrestler','P27','a wrestler from {}',7,20,3),
('actor','P27','an actor or actress from {}',24,30,1),('singer','P27','a singer from {}',22,30,2),('rapper','P27','a rapper from {}',7,14,3),('comedian','P27','a comedian from {}',8,20,2),('model','P27','a model from {}',10,15,3),('writer','P27','a writer from {}',20,30,2),('painter','P27','a painter from {}',12,20,3),('philosopher','P27','a philosopher from {}',10,20,3),('composer','P27','a composer from {}',10,20,3),('youtuber','P27','a YouTuber from {}',5,12,2),('nobel','P166','a winner of the {}',7,30,2),('painting','P170','a painting by {}',14,12,2),('astronaut','P27','an astronaut from {}',4,15,3),
('company','P452','a company in the {}',18,25,3),('company','P17','a company from {}',20,30,2),('river','P17','a river that runs through {}',26,25,2),('mountain','P17','a mountain in {}',22,25,2),('lake','P17','a lake in {}',14,25,3),('island','P17','an island that belongs to {}',18,20,2),('castle','P17','a castle in {}',10,25,3),('airport','P17','an airport in {}',16,20,3),('museum','P17','a museum or historic site in {}',14,40,3),('university','P17','a university in {}',14,20,2),('park','P17','a national park in {}',16,20,3),('stadium','P17','a stadium in {}',10,40,3),('heritage','P17','a World Heritage Site in {}',14,20,3),('skyscraper','P17','a skyscraper in {}',8,20,3),('dish','P495','a dish from {}',26,20,1),('cheese','P495','a cheese from {}',8,14,2),('dog','P495','a dog breed from {}',10,12,2),('moon','P397','a moon of {}',4,12,3),('comics','P1080','a comic book character from {}',3,60,2),('airline','P17','an airline from {}',6,12,3),('newspaper','P17','a newspaper from {}',6,20,3),('carbrand','P17','a car or motorcycle maker from {}',8,18,2),('ucity','P131x','',0,0,3)]
# the second harvest: more kinds of links, and four times as many of the ones above (the extra ones are for the deep end of a run)
FIRST={(g[0],g[1]):g[3] for g in G}
G=[(a,b,c_,m*4,n,l) for a,b,c_,m,n,l in G if m]+[('film','P495','a movie made in {}',45,25,2),('film','P840','a movie set in {}',90,15,2),('tv','P495','a TV show from {}',30,25,2),('tv','P577','a TV show that started in {}',50,25,2),('tv','P161','a TV show with {} in it',120,10,2),('anime','P577','an anime or manga from {}',30,15,3),
('album','P136','{} album',60,25,2),('single','P136','{} song',70,25,2),('singer','P136','a singer who does {}',60,20,2),('singer','P19','a singer born in {}',50,12,3),('rapper','P19','a rapper born in {}',14,10,3),('band','P740','a band formed in {}',45,10,3),('actor','P19','an actor or actress born in {}',70,15,3),('actor','P166','an actor or actress who won the {}',35,20,2),('guitarist','P27','a guitarist from {}',14,15,3),('drummer','P27','a drummer from {}',10,12,3),('dj','P27','a DJ from {}',14,10,3),
('videogame','P123','a video game published by {}',70,15,2),('videogame','P495','a video game made in {}',20,20,2),('boardgame','P178','a board game made by {}',20,10,3),('boardgame','P287','a board game designed by {}',20,8,3),('book','P577','a book or play from {}',70,20,2),('writer','P19','a writer born in {}',50,12,3),('writer','P136','a writer known for {}',30,15,3),('director','P27','a film director from {}',35,15,2),('director','P19','a film director born in {}',25,12,3),('poet','P27','a poet from {}',35,15,3),
('footballer','P413','a soccer player who plays as a {}',10,40,1),('footballer','P19','a soccer player born in {}',40,15,3),('basketballer','P27','a basketball player from {}',30,12,2),('basketballer','P413','a basketball player who plays as a {}',6,40,2),('nfl','P413','an American football player who plays as a {}',16,40,2),('baseballer','P413','a baseball player who plays as a {}',10,40,2),('baseballer','P27','a baseball player from {}',14,15,3),('hockey','P27','an ice hockey player from {}',20,20,2),('hockey','P413','an ice hockey player who plays as a {}',6,40,2),('golfer','P27','a golfer from {}',10,10,3),('swimmer','P27','a swimmer from {}',30,15,3),('runner','P27','a runner from {}',35,15,3),('skater','P27','a skater from {}',18,12,3),('chess','P27','a chess player from {}',30,12,3),('club','P118','a soccer club that has played in the {}',35,10,2),
('company','P159','a company based in {}',70,14,3),('restaurant','P17','a restaurant chain from {}',16,8,2),('bank','P17','a bank from {}',30,10,3),('range','P17','a mountain range in {}',35,15,3),('volcano','P17','a volcano in {}',25,12,2),('waterfall','P17','a waterfall in {}',20,10,3),('cave','P17','a cave in {}',20,10,3),('bay','P17','a bay or gulf in {}',25,10,3),('strait','P17','a strait or channel in {}',16,10,3),('canal','P17','a canal in {}',14,10,3),('peninsula','P17','a peninsula in {}',20,12,3),('palace','P17','a palace in {}',30,12,3),('cathedral','P17','a cathedral in {}',35,12,3),('tower','P17','a tower in {}',20,10,3),('lighthouse','P17','a lighthouse in {}',18,12,3),('zoo','P17','a zoo or aquarium in {}',24,8,2),('themepark','P17','a theme park in {}',22,8,2),('metro','P17','a subway or metro system in {}',14,6,3),('bridge','P17','a bridge in {}',25,12,2),
('mountain','P4552','a mountain in the {}',45,12,3),('river','P403','a river that flows into the {}',60,10,3),('island','P206','an island in the {}',40,10,2),('language','P17','a language spoken in {}',45,10,2),('currency','P17','a currency that was used in {}',25,8,3),('museum','P131','a museum or historic site in {}',45,14,3),('university','P131','a university in {}',35,8,3),('skyscraper','P131','a skyscraper in {}',35,10,2),('stadium','P131','a stadium in {}',30,8,3),
('horse','P495','a horse or pony breed from {}',14,10,3),('grape','P495','a grape variety from {}',12,12,3),('softdrink','P495','a soft drink from {}',8,10,2),('aircraft','P495','an aircraft from {}',18,20,3),('tank','P495','a tank or armored vehicle from {}',8,8,3),('ship','P17','a ship from {}',20,20,3),('ship','P137','a ship used by the {}',20,15,3),('spacecraft','P137','a spacecraft flown by {}',14,12,2),('software','P178','a program or app made by {}',30,12,2),('website','P17','a website from {}',18,15,3),('magazine','P17','a magazine from {}',25,12,2),('tvchannel','P17','a TV channel from {}',22,8,2),('festival','P17','a festival in {}',20,8,2),('holiday','P17','a holiday celebrated in {}',20,8,2),
('fictional','P1441','a character from {}',70,8,2),('fictional','P1080','a character from the world of {}',25,12,2),('charvg','P1441','a video game character from {}',30,8,2),('charanim','P1441','a cartoon character from {}',30,8,2),('battle','P361','a battle that was part of the {}',40,10,2),('battle','P17','a battle that took place in {}',20,12,3),('disease','P1995','a disease that belongs to {}',14,12,3),
('painter','P135','a painter linked to {}',20,10,3),('philosopher','P135','a philosopher linked to {}',18,10,3),('painting','P276','a painting that hangs in the {}',30,10,3),('sculpture','P17','a statue or sculpture in {}',22,12,3),('musical','P577','a musical from {}',25,15,3),('opera','P86','an opera by {}',40,8,2),('oscarwin','P27','an Oscar winner from {}',14,8,2),
('mathematician','P27','a mathematician from {}',25,12,3),('physicist','P27','a physicist from {}',25,12,2),('chemist','P27','a chemist from {}',18,12,3),('inventor','P27','an inventor from {}',18,12,2),('explorer','P27','an explorer from {}',18,12,2),('architect','P27','an architect from {}',25,10,3),('activist','P27','an activist from {}',22,10,3),('chef','P27','a chef from {}',10,8,3),('saint','P27','a saint from {}',14,8,3),('monarch','P27','a king, queen or emperor of {}',25,8,2)]
# two things at once: the noun, how each link reads, which pairs, how many to keep. ~ goes in front of the noun
MIX={'film':('movie',{'P136':'~','P577':'from {}','P495':'made in {}','P840':'set in {}','P57':'directed by {}','P161':'with {} in it','P272':'made by {}'},[('P161','P577',420),('P136','P577',260),('P136','P161',320),('P161','P161',160),('P136','P495',140),('P495','P577',120),('P840','P136',120),('P57','P161',60),('P272','P577',90)]),
'tv':('TV show',{'P136':'~','P495':'from {}','P449':'first shown on {}','P577':'that started in {}'},[('P136','P577',130),('P449','P136',110),('P449','P577',110),('P495','P136',80)]),
'single':('song',{'P136':'~','P577':'from {}','P175':'by {}'},[('P136','P577',220),('P175','P577',90)]),'album':('album',{'P136':'~','P577':'from {}','P175':'by {}'},[('P136','P577',170),('P175','P577',30)]),
'videogame':('video game',{'P136':'~','P577':'from {}','P400':'you can play on {}','P178':'developed by {}','P123':'published by {}'},[('P136','P400',220),('P136','P577',140),('P400','P577',120),('P123','P577',90),('P123','P400',90),('P123','P136',60)]),
'book':('book',{'P136':'~','P577':'from {}','P50':'by {}'},[('P136','P577',90)]),'band':('band',{'P136':'~','P495':'from {}'},[('P136','P495',130)]),'singer':('singer',{'P27':'from {}','P136':'who does {}'},[('P27','P136',170)]),'writer':('writer',{'P27':'from {}','P136':'known for {}'},[('P27','P136',60)]),
'actor':('actor or actress',{'P27':'from {}','P166':'who won the {}','P19':'born in {}'},[('P27','P166',45)]),
'footballer':('soccer player',{'P27':'from {}','P413':'who plays as a {}','P54':'who has played for {}'},[('P27','P54',260),('P54','P54',240),('P413','P27',90),('P413','P54',200)]),'basketballer':('basketball player',{'P27':'from {}','P413':'who plays as a {}','P54':'who has played for the {}'},[('P54','P54',160),('P413','P54',110)]),
'nfl':('American football player',{'P413':'who plays as a {}','P54':'who has played for the {}'},[('P54','P54',60),('P413','P54',170)]),'baseballer':('baseball player',{'P413':'who plays as a {}','P54':'who has played for the {}','P27':'from {}'},[('P54','P54',110),('P413','P54',150)]),'hockey':('ice hockey player',{'P27':'from {}','P413':'who plays as a {}','P54':'who has played for the {}'},[('P27','P54',160),('P54','P54',110),('P413','P27',30)]),
'company':('company',{'P452':'in the {}','P17':'from {}'},[('P452','P17',110)]),'car':('car model',{'P176':'made by {}'},[]),'director':('film director',{'P27':'from {}','P19':'born in {}'},[])}
PF={q:fame(t,n) for kk in('actor','filmactor','director','filmdirector') for q,(t,n,x) in RAW.get(kk,{}).items()}
RENAME={'science':'science fiction','BMW Group':'BMW','Volkswagen Group':'Volkswagen','Audi AG':'Audi','Ford Motor Company':'Ford','Mercedes-Benz Group':'Mercedes-Benz','Hyundai Motor Company':'Hyundai','AvtoVAZ':'Lada','Škoda Auto':'Škoda','Mitsubishi Motors':'Mitsubishi','Volvo Cars':'Volvo','U.C. Sampdoria':'Sampdoria','S.C. Corinthians Paulista':'Corinthians','Galatasaray S.K.':'Galatasaray','Nintendo Switch 2':'the Switch 2','Earth-616':'Marvel Comics','DC Universe':'DC Comics','Fox Broadcasting Company':'Fox','Amazon Prime Video':'Prime Video','Warner Bros. Entertainment':'Warner Bros.','United Artists Corporation':'United Artists','Jaguar Cars':'Jaguar','Suzuki Motor Corporation':'Suzuki','Aston Martin Lagonda':'Aston Martin','Apple Inc.':'Apple','Samsung Electronics':'Samsung','LG Electronics':'LG','Valve Corporation':'Valve','Microsoft Windows':'PC','arcade video game machine':'an arcade machine','Super Nintendo Entertainment System':'the Super Nintendo','Nintendo Entertainment System':'the NES','Nintendo Entertainment Analysis & Development':'Nintendo EAD','United Arab Emirates':'the United Arab Emirates','Byzantine Empire':'the Byzantine Empire','association football':'soccer','Bioware':'BioWare','CBS Television Network':'CBS','American Broadcasting Company':'ABC','Saab Group':'Saab'}
DROPN={'Warner Bros. Pictures','RatPac-Dune Entertainment','Silver Pictures','Regency Enterprises','Village Roadshow Pictures','Boeing Commercial Airplanes','Airbus Commercial Aircraft','Foxconn','Stellantis North America','Feral Interactive','Königreich Preußen','Kingdom of Prussia','KBS 2TV','SBS TV','D. W. Griffith','David Wark Griffith','youth','speculative','teen','flashback','Warner Bros. Discovery','Stellantis','sitcom','Daimler-Benz AG','Samsung Group','Catalonia national football team','FC Barcelona Atlètic','Real Madrid Castilla'}
SHORT={'amphibian':'an amphibian','carnivoran':'a meat-eating mammal','carnivora':'a meat-eating mammal','shark':'a shark or ray','bridge':'a bridge','tower':'a tower','museum':'a museum','cathedral':'a cathedral','ship':'a ship','mollusc':'a mollusc','monarch':'a king, queen or emperor','crustacean':'a crustacean','arachnid':'an arachnid','primate':'a primate','plant':'a plant','ucity':'a U.S. city or town','comics':'a comic book character','book':'a book, play or poem'}
COUNTRY={'usa':'the United States','uk':'the United Kingdom','netherlands':'the Netherlands','southafrica':'South Africa','southkorea':'South Korea','philippines':'the Philippines','newzealand':'New Zealand','czechia':'the Czech Republic','saudi':'Saudi Arabia'}
THE={'United States':'the United States','United States of America':'the United States','United Kingdom':'the United Kingdom','Netherlands':'the Netherlands','Philippines':'the Philippines','Kingdom of the Netherlands':'the Netherlands',"People's Republic of China":'China','United Kingdom of Great Britain and Ireland':None,'Russian Empire':None,'Soviet Union':'the Soviet Union','German Reich':None,'Kingdom of England':None,'Kingdom of Italy':None,'Austria-Hungary':None,'Czech Republic':'the Czech Republic','Republic of Ireland':'Ireland','Bahamas':'the Bahamas','German Empire':None,'Weimar Republic':None,'Nazi Germany':None,'Kingdom of Prussia':None,'Dutch Republic':None,'Kingdom of France':None,'Republic of Venice':None,'Austrian Empire':None,'Holy Roman Empire':None,'Ancient Rome':'ancient Rome','Classical Athens':None,'British Raj':None,'Ottoman Empire':None,'Serbia and Montenegro':None,'Socialist Federal Republic of Yugoslavia':'Yugoslavia','Kingdom of Great Britain':None,'England':'England'}
SELF=set('bird mammal reptile amphibian fish shark insect spider arachnid crustacean mollusc mollusca dinosaur primate carnivora snake turtle plant flower tree fungus dog cat horse mineral gemstone element river lake mountain island desert language currency film song album band sport food cheese pasta bread soup dessert sauce spice disease medication bone muscle phobia color weapon tool furniture toy hat shoe clothing vehicle god deity vertebrate tetrapod chordate animal predator invertebrate arthropod hexapoda flowering plant'.split())|{'flowering plant','association football club','musical instrument','musical ensemble','video game','board game','card game','action figure'}
strip=lambda t:re.sub(r' \([^)]*\)$','',t)
LINKED={'novel','animfilm','car2','company2','company3','opera2','musical2','hero2','cartoon2','novelist','filmactor','softdrink2','tank2'}
import functools
@functools.lru_cache(3)
def PROPS(s):return (J(f'p6_{s}.json') or J(f'p5_{s}.json') or J(f'props_{s}.json',[])+J(f'props2_{s}.json',[]))+J(f'p7_{s}.json',[])+(CRIC.get('links',[]) if s=='cricketer' else [])
OLDLAND=re.compile(r'^(Kingdom|Republic|Grand Duchy|Duchy|Crown|Empire|Principality|Province|Isle|Federal Republic) |(Empire|Republic|Union|Monarchy|Commonwealth|Dynasty|dynasty|Islands|Emirates|Confederation)$|^(Bahamas|Maldives|Gambia|Comoros|Seychelles|Dutch East Indies|British Raj|Papal States)$')
AN=lambda w:('an ' if w[0].lower() in 'aeio' and not re.match(r'(one|eu|uni)',w.lower()) else 'a ')+w
prompts=[];stats={};used_files=set()
def write(k,rows):
    with open(os.path.join(out,k+'.txt'),'w',encoding='utf8',newline='\n') as f:
        for n,al,g in rows:f.write('\t'.join([n,'|'.join(al),','.join(map(str,g))]).rstrip('\t')+'\n')
def add(i,t,k,p,l,n,**o):prompts.append(dict(i=i,t=t,c=k,p=p,l=l,n=n,**o))
for k,(text,pack,lvl,o) in C.items():
    src_keys=list(o['raw']) if 'raw' in o else [k]
    for m in o.get('m',[]):src_keys+=[x for x in RAW if re.fullmatch(m.replace('*','.*'),x)]
    ban=set();[ban.update(RAW.get(x,{})) for x in o.get('no',[])]
    E={}
    for s in dict.fromkeys(src_keys):
        for q,(t,n,x) in RAW.get(s,{}).items():
            if q in ban or q in E or t.startswith(BADT) or RUDE.search(t):continue
            nm=strip(t)
            if s=='dino' and re.fullmatch(r'[A-Z][a-z]+ [a-z]+',nm):nm=nm.split()[0]
            if x and nm==x and s!='dino' and not o.get('keeplatin'):continue
            if norm(nm) in SELF or (x and re.search(r'(idae|inae|formes|oidea)$',nm)):continue
            if k in('ucity','city') :nm=nm.split(',')[0]
            if re.search(r'\bin (popular culture|\w+)$',nm) and k in('dish','religion','holiday'):continue
            E[q]=(nm,fame(t,n),x,t)
    best={}
    for q,(nm,f,x,t) in sorted(E.items(),key=lambda z:-z[1][1]):
        key=norm(nm)
        if not key or key in best:
            if key:best[key][4].append(q)
            continue
        al=[]
        for a in AL.get(q,[]):
            na=norm(a)
            if len(na)>1 and na!=key and len(a)<48 and not RUDE.search(a) and not re.fullmatch(r'[a-z]{1,2}|\d+|u\+.*',na) and '|' not in a and '\t' not in a:al.append(a)
        if x and x!=nm:al.append(x)
        if o.get('x'):
            sh=re.sub(o['x'],'',nm)
            if sh!=nm and len(sh)>2:al.append(sh)
        if t!=nm and ',' in t and k not in('ucity','city'):al.append(t)
        seen={key};A2=[]
        for a in al:
            na=norm(a)
            if na not in seen:seen.add(na);A2.append(a)
        best[key]=[nm,f,A2[:9],q,[q]]
    if o.get('d'):
        fam=collections.defaultdict(list)
        for key,(nm,f,al,q,qs) in best.items():
            w=re.split(r'[ ]',nm.lower())
            if len(w)>1 and re.fullmatch(r'[a-z\-]{3,}',w[-1]) and w[-1] not in('family','species','order','subfamily','genus','group','complex','plant','mammal','reptile','frogs','of','major','minor','leaf','fly') :fam[w[-1]].append(f)
        for w,fs in fam.items():
            if len(fs)>=3 and norm(w) not in best:best[norm(w)]=[w.capitalize(),min(usual(w),max(fs)+1),[],None,[]]
    if o.get('hand'):
        USED.add(o['hand']);HR=HAND[o['hand']][2]
        for v in best.values():v[1]=min(v[1],8.2)
        for i,(nm,al) in enumerate(HR):
            f=13-5.2*(i/len(HR))**.8;qs=[];key=norm(nm);names=[key]+[norm(a) for a in al]
            for z in names:
                if z in best:qs+=best[z][4];al=al+best.pop(z)[2]
            best[key]=[nm,f,al[:9],None,qs]
    if k in('dish','dessert'):
        for z in NODISH:best.pop(z,None)
    if k=='dish':
        have={norm(z) for v in best.values() for z in [v[0]]+v[2]}
        for h in('desserts','soups'):
            for i,(nm,al) in enumerate(HAND[h][2]):
                if not any(norm(z) in have for z in [nm]+al):best[norm(nm)]=[nm,7.7-i*.004,al[:9],None,[]]
    for a in filter(None,o.get('add','').split(',')):
        key=norm(a);f=max(10.2,usual(a))
        if key in best:best[key][1]=max(best[key][1],f)
        else:best[key]=[a.capitalize(),f,[],None,[]]
    R=sorted(best.values(),key=lambda v:-v[1])[:o.get('top',30000)]
    if len(R)<18:print('small',k,len(R));continue
    q2={q:i for i,v in enumerate(R) for q in v[4]};gs=[[] for _ in R];gid=0
    POOL=collections.defaultdict(list)
    for gk,prop,tx,mxg,mn,gl in G:
        if gk!=k:continue
        B=collections.defaultdict(set)
        for s in dict.fromkeys(src_keys):
            for q,p,v in (PROPS(s) if s==k or s in LINKED else []):
                if p==prop and q in q2:
                    B[v[:4] if p=='P577' else v].add(q2[q])
                    if p=='P27':
                        for z in SAME.get(v,()):B[z].add(q2[q])
        if prop=='P577':
            D=collections.defaultdict(set)
            for y,s in B.items():
                if y.isdigit():
                    D[y]|=s;D[y[:3]+'0s']|=s
            names={y:('the '+y if y.endswith('s') else y) for y in D};B=D
        else:names={v:VL.get(v) for v in B}
        if k=='dish':
            at={}
            for i,v in enumerate(R):
                for z in v[2]:at.setdefault(norm(z),i)
            at.update({norm(v[0]):i for i,v in enumerate(R)})
            for co,L in ORIGIN.items():
                for v in B:
                    if names[v] and THE.get(names[v],names[v])==co:B[v]|={at[norm(y)] for x in L for y in x if norm(y) in at};break
                else:
                    v=next((v for v,z in VL.items() if THE.get(z,z)==co),None)
                    if v:names[v]=VL[v];B[v]={at[norm(y)] for x in L for y in x if norm(y) in at}
                    else:print('no country',co)
        L=[]
        for v,s in B.items():
            nm=names.get(v)
            if not nm or RUDE.search(nm):continue
            nm=RENAME.get(nm,nm)
            if prop=='P54':
                if re.search(r'under-?\d|\bB team|Mud Hens|Baloncesto|Bruins men|Tar Heels|Trojans|Orange|Crimson|Fighting Irish|Buckeyes|Wolverines|Longhorns|Bulldogs|Hurricanes football|Tigers football|SKA |Ak Bars|Jokerit|St\. Louis Rams|CSKA|Dynamo M|college| football$|basketball$',nm):continue
                nm=re.sub(r"^(Netherlands|United States)",r'the \1',nm) if 'national' in nm else nm;nm=re.sub(r" (men's )?national (association )?(football|soccer) team$","'s national team",nm).replace("Netherlands's","Netherlands'").replace("States's","States'")
                nm=re.sub(r'^(Clube de Regatas do|Sport Club) | (F\.?C\.?|A\.F\.C\.|Club de Fútbol|Calcio 1913|Istanbul|C\.F\.)$','',nm)
            if prop=='P179' or (prop=='P176' and k=='phone'):
                kk=norm(nm)
                if len(kk)>3:s|={i for i,v2 in enumerate(R) if f' {kk} ' in f' {norm(v2[0])} '};B[v]=s
            if prop=='P413':nm={'defender (association football)':'defender','centre':'center','running back/tailback':'running back'}.get(nm,re.sub(r' \(.*\)$','',nm))
            if prop in('P403','P206') and re.match(r'(Lake|Lac|Lago)\b',nm):continue
            if prop=='P361' and k=='battle':nm=re.sub(r'^(?=World War)','campaigns of ',nm)
            if prop in('P1995','P135','P1441','P1080','P276') and re.search(r'^the ',nm):nm=nm[4:]
            if len(s)<mn or len(nm)>44 or nm in DROPN or (prop=='P166' and not nm.startswith('Nobel')):continue
            if prop in('P17','P27','P495'):
                nm=THE.get(nm,nm)
                if not nm:continue
                if OLDLAND.search(nm) and not nm.startswith('the '):nm='the '+nm
            if prop=='P136' or prop=='P452':
                nm=re.sub(r'^science fiction (film|television|anime.*)$','science fiction',nm);nm=re.sub(r' (film|music|video game|television series|television program|anime and manga|manga|anime|novel|fiction film|game|programme|series)$','',nm)
                if len(nm.split())>3 or nm.lower() in('film','music','television','fiction','video','novel','literary','anime','pop culture','film adaptation','film based on literature','film based on book','lgbt-related','lgbtq+-related','silent short','flashback','short'):continue
                if prop=='P136' and '{}' in tx[:3]:nm=('an ' if nm[0].lower() in'aeiou' else 'a ')+(nm if nm[:2].isupper() else nm[0].lower()+nm[1:])
            pf=PF.get(v) if prop in('P161','P57') else None
            if prop in('P161','P57') and pf is None:continue
            L.append((pf if pf is not None else sum(sorted((R[i][1]-4 for i in s),reverse=True)[:12]),v,nm,s))
        L.sort(key=lambda z:-z[0]);seen=set();kept=0;was=FIRST.get((k,prop),mxg)
        for sc,v,nm,s in L:
            t2=(tx if tx.startswith('{') or nm[0] not in 'AEIO' or not tx.startswith('a {') else 'an'+tx[1:]).format(nm).replace('the The','the').replace('the the','the')
            if kept>=mxg or t2 in seen:continue
            seen.add(t2);kept+=1;gid+=1
            for i in s:gs[i].append(gid)
            POOL[prop].append((sc,nm,s,gid,v));lv_=gl if kept<=was*.35 else min(3,gl+1) if kept<=was else 3;add(f'{k}.{prop}.{v}',t2,k,pack,lv_,len(s),g=gid,**({'h':1} if o.get('h') else {}))
    # two of those at once
    if k in MIX:
        noun,FR,pairs=MIX[k]
        for a,b,want in pairs:
            X=POOL[a][:90];Y=POOL[b][:90]
            if 'P577' in(a,b):
                if a=='P577':X=[z for z in POOL[a] if z[1].endswith('0s')]
                else:Y=[z for z in POOL[b] if z[1].endswith('0s')]
            Z=[]
            for i,x in enumerate(X):
                for y in Y[i+1:] if a==b else Y:
                    if x[4]==y[4]:continue
                    s=x[2]&y[2]
                    if len(s)<(8 if a==b or 'P161' in(a,b) else 14) or len(s)>.8*min(len(x[2]),len(y[2])):continue
                    Z.append((sum(sorted((R[i2][1]-4 for i2 in s),reverse=True)[:8])+.15*len(s)**.5,x,y,s))
            Z.sort(key=lambda z:-z[0]);cnt=collections.Counter();got=0
            for sc,x,y,s in Z:
                cap=max(3,want//12)
                if got>=want or cnt[a,x[3]]>=cap or cnt[b,y[3]]>=cap*(4 if b=='P577' else 1):continue
                cnt[a,x[3]]+=1;cnt[b,y[3]]+=1;got+=1;pre='';post=[]
                for q_,z in sorted(((a,x),(b,y)),key=lambda v:['P136','P27','P495','P17','P577','P413'].index(v[0]) if v[0] in('P136','P27','P495','P17','P577','P413') else 9):
                    f_=FR[q_]
                    if f_=='~':pre=re.sub(r'^an? ','',z[1])
                    else:post.append(f_.format(z[1]))
                if a==b:post=[FR[a].replace(' in it','').format(x[1]+' and '+('' if '{}' in FR[a][-3:] and 'the {}' not in FR[a] else 'the ' if 'the {}' in FR[a] else '')+y[1])+(' in it' if FR[a].endswith('in it') else '')]
                t2=(AN((pre+' ' if pre else '')+noun)+' '+' '.join(post)).replace('the the ','the ').replace('a a','a a')
                t2=re.sub(r'\bas a (?=[aeio])','as an ',t2)
                add(f'{k}.{a}.{x[4]}+{b}.{y[4]}',t2,k,pack,2 if got<=want*.3 else 3,len(s),g=[x[3],y[3]],**({'h':1} if o.get('h') else {}))
    if k=='city':
        for s in [x for x in RAW if x.startswith('city_') and x[5]!='w']:
            I={q2[q] for q in RAW[s] if q in q2}
            if len(I)<22:continue
            gid+=1;[gs[i].append(gid) for i in I];cc=s[5:];nm=COUNTRY.get(cc,cc.capitalize());add('city.'+cc,'a city or town in '+nm,k,'geo',1 if len(I)>300 or cc in('italy','france','germany','spain','japan','canada','australia','brazil','mexico','india','china') else 2,len(I),g=gid)
    write(k,[(v[0],v[2],gs[i]) for i,v in enumerate(R)]);used_files.add(k);stats[k]=len(R)
    add(k,text,k,pack,lvl,len(R),**({'h':1} if o.get('h') else {}))
    # the same list with a letter to obey
    if len(R)>=150 and k not in('charhp','pope','king','monarch','royal','battle','charchess'):
        LT=SHORT.get(k) or re.sub(r' (from (anywhere in the world|any religion|history)|anywhere in the world)$|,? past or present$','',text)
        NM=[norm(v[0]) for v in R];n=len(R);import random;rr=random.Random(k);want=3 if n<800 else 6 if n<4000 else 10;ab=list('abcdefghiklmnoprstuvwz');rr.shuffle(ab);done=0
        for x in ab:
            m=sum((z.split()[-1] if o.get('h') else z).startswith(x) for z in NM)
            if max(40,n*.02)<=m<=n*.25 and done<want:done+=1;add(f'{k}.s{x}',f'{LT} whose last name starts with {x.upper()}' if o.get('h') else f'{LT} that starts with {x.upper()}',k,pack,min(3,lvl+(m<60)),m,f=['last' if o.get('h') else 'start',x],**({'h':1} if o.get('h') else {}))
        if not o.get('h'):
            hv=0
            for nl in (4,5,6,7,3,10):
                m=sum(len(z.replace(' ',''))==nl for z in NM)
                if 30<=m<=n*.35 and hv<2:hv+=1;add(f'{k}.l{nl}',f'{LT} with exactly {nl} letters',k,pack,min(3,lvl+1),m,f=['len',nl])
            for nw in ((1,3) if k in('film','tv','single','album','book','novel','videogame','band','animfilm','anime') else ()):
                m=sum(len(z.split())==nw for z in NM);add(f'{k}.w{nw}',f'{LT} with a one-word name' if nw==1 else f'{LT} with three words in its name',k,pack,lvl,m,f=['words',nw])
            hv=0
            for x in rr.sample(list('aeyosnrdlt'),10):
                m=sum(z.endswith(x) for z in NM)
                if 40<=m<=n*.3 and hv<2:hv+=1;add(f'{k}.e{x}',f'{LT} that ends with {x.upper()}',k,pack,min(3,lvl+1),m,f=['end',x])
        hv=0
        for x in rr.sample(['z','x','q','oo','ee','ll','ss','tt','k','v','j','w'],12):
            m=sum(x in z.replace(' ','') for z in NM)
            if 40<=m<=n*.35 and not o.get('h'):add(f'{k}.h{x}',f'{LT} with {"a double "+x[0].upper() if len(x)>1 else "the letter "+x.upper()} in it',k,pack,min(3,lvl+1),m,f=['has',x]);hv+=1
            if hv>=3:break
# ---------- lists written by hand ----------
allnames=collections.Counter()
for k,(t,pk,R) in HAND.items():
    if k in USED or k=='sushi':continue
    write('h_'+k,[(n,a,[]) for n,a in R]);stats['h_'+k]=len(R);add('h_'+k,t,'h_'+k,pk,1,len(R))
# ---------- words ----------
BADW=re.compile(r'fuck|shit|cunt|nigg|fagg|whore|slut|dildo|porn|masturb|clitor|^(rape|rapes|raped|rapist|rapists|raping|penis|penises|vagina|vaginal|vaginas|anal|anus|cock|cocks|dick|dicks|tits|tit|boob|boobs|bitch|bitches|bastard|bastards|semen|sperm|orgasm|orgasms|erotic|erotica|sex|sexy|sexual|sexually|sexes|spic|spics|kike|kikes|chink|chinks|gook|gooks|coon|coons|dyke|dykes|tranny|retard|retards|retarded|wank|wanker|wankers|twat|twats|arse|arsehole|asshole|assholes|piss|pissed|pissing|crap|slutty|incest|bugger|sodomy|sodomize|homo|homos|poof|poofs|wetback|paki|pakis|raghead|jizz|cum|cums|horny|hooker|hookers|nude|nudes|hitler|nazi|nazis)$')
ws=[(v[0],w) for w,v in W.items() if v[0]>=.004 and v[1] and set(v[1])!={'prop'} and not BADW.search(w)]
ws.sort(reverse=True);WL=[w for f,w in ws];open(os.path.join(out,'words.txt'),'w',newline='\n').write('\n'.join(WL)+'\n');stats['words']=len(WL)
def w(i,t,rx,l):
    n=sum(1 for z in WL if re.search(rx,z))
    if n>=20:add('w.'+i,t,'words','words',l,n,f=['re',rx])
    else:print('few words',i,n)
for x,l in dict(qu=1,un=1,re=1,sch=2,ch=1,sp=1,st=1,pre=1,dis=1,ph=2,kn=2,wr=2,gh=2,ps=3,rh=3,x=2,z=1,y=1,v=1,j=1,k=1,sub=1,inter=2,over=1,under=1,out=1,mis=1,anti=2,auto=2,bio=2,micro=2,mega=3,tele=2,trans=2,super=2,semi=2,mono=2,poly=2,photo=2,hyper=2,geo=2,psych=2,astro=3,aqua=3,zo=3,sw=1,tw=2,gl=1,sn=1,squ=2,thr=2,spl=2,str=1,cy=2,ae=3,oc=2,uni=2,multi=2,non=1,fore=2,ultra=3,pseudo=3,chr=2,sk=1,bl=1,fl=1,gr=1).items():w('s.'+x,f'a word that starts with {x.upper()}','^'+x,l)
for x,l in dict(ing=1,tion=1,ology=1,ness=1,ful=1,less=1,ism=2,ist=1,ight=1,ough=2,ank=1,ock=1,ump=2,ouse=2,oon=2,ette=2,esque=3,phobia=3,graph=2,gram=2,meter=2,cide=2,proof=3,ward=2,wise=3,man=1,fish=2,berry=2,bird=2,house=1,ball=2,board=2,time=2,work=2,light=2,land=2,ship=1,able=1,ible=2,ment=1,ance=1,ity=1,ish=1,ly=1,ous=1,ive=1,age=1,ize=1,ade=2,ella=3,ini=3,o=1,x=1,z=2,i=2,u=2,k=1,ck=1,zz=3,ff=2,que=2,gue=2,mn=3,mb=2,oo=3,ee=1,eau=3,urn=3,elt=3,omp=3,art=1,ear=1,one=1,ing_ing='').items():
    if l:w('e.'+x,f'a word that ends with {x.upper()}',x+'$',l)
for x,l in dict(zz=1,oo=1,ee=1,tt=1,cc=2,gg=1,uu=3,ii=3,aa=3,kk=2,hh=3,ww=3,yy=3,ph=1,gh=1,mn=2,xy=2,rhy=3,quo=2,cat=1,dog=2,hen=2,ant=1,pig=2,cow=2,rat=1,bee=2,ape=1,ear=1,arm=1,leg=2,lip=1,eye=2,toe=3,rib=2,chin=2,hip=1,ten=1,one=1,king=1,sun=2,car=1,bus=2,van=1,pan=1,pen=1,ham=1,egg=2,pie=2,tea=1,ice=1,nut=2,oat=2,rum=2,ale=1,gin=1,ark=1,sin=1,lie=1,end=1,her=1,hat=1,man=1,war=1,max=3,ski=2,yam=3,fun=2,joy=2,mad=2,sad=2,ugh=1,ck=1).items():w('c.'+x,f'a word with {x.upper()} inside it',x,l)
for n in range(3,16):w(f'l.{n}',f'a word with exactly {n} letters','^.{%d}$'%n,1 if n<9 else 2 if n<13 else 3)
for a in 'abcdefghilmnoprstuw':
    n=4+ord(a)%5;w(f'l.{a}{n}',f'a {n}-letter word that starts with {a.upper()}' if n!=8 else f'an 8-letter word that starts with {a.upper()}',f'^{a}.{{{n-1}}}$',2)
for a in 'abcdeghklmnoprstwy':w('se.'+a,f'a word that starts and ends with {a.upper()}',f'^{a}.*{a}$',1 if a in'sdetr' else 2)
w('novow','a word with no A, E, I, O or U','^[^aeiou]+$',2);w('qnou','a word with a Q that is not followed by U','q([^u]|$)',3);w('pal','a word that reads the same backwards',r'^(?:(.)(.)(.)(.).?\4\3\2\1|(.)(.)(.).?\7\6\5|(.)(.).?\9\8|(.).\10)$',2);w('allv','a word with all five vowels in it','(?=.*a)(?=.*e)(?=.*i)(?=.*o)(?=.*u)',2);w('onlya','a word whose only vowel is A','^[^eiou]*a[^eiou]*$',1);w('onlyo','a word whose only vowel is O','^[^aeiu]*o[^aeiu]*$',1);w('onlyu','a word whose only vowel is U','^[^aeio]*u[^aeio]*$',1);w('onlye','a word whose only vowel is E','^[^aiou]*e[^aiou]*$',1);w('onlyi','a word whose only vowel is I','^[^aeou]*i[^aeou]*$',1);w('dd','a word with two sets of double letters',r'(.)\1.*(.)\2',2);w('v4','a word with three vowels in a row','[aeiou]{3}',1);w('c5','a word with five consonants in a row','[bcdfghjklmnpqrstvwxz]{5}',2);w('five','a word with the same letter four times',r'(.).*\1.*\1.*\1',2);w('zq','a word with both Z and Q','z.*q|q.*z',3);w('jx','a word with X in the middle','^.+x.+$',1);w('jj','a word with a J that does not start with J','^[^j].*j',1);w('vs','a word with two Vs','v.*v',3);w('zs','a word with two Zs','z.*z',2);w('ks','a word with two Ks','k.*k',2);w('abc','a word with its letters in alphabetical order','^(?=.{4,})a*b*c*d*e*f*g*h*i*j*k*l*m*n*o*p*q*r*s*t*u*v*w*x*y*z*$',3);w('notop','a word of 7 letters or more without an E','^[^e]{7,}$',2);w('longs','a word of 10 letters or more that starts with S','^s.{9,}$',2);w('un2','a word that starts with a vowel and ends with a vowel','^[aeiou].*[aeiou]$',1)
# more word puzzles: a start and an end, a start and a length, a piece in the middle
have_={p['t'] for p in prompts};import random;rw=random.Random(5)
def w2(i,t,rx,l,lo=60):
    if t in have_:return 0
    r_=re.compile(rx);n=sum(1 for z in WL if r_.search(z));m=sum(1 for z in WL[:15000] if r_.search(z))
    if n>=lo and m>=8:have_.add(t);add('w.'+i,t,'words','words',l if m>=25 else 3,n,f=['re',rx]);return 1
    return 0
AZ='abcdefghijklmnoprstuvwy';NTH={3:'third',4:'fourth',2:'second'}
def fill(want,make):
    got=0
    for _ in range(want*6):
        if got>=want:break
        got+=w2(*make())
def mk1():
    a,b=rw.choice(AZ),rw.choice('acdeghklmnoprsty');return f'x.{a}{b}',f'a word that starts with {a.upper()} and ends with {b.upper()}',f'^{a}.*{b}$',1
def mk2():
    a,n=rw.choice(AZ),rw.randint(4,10);return f'xl.{a}{n}',f'a{"n" if n==8 else ""} {n}-letter word that starts with {a.upper()}',f'^{a}.{{{n-1}}}$',2
def mk3():
    a=rw.choice('blackest bread train stone light store plant round start clean grand great point chain place sound shape'.split());i=rw.randint(0,max(0,len(a)-3));x=a[i:i+3];return f'xc.{x}',f'a word with {x.upper()} in it',x,2
def mk4():
    a,k=rw.choice(AZ),rw.choice([2,3,4]);return f'xn.{a}{k}',f'a word with {a.upper()} as its {NTH[k]} letter',f'^.{{{k-1}}}{a}',1
def mk5():
    a,n=rw.choice('dehklnrsty'),rw.randint(4,9);return f'xe.{a}{n}',f'a{"n" if n==8 else ""} {n}-letter word that ends with {a.upper()}',f'^.{{{n-1}}}{a}$',2
def mk6():
    a,b=rw.sample('bcdfghklmnpqrstvwxyz',2);a,b=sorted((a,b));return f'xb.{a}{b}',f'a word with both {a.upper()} and {b.upper()} in it',f'(?=.*{a})(?=.*{b})',2
def mk7():
    v,k=rw.choice('aeiou'),2;return f'xv.{v}{k}',f'a word with three {v.upper()}s in it',f'{v}.*{v}.*{v}',2
def mk8():
    a,b=rw.choice(AZ),rw.choice('aeiou');return f'xo.{a}{b}',f'a word that starts with {a.upper()} and has no {b.upper()} in it',f'^{a}[^{b}]*$',1
for want,f_ in [(200,mk1),(110,mk2),(40,mk3),(55,mk4),(45,mk5),(120,mk6),(5,mk7),(90,mk8)]:fill(want,f_)
for x in 'bl br ch cl cr dr fl fr gl gr pl pr qu sc sh sk sl sm sn sp st sw th tr tw wh wr al am an ar as at ba be bi bo bu ca co cu da de di do du ea el em en ex fa fe fi fo fu ga ge go ha he hi ho hu im in is ja jo ju ki la le li lo lu ma me mi mo mu na ne ni no nu ob of on op or pa pe pi po pu ra ri ro ru sa se si so su ta te ti to tu up va ve vi vo wa we wi wo ye yo'.split():w2('s2.'+x,f'a word that starts with {x.upper()}','^'+x,1)
for x in 'al an ar ch ck ct ed el en er es et ge ht ic id il in is it ke ld le ll ly me mp nd ne ng nk nt on oo or ow re rd rk rm rn rt sh sk sp ss st te th ty ry se ve us um ur ate ine ure ace ice ide ile ain eed eep est ick ill ink ock oke old ong ook ool oom oon oot ore orn ose own unk ust art ark arm ast ash air all'.split():w2('e2.'+x,f'a word that ends with {x.upper()}',x+'$',1)
# ---- last wording pass: every question goes through here (None = leave the question out) ----
SWAP=[(r'\b(who plays as (?:an? )?.+?) who has played for\b',r'\1 and has played for'),
 (r'Deutsches Kaiserreich','the German Empire'),(r'(?:the )?Weimarer Republik','the Weimar Republic'),(r'Dai-Nippon Teikoku','the Empire of Japan'),(r'Kaisertum Österreich','the Austrian Empire'),(r'(?<!the )Austria–Hungary','Austria-Hungary'),(r'(?<!the )Tsardom of Russia','the Tsardom of Russia'),(r'(?<!the )Dominion of India','India'),
 (r'(?<!the )Democratic Republic of the Congo','the Democratic Republic of the Congo'),(r"(?<!the )Soviet Union",'the Soviet Union'),(r'(?<!the )United Kingdom','the United Kingdom'),
 (r'the Russian Socialist Federative Soviet Republic','Soviet Russia'),(r'the Kingdom of Denmark','Denmark'),
 (r'the Πίνδος','the Pindus mountains'),(r'Nẽmunas','Neman'),(r'Πλάτων','Plato'),(r'Александр Сергеевич Пушкин','Alexander Pushkin'),(r'תל אביב-יפו','Tel Aviv'),
 (r'Kōbe-shi','Kobe'),(r'Hyōgo-ken','Hyogo'),(r'Szabó István','István Szabó'),(r'\bKöln$','Cologne'),(r'Diego Vélasquez','Diego Velázquez'),(r'Georg Friedrich Händel','George Frideric Handel'),
 (r'\bEmirate of Dubai','Dubai'),(r'in City of London','in the City of London'),(r'in City of Westminster','in Westminster'),(r'London Borough of ',''),(r'Afghanistan \(2001–2021\)','Afghanistan'),
 (r'Cub Atlético Newell’s Old Boys',"Newell's Old Boys"),(r'Grêmio FBPA','Grêmio'),(r'Beşiktaş J\.K\.','Beşiktaş'),(r'Real Betis Balompié','Real Betis'),(r'Deportivo de A Coruña','Deportivo La Coruña'),
 (r'(?:the )?Panathinaikós Athlitikós Ómilos','Panathinaikos'),(r'the FC Barcelona Bàsquet','FC Barcelona'),(r"the Fenerbahçe (?:Men's Basketball|S\.K\.)",'Fenerbahçe'),(r"the Beşiktaş men's basketball team",'Beşiktaş'),
 (r"the (\S+(?: \S+)?) men's national basketball team",lambda m:('the ' if m[1]=='United States' else '')+m[1]+"'s national team"),(r"States's","States'"),
 (r'\bthe (?=(?:HC|BC|KK|IF|SK|FC|EHC|EV|HK) )',''),(r'\bthe (?=(?:Bàsquet|Pallacanestro|Élan|Frölunda|Djurgården|Brynäs|Södertälje|Färjestad|Genève) ?)',''),
 (r'Quarterback','quarterback'),(r'Running back','running back'),
 (r'the world of World of Avatar','the world of Avatar'),(r'the world of World of Ice and Fire','Game of Thrones'),(r'(?:the world of )?Star Wars(?: Legends| universe)?$','Star Wars'),(r'the world of Whoniverse','Doctor Who'),(r"the world of Tolkien's legendarium","The Lord of the Rings"),
 (r'character from (?:the world of )?(?:the )?(.+) universe$',r'character from \1'),(r'the world of Marvel Cinematic Universe','the Marvel movies'),
 (r'Suntendy Interactive Multimedia Co\.,Ltd\.','Suntendy'),(r'first shown on ABS-CBN Corporation','first shown on ABS-CBN'),
 (r'\b(flown by|used by|made by) (?=(?!the )[^,]*(?:Laboratory|Agency|Academy|Institute|Organi[sz]ation|Navy|Air Force|Administration)\b)',r'\1 the '),
 (r'(has played for (?:.* )?the .* baseball)$',r'\1 team'),
 # kinds of thing
 (r'^an? LGBTQ?-(?:related|themed) (movie|video game)',r'an LGBTQ+ \1'),(r'^an? (euro\w+)',lambda m:'a '+m[1].capitalize()),
 (r'\b(christmas|christian|latin|korean|american|greek)(?= (?:movie|song|video|carol|hymn|pop|drama|football|tragedy|album|TV))',lambda m:m[1].capitalize()),
 (r'reality television TV show','reality TV show'),(r'westerns on television TV show','western TV show'),(r'(talk|game|variety|talent) show TV show',r'\1 show'),(r'(music|news) program TV show',r'\1 show'),(r'music television TV show','music show'),
 (r'police television drama TV show','police drama TV show'),(r'teen drama television TV show','teen drama TV show'),(r'soap opera TV show','soap opera'),(r'(telenovela|melodrama|teen sitcom|nature documentary) TV show',r'\1'),(r'detective fiction TV show','detective TV show'),(r'drama fiction TV show','drama TV show'),
 (r'(film noir|road movie|melodrama) movie',r'\1'),(r'a girls with guns movie','an action movie with women in the lead'),(r'a sport movie','a sports movie'),(r'a swashbuckler movie','a swashbuckling movie'),
 (r'(ballad|chanson|protest song|carol|hymn) song',r'\1'),(r'an electronic dance song','an electronic dance song'),
 (r'grand strategy wargame video game','grand strategy game'),(r'association football video game','soccer video game'),(r'combat flight simulator video game','combat flight simulator'),(r'a visual video game','a visual novel'),(r'an interactive fiction video game','a text adventure or interactive story game'),(r'psychological horror fiction','psychological horror'),(r'massively multiplayer online video game','massively multiplayer online game'),(r'roguelike video game','roguelike'),(r'metroidvania video game','metroidvania'),
 (r"children's (?:fiction|literature) book","children's book"),(r'drama fiction book','@'),(r'(crime|detective|dystopian|historical|horror|mystery|political|romantic|psychological|philosophical) fiction book',lambda m:{'dystopian':'dystopian book','historical':'historical novel','horror':'horror book','romantic':'romance book','political':'political novel','psychological':'psychological novel','philosophical':'philosophical novel'}.get(m[1],m[1]+' book')),
 (r'(gothic|satirical|post-apocalyptic|spy|vampire|young adult|adventure) fiction book',r'\1 book'),(r'non-fiction literature book','non-fiction book'),(r'(bildungsroman|biography|autobiography|chronicle|dialogue|fable|fairy tale|tragedy|treatise|encyclopedia|epic poem|essay|satire) book',lambda m:{'bildungsroman':'coming-of-age book','epistolary':'book told in letters'}.get(m[1],m[1])),(r'an epistolary book','a book told in letters'),(r'travel literature book','travel book'),
 (r'known for (?:pop rock|pop|rock|jazz|classical|opera)\b','@'),(r'known for essay','known for essays'),(r'known for portrait','known for portraits'),(r'known for fairy tale','known for fairy tales'),(r'known for thriller','known for thrillers'),(r'known for Western','known for Westerns'),(r'known for (?:drama fiction)','known for drama'),(r'known for detective fiction','known for detective stories'),(r'known for (Gothic|horror) literature',r'known for \1 stories'),
 (r'\ba (?=(?:LGBTQ|NBA|MMO|[aeio](?!ne|u))\w*)','an ')]
SWAP=[(re.compile(a),b) for a,b in SWAP]
NOPE=re.compile(r'@|Appendices of|eroge|harem|ecchi|hentai|\bporn|erotic|speculative movie|a trial movie|popular song|a march song|वेद|crossover fiction|drama anime from the world|arrondissement|\bthe Orange\b|[\u0370-\u1cff\u3040-\u9fff]|\bQ\d{4,}')
def polish(t):
    for a,b in SWAP:t=a.sub(b,t)
    t=t.replace('the the ','the ')
    t=re.sub(r'\b(as )?an? (soccer video|outfielder)',lambda m:(m[1] or '')+('an ' if m[2][0]=='o' else 'a ')+m[2],t)
    return None if NOPE.search(t) else t
for p in prompts:p['t']=polish(p['t'])
prompts=[p for p in prompts if p['t']]
top_={}
for p in prompts:
    z=p['t'].lower()
    if z not in top_ or p['n']>top_[z]['n']:top_[z]=p
prompts=[p for p in prompts if top_[p['t'].lower()] is p] # same wording twice: keep the fuller one
json.dump(prompts,open(os.path.join(out,'prompts.json'),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('prompts',len(prompts),collections.Counter(p['p'] for p in prompts));print('answers in lists',sum(stats.values()));print('MB',round(sum(os.path.getsize(f) for f in glob.glob(out+'/*'))/1e6,1))
json.dump(stats,open(os.path.join(src,'stats.json'),'w'))
