/* =========================================================
   OFFLINE DICTIONARY + SLANG NOTES
   Format per line:  word | part of speech | meaning
   ========================================================= */
(function (root) {
  const RAW = `
a|prep|to, at
al|prep|to the (a + el)
del|prep|of the / from the (de + el)
de|prep|of, from
en|prep|in, on, at
con|prep|with
sin|prep|without
por|prep|for, by, through, because of
para|prep|for, in order to
hasta|prep|until, up to, even
desde|prep|since, from
sobre|prep|about, on top of
entre|prep|between, among
bajo|prep|under (also: short/low)
hacia|prep|toward
contra|prep|against
según|prep|according to
y|conj|and
e|conj|and (before i- / hi-)
o|conj|or
u|conj|or (before o-)
pero|conj|but
porque|conj|because
que|conj|that, which, who (also: than)
si|conj|if
cuando|conj|when
aunque|conj|although, even if
mientras|conj|while
como|conj|like, as (cómo = how)
ni|conj|nor, not even
pues|interj|well..., so...
entonces|adv|then, so
el|art|the (masculine)
la|art|the (feminine) / her, it (object)
los|art|the (plural) / them (object)
las|art|the (feminine plural) / them (object)
lo|pron|it, him (object) · "lo que" = what / the thing that
un|art|a, an (masculine)
una|art|a, an (feminine)
unos|art|some (masculine)
unas|art|some (feminine)
yo|pron|I
tú|pron|you (friendly)
tu|adj|your (friendly)
tus|adj|your (plural things)
él|pron|he
ella|pron|she
usted|pron|you (formal – also used with friends in Colombia & Central America)
nosotros|pron|we
nosotras|pron|we (all female)
ustedes|pron|you all (used in ALL of Latin America, formal and informal)
ellos|pron|they
ellas|pron|they (all female)
vosotros|pron|you all – ⚠️ Spain only. In Latin America say "ustedes".
me|pron|me, to me, myself
te|pron|you, to you, yourself (friendly)
se|pron|himself/herself/themselves · also used for "le" before lo/la · impersonal "one"
nos|pron|us, to us, ourselves
le|pron|to him / to her / to you (formal)
les|pron|to them / to you all
mí|pron|me (after a preposition: para mí)
ti|pron|you (after a preposition: para ti)
conmigo|pron|with me
contigo|pron|with you
mi|adj|my
mis|adj|my (plural)
su|adj|his, her, your (formal), their
sus|adj|his, her, your, their (plural)
mío|pron|mine
tuyo|pron|yours
este|adj|this (m) · in Mexico also a filler like "um..."
esta|adj|this (f)
estos|adj|these
estas|adj|these (f)
ese|adj|that (m)
esa|adj|that (f)
esos|adj|those
esas|adj|those (f)
esto|pron|this (thing)
eso|pron|that (thing)
aquel|adj|that (far away)
qué|q|what? / how...! (¡Qué lindo! = How cute!)
quién|q|who?
quiénes|q|who? (plural)
dónde|q|where?
adónde|q|to where?
cuándo|q|when?
cómo|q|how?
cuál|q|which? what?
cuánto|q|how much?
cuántos|q|how many?
por qué|q|why?
no|adv|no, not
sí|adv|yes
ya|adv|already, now, anymore · "¡Ya!" = enough! / done!
muy|adv|very
más|adv|more, most
menos|adv|less
mucho|adj|a lot, much
mucha|adj|a lot, much (f)
muchos|adj|many
muchas|adj|many (f)
poco|adj|little, not much
tan|adv|so, as
también|adv|also, too
tampoco|adv|neither, not either
siempre|adv|always
nunca|adv|never
jamás|adv|never ever
ahora|adv|now
ahorita|adv|🇲🇽 right now / in a little bit (depends on tone!)
hoy|adv|today
ayer|adv|yesterday
anoche|adv|last night
mañana|adv|tomorrow (la mañana = the morning)
tarde|adv|late (la tarde = the afternoon)
temprano|adv|early
pronto|adv|soon
luego|adv|later, then
después|adv|after, afterwards
antes|adv|before
aquí|adv|here
acá|adv|here (very common in Latin America)
ahí|adv|there (near)
allí|adv|there
allá|adv|over there
bien|adv|well, fine, good
mal|adv|badly, wrong
mejor|adj|better, best
peor|adj|worse
solo|adv|only / alone
todo|adj|all, everything
todos|adj|everyone, all
toda|adj|all (f)
nada|pron|nothing
nadie|pron|nobody
algo|pron|something
alguien|pron|someone
algún|adj|some (algún día = someday)
ninguno|adj|none
otro|adj|other, another
otra|adj|other, another (f) · "otra vez" = again
mismo|adj|same · "hoy mismo" = this very day
vez|n|time (occurrence) · "una vez" = once
veces|n|times · "a veces" = sometimes
tal|adj|such · "¿Qué tal?" = How's it going? / How is it?
cualquier|adj|any
hola|interj|hello, hi
adiós|interj|goodbye
gracias|interj|thank you
favor|n|favor · "por favor" = please
perdón|interj|sorry, excuse me
oye|interj|hey! / listen (from oír)
ay|interj|oh! ouch!
uy|interj|whoa! oof!
eh|interj|huh? eh?
ja|interj|ha!
jajaja|interj|hahaha
bueno|adj|good · also "well..." · 🇲🇽 "¿Bueno?" = hello? on the phone
buena|adj|good (f)
buenas|interj|hi! (short for buenos días / buenas tardes)
buen|adj|good (before a masculine noun)
buenísimos|adj|super good
malo|adj|bad
grande|adj|big, great
grandes|adj|big, great (plural)
pequeño|adj|small, little · "pequeño" also = little one
pequeña|adj|small (f)
enorme|adj|huge
nuevo|adj|new
nueva|adj|new (f)
viejo|adj|old
vieja|adj|old (f)
bonito|adj|pretty, nice
bonita|adj|pretty (f)
lindo|adj|cute, lovely (very common in Latin America)
linda|adj|cute, lovely (f)
guapo|adj|handsome, good-looking
guapísimo|adj|super handsome
feo|adj|ugly
fea|adj|ugly (f)
horrible|adj|horrible
perfecto|adj|perfect
libre|adj|free
serio|adj|serious · "¿En serio?" = Seriously?
furiosa|adj|furious (f)
sorda|adj|deaf (f)
grosero|adj|rude
educada|adj|polite, well-mannered (f) – not "educated"!
insolente|adj|insolent, disrespectful
tranquila|adj|calm · "¡Tranquila!" = calm down / don't worry
tranquilo|adj|calm · "¡Tranquilo!" = relax
importante|adj|important
interesante|adj|interesting
inteligente|adj|intelligent
excelente|adj|excellent
genial|adj|great, awesome
favorito|adj|favorite
central|adj|central
verde|adj|green
roja|adj|red (f)
rojo|adj|red
rico|adj|delicious (food) / rich
última|adj|last (f)
últimas|adj|last (f, plural)
mexicana|adj|Mexican (f)
cansado|adj|tired
cansada|adj|tired (f)
feliz|adj|happy
triste|adj|sad
difícil|adj|difficult
fácil|adj|easy
casa|n|house, home
calle|n|street
barrio|n|neighborhood (often a poor or working-class one)
basura|n|trash, garbage
botellas|n|bottles
familia|n|family
mamá|n|mom
papá|n|dad
madre|n|mother
padre|n|father · 🇲🇽 slang: "¡Qué padre!" = How cool!
madrina|n|godmother
hija|n|daughter · also an affectionate "dear"
hijo|n|son
mija|n|my dear (mi hija) – affectionate, very Latin American
mijo|n|my dear (mi hijo)
abuelos|n|grandparents
esposa|n|wife
esposo|n|husband
novio|n|boyfriend, groom
novia|n|girlfriend, bride
amigo|n|friend
amiga|n|friend (f)
amigos|n|friends
muchacha|n|girl, young woman
muchacho|n|boy, young man
muchachita|n|little girl (can sound condescending)
chicas|n|girls
chicos|n|guys, kids
joven|n|young man / young woman · "¡Joven!" = polite way to call a waiter
jóvenes|n|young people
niño|n|boy, child
niña|n|girl, child
señor|n|sir, Mr., gentleman
señora|n|ma'am, Mrs.
señorita|n|miss, young lady
don|n|title of respect for an older man (Don Fernando)
doña|n|title of respect for an older woman (Doña Rosa)
dama|n|lady
gente|n|people (singular word!)
sirvienta|n|maid, servant
vecino|n|neighbor
portera|n|doorwoman, building concierge
vendedora|n|saleswoman
taquero|n|taco cook
corazón|n|heart
lugar|n|place
parte|n|part
suerte|n|luck
miedo|n|fear
hambre|n|hunger (tener hambre = to be hungry)
tiempo|n|time / weather
día|n|day
días|n|days
semana|n|week
año|n|year
años|n|years
lunes|n|Monday
sábados|n|Saturdays
fin|n|end · "fin de semana" = weekend
fines|n|ends · "los fines de semana" = on weekends
vacaciones|n|vacation
puerta|n|door
piso|n|floor (level) · 🇪🇸 in Spain also "apartment"
edificio|n|building
cuarto|n|room / fourth
ropa|n|clothes
camisa|n|shirt
pantalones|n|pants
chamarra|n|🇲🇽 jacket
talla|n|size (clothes)
mediana|n|medium (size)
probador|n|fitting room
tienda|n|store
pesos|n|pesos (currency)
mil|num|thousand
doscientos|num|two hundred
uno|num|one
dos|num|two
tres|num|three
cinco|num|five
carro|n|car (Latin America)
avión|n|airplane
agua|n|water · "agua de horchata" = sweet rice drink
horchata|n|sweet rice-cinnamon drink
tacos|n|tacos
pastor|n|"al pastor" = marinated pork taco / shepherd
suadero|n|🇲🇽 a tender beef cut for tacos
cebolla|n|onion
cilantro|n|cilantro
piña|n|pineapple
salsa|n|sauce / salsa
huevos|n|eggs
tortillas|n|tortillas
ensalada|n|salad
provecho|interj|enjoy your meal! (short for "buen provecho")
árbol|n|tree
león|n|lion
ratón|n|mouse
ratoncito|n|little mouse
cazadores|n|hunters
red|n|net
cuerda|n|rope
dientes|n|teeth
rugidos|n|roars
empresa|n|company
computadoras|n|computers (Latin America) · 🇪🇸 Spain: ordenadores
oficina|n|office
hospital|n|hospital
enfermera|n|nurse (f)
escuela|n|school
parque|n|park
playa|n|beach
supermercado|n|supermarket
restaurante|n|restaurant
ciudad|n|city
país|n|country
película|n|movie
serie|n|TV series
series|n|TV series (plural)
telenovela|n|soap opera
telenovelas|n|soap operas
caricaturas|n|cartoons (Latin America)
subtítulos|n|subtitles
perro|n|dog
gato|n|cat
español|n|Spanish
inglés|n|English
lentes|n|glasses (Latin America)
bromas|n|jokes
chisme|n|gossip
onda|n|wave · 🇲🇽 "¿Qué onda?" = What's up?
chamba|n|🇲🇽 job, work (slang)
vida|n|life
verdad|n|truth · "¿verdad?" = right?
casa|n|house
mundo|n|world
dinero|n|money
plata|n|money (South America) / silver
trabajo|n|work, job
comida|n|food
noche|n|night
la mañana|n|the morning
ratito|n|a little while
idea|n|idea
ojalá|interj|I hope / hopefully / if only (always followed by the subjunctive!)
bienvenida|adj|welcome (f)
bienvenido|adj|welcome
acción|n|action
órale|interj|🇲🇽 okay! / wow! / come on!
chido|adj|🇲🇽 cool
chévere|adj|cool, great (Colombia, Venezuela, Peru, Caribbean)
bacano|adj|🇨🇴 cool, awesome
bacán|adj|🇵🇪 cool, awesome
parce|n|🇨🇴 buddy, dude
boleta|n|🇨🇴 "¡Qué boleta!" = how embarrassing! (also: ticket)
güerita|n|🇲🇽 blondie / light-skinned girl (friendly)
manches|interj|🇲🇽 "¡No manches!" = No way!
vale|interj|🇪🇸 okay (Spain)
unidos|adj|united · Estados Unidos = United States
estados|n|states
abuela|n|grandmother
abuelita|n|grandma (affectionate)
además|adv|besides, also
aeropuerto|n|airport
alergias|n|allergies
alguna|adj|some, any · "¿Alguna vez…?" = Have you ever…?
alto|adj|tall, high
alérgico|adj|allergic
amable|adj|kind
amor|n|love · also "dear/honey"
animales|n|animals
antibiótico|n|antibiotic
arroz|n|rice
atajo|n|shortcut
azúcar|n|sugar
biblioteca|n|library
boca|n|mouth
boda|n|wedding
boleto|n|ticket (LatAm)
bosque|n|forest
béisbol|n|baseball
cada|adj|each, every
cafecito|n|a little coffee (affectionate, very LatAm)
café|n|coffee
cara|n|face
cariñosa|adj|affectionate
carrera|n|race / university degree / career
cartas|n|letters / cards
celular|n|cell phone (LatAm)
chapulines|n|🇲🇽 grasshoppers (a snack in Oaxaca!)
chistoso|adj|funny
cinturón|n|belt / seatbelt
clase|n|class
cliente|n|customer, client
clima|n|weather / climate
compañero|n|classmate, coworker, partner
contentos|adj|happy, pleased
control|n|control / checkpoint (airport security)
correo|n|mail / email
cosas|n|things
cuatro|num|four
debajo|adv|underneath · "debajo de" = under
delicioso|adj|delicious
dentro|adv|inside · "por dentro" = on the inside
derecho|adv|straight ahead · also: right (legal) · "a la derecha" = to the right
despacito|adv|slowly, gently
diciembre|n|December
diez|num|ten
directiva|adj|board (of directors) · "junta directiva"
diseño|n|design
doctor|n|doctor · in Colombia also a respectful title for a boss
doctora|n|doctor (f)
domingos|n|Sundays
eme|n|the letter M
emergencias|n|emergencies
emocionado|adj|excited
enero|n|January
equipo|n|team / equipment
erre|n|the letter R
escándalo|n|racket, commotion, scandal
facturas|n|invoices, bills
famosa|adj|famous (f)
famoso|adj|famous
farmacia|n|pharmacy
fiebre|n|fever
fiesta|n|party
final|n|end · "al final" = at the end
flan|n|flan (caramel custard)
florero|n|vase
fluidez|n|fluency
fondo|n|back, bottom · "al fondo" = at the back
garganta|n|throat
grave|adj|serious (illness, problem)
hermana|n|sister
hermano|n|brother
hermanos|n|brothers / siblings
hora|n|hour, time · "¿Qué hora es?"
horas|n|hours
imposible|adj|impossible
infección|n|infection
inflamada|adj|swollen, inflamed
informe|n|report
izquierda|n|left · "a la izquierda" = to the left
jamaica|n|🇲🇽 hibiscus (agua de jamaica = hibiscus drink)
jardín|n|garden
jefe|n|boss
jugador|n|player
juntos|adj|together
juro|v|I swear (from jurar)
justo|adj|fair / just, exactly
kilos|n|kilos
lado|n|side
leal|adj|loyal
lejos|adv|far
lenta|adj|slow (f)
letra|n|letter (of the alphabet) / handwriting / song lyrics
libro|n|book
libros|n|books
liebre|n|hare
limonada|n|lemonade
lista|adj|ready (estar lista) / smart (ser lista)
lotería|n|lottery
maratón|n|marathon
maravilla|n|wonder · "¡Qué maravilla!" = How wonderful!
media|adj|half · "y media" = half past
medicina|n|medicine
mensaje|n|message
mesa|n|table
mesero|n|waiter (LatAm)
milagro|n|miracle
millones|n|millions
mostrador|n|counter (check-in desk)
nerviosa|adj|nervous (f)
nervioso|adj|nervous
nombre|n|name
nomás|adv|🌎 just, go ahead ("Suba nomás" = go ahead and get in) – very LatAm
normalmente|adv|normally, usually
noticias|n|news
nuestra|adj|our (f)
nuestro|adj|our
nueve|num|nine
ocho|num|eight
ocupado|adj|busy
once|num|eleven
oportunidad|n|opportunity, chance
orgulloso|adj|proud
papeles|n|papers, documents
pasaporte|n|passport
pe|interj|🇵🇪 Peruvian tag word (from "pues"): "No se preocupe, pe"
pedazos|n|pieces
pegamento|n|glue
pelota|n|ball
pena|n|sorrow · 🇨🇴 "¡Qué pena!" = I'm so sorry / how embarrassing
penicilina|n|penicillin
persona|n|person
personas|n|people
pollo|n|chicken
poquito|adj|a little bit
posada|n|🇲🇽 Christmas posada party / inn
posible|adj|possible
postre|n|dessert
primero|adv|first
privado|adj|private · "en privado" = in private
próximo|adj|next
raro|adj|strange, weird
repente|adv|"de repente" = suddenly
rápida|adj|fast (f)
rápido|adj|fast, quickly
sala|n|living room
secretaria|n|secretary
secreto|n|secret
seis|num|six
siguiente|adj|next, following
sillón|n|armchair
sofá|n|sofa, couch
sol|n|sun
soles|n|🇵🇪 soles (Peruvian currency)
sorprendente|adj|surprising
suficiente|adj|enough
tamales|n|tamales
tanto|adv|so much
tarea|n|homework, task
tarjetas|n|cards
tintico|n|🇨🇴 a little black coffee (Colombia)
todavía|adv|still, yet
tonta|adj|silly, dumb (f)
tortuga|n|turtle, tortoise
trabajadora|adj|hard-working (f)
tráfico|n|traffic
tío|n|uncle
veinte|num|twenty
verbos|n|verbs
único|adj|only, unique
problema|n|problem
`;
  const DICT = {};
  RAW.trim().split('\n').forEach(line => {
    const [w, pos, mean] = line.split('|');
    if (w && mean && !DICT[w]) DICT[w] = { pos, en: mean };
  });
  const POS = { prep: 'preposition', conj: 'connector', art: 'article', pron: 'pronoun', adj: 'adjective', adv: 'adverb', q: 'question word', interj: 'expression', n: 'noun', num: 'number' };

  /* Slang & regional notes. region: flag + where it's used */
  const SLANG = {
    'qué onda': { region: '🇲🇽 Mexico', note: '"¿Qué onda?" = What\'s up? Very casual.' },
    onda: { region: '🇲🇽 Mexico', note: '"¿Qué onda?" = What\'s up? · "buena onda" = cool, nice person.' },
    chamba: { region: '🇲🇽 Mexico & Central America', note: 'Slang for job/work. "Chambear" = to work.' },
    padre: { region: '🇲🇽 Mexico', note: '"¡Qué padre!" = How cool! (has nothing to do with fathers here)' },
    chido: { region: '🇲🇽 Mexico', note: 'Cool, great. "¡Qué chido!"' },
    órale: { region: '🇲🇽 Mexico', note: 'Okay! / Wow! / Come on! Meaning depends on tone.' },
    ándale: { region: '🇲🇽 Mexico', note: 'Come on! / Hurry up! / That\'s right!' },
    manches: { region: '🇲🇽 Mexico', note: '"¡No manches!" = No way! / You\'re kidding! (a polite version of a ruder phrase)' },
    güerita: { region: '🇲🇽 Mexico', note: 'From "güero/güera" = blond or light-skinned. Vendors use it as a friendly way to call customers.' },
    güero: { region: '🇲🇽 Mexico', note: 'Blond / light-skinned person. Used casually.' },
    ahorita: { region: '🇲🇽 Mexico & Caribbean', note: 'Literally "right now", but often means "in a bit"… or never. Context is everything!' },
    pásale: { region: '🇲🇽 Mexico', note: '"¡Pásale!" = Come in! / Go ahead!' },
    chamarra: { region: '🇲🇽 Mexico', note: 'Jacket. (Other countries: chaqueta, campera.)' },
    güey: { region: '🇲🇽 Mexico', note: 'Dude. Super informal – only with close friends.' },
    neta: { region: '🇲🇽 Mexico', note: '"¿Neta?" = Really? / "La neta" = the truth.' },
    chévere: { region: '🇨🇴🇻🇪🇵🇪 Colombia, Venezuela, Peru, Caribbean', note: 'Cool, great.' },
    parce: { region: '🇨🇴 Colombia', note: 'Buddy, dude (from "parcero").' },
    bacano: { region: '🇨🇴 Colombia', note: 'Cool, awesome.' },
    bacán: { region: '🇵🇪🇨🇱 Peru & Chile', note: 'Cool, awesome.' },
    boleta: { region: '🇨🇴 Colombia', note: '"¡Qué boleta!" = How embarrassing / tacky!' },
    hágale: { region: '🇨🇴 Colombia', note: '"¡Hágale!" = Go for it! / Okay, let\'s do it!' },
    mija: { region: '🌎 All of Latin America', note: 'Short for "mi hija" = my dear/honey. Affectionate.' },
    mijo: { region: '🌎 All of Latin America', note: 'Short for "mi hijo" = my dear/son. Affectionate.' },
    carro: { region: '🌎 Latin America', note: 'Car. (Spain: coche · Argentina/Chile: auto)' },
    lindo: { region: '🌎 Latin America', note: 'Used much more than "bonito" in many countries – cute, lovely, nice.' },
    platicar: { region: '🇲🇽 Mexico & Central America', note: 'To chat. (Other places: conversar, charlar)' },
    plata: { region: '🌎 South America', note: 'Money (literally silver).' },
    lana: { region: '🇲🇽 Mexico', note: 'Money (literally wool).' },
    celular: { region: '🌎 Latin America', note: 'Cell phone. (Spain: móvil)' },
    computadora: { region: '🌎 Latin America', note: 'Computer. (Spain: ordenador)' },
    computadoras: { region: '🌎 Latin America', note: 'Computers. (Spain: ordenadores)' },
    caricaturas: { region: '🌎 Latin America', note: 'Cartoons. (Spain: dibujos animados)' },
    lentes: { region: '🌎 Latin America', note: 'Glasses. (Spain: gafas)' },
    jugo: { region: '🌎 Latin America', note: 'Juice. (Spain: zumo)' },
    manejar: { region: '🌎 Latin America', note: 'To drive. (Spain: conducir)' },
    departamento: { region: '🌎 Latin America', note: 'Apartment. (Spain: piso)' }
  };

  /* Spain-only words – flagged so you can stick to Latin American Spanish */
  const SPAIN = {
    vale: 'Spain: "okay". In Latin America say "está bien", "sale" (🇲🇽), "dale" (🇦🇷🇨🇴) or "ok".',
    guay: 'Spain: "cool". Latin America: chido (🇲🇽), chévere, bacano.',
    mola: 'Spain: "it\'s cool". Latin America: está padre / está chévere.',
    coche: 'Spain: "car". Latin America: carro / auto.',
    ordenador: 'Spain: "computer". Latin America: computadora.',
    móvil: 'Spain: "cell phone". Latin America: celular.',
    zumo: 'Spain: "juice". Latin America: jugo.',
    patata: 'Spain: "potato". Latin America: papa.',
    coger: '⚠️ In Spain = to take/grab. In Mexico & Argentina it\'s vulgar! Use "tomar" or "agarrar".',
    conducir: 'Used everywhere, but in Latin America "manejar" is more common for driving.',
    chaval: 'Spain: "kid/young guy". Latin America: chamaco (🇲🇽), chico.',
    currar: 'Spain: "to work". Mexico: chambear.',
    gafas: 'Spain (and Colombia): "glasses". Most of Latin America: lentes / anteojos.',
    piso: 'In Spain "piso" also means apartment. In Latin America it means floor/story: "departamento" = apartment.',
    vosotros: 'Spain only. Latin America uses "ustedes" for every "you all".',
    os: 'Spain only ("to you all"). Latin America uses "les / los / las".',
    vuestro: 'Spain only ("your", plural). Latin America: "su / de ustedes".',
    vale_: ''
  };

  function lookup(wordIn) {
    const w = wordIn.toLowerCase();
    if (DICT[w]) return DICT[w];
    // plurals & feminine forms
    const tries = [];
    if (w.endsWith('es')) tries.push(w.slice(0, -2));
    if (w.endsWith('s')) tries.push(w.slice(0, -1));
    if (w.endsWith('a')) tries.push(w.slice(0, -1) + 'o');
    if (w.endsWith('as')) tries.push(w.slice(0, -2) + 'o');
    if (w.endsWith('ita')) tries.push(w.slice(0, -3) + 'a');
    if (w.endsWith('ito')) tries.push(w.slice(0, -3) + 'o');
    for (const t of tries) if (DICT[t]) return Object.assign({ base: t }, DICT[t]);
    return null;
  }
  function slang(wordIn, sentence) {
    const w = wordIn.toLowerCase();
    if (SPAIN[w]) return { spain: true, note: SPAIN[w], region: '🇪🇸 Spain' };
    if (SLANG[w]) return SLANG[w];
    return null;
  }

  root.Lexicon = { DICT, POS, SLANG, SPAIN, lookup, slang };
})(typeof window !== 'undefined' ? window : globalThis);
