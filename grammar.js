/* =========================================================
   GRAMMAR ENGINE – conjugates verbs, figures out which verb
   form a word is, and explains why it's used.
   Latin American Spanish: "ustedes" is used for "you all"
   (the Spain-only "vosotros" form is detected but flagged).
   ========================================================= */
(function (root) {
  'use strict';

  // ---------- People (persons) ----------
  // index: 0 yo, 1 tú, 2 él/ella/usted, 3 nosotros, 4 vosotros (Spain), 5 ellos/ellas/ustedes
  const PERSONS = [
    { es: 'yo', en: 'I', pron: 'yo' },
    { es: 'tú', en: 'you (friendly)', pron: 'tú' },
    { es: 'él / ella / usted', en: 'he / she / you (formal)', pron: 'ella' },
    { es: 'nosotros', en: 'we', pron: 'nosotros' },
    { es: 'vosotros', en: 'you all (Spain only)', pron: 'vosotros' },
    { es: 'ellos / ellas / ustedes', en: 'they / you all', pron: 'ellos' }
  ];
  const CHART_ROWS = [0, 1, 2, 3, 5]; // Latin American chart (no vosotros)

  const TENSES = {
    presente:   { name: 'Present', es: 'presente', color: '#2b8a3e',
      why: 'Present tense: something happening now, a habit, or a fact. It can also talk about the near future ("Mañana salgo" = I leave tomorrow).' },
    preterito:  { name: 'Past (preterite)', es: 'pretérito', color: '#4263eb',
      why: 'Preterite (simple past): a finished action at a specific moment. It started and it ended: "Ayer comí tacos" = Yesterday I ate tacos.' },
    imperfecto: { name: 'Past (imperfect)', es: 'imperfecto', color: '#0c8599',
      why: 'Imperfect (ongoing past): background, descriptions, habits ("used to"), or something that was in progress: "Cuando era niña, vivía en Puebla."' },
    futuro:     { name: 'Future', es: 'futuro', color: '#1971c2',
      why: 'Future: "will do". In conversation it is also used to guess or wonder: "¿Dónde estará?" = I wonder where he is.' },
    condicional:{ name: 'Conditional', es: 'condicional', color: '#7048e8',
      why: 'Conditional: "would do". Used for polite requests ("¿Podría...?"), wishes, and "if" situations that are not real.' },
    subjPres:   { name: 'Present subjunctive', es: 'subjuntivo presente', color: '#5f3dc4',
      why: 'Subjunctive: the "wish / feeling / doubt" mood. It appears after words like "que", "ojalá", "para que" when someone wants, hopes, fears or doubts something: "Quiero que vengas" = I want you to come.' },
    subjImp:    { name: 'Past subjunctive', es: 'subjuntivo imperfecto', color: '#4c3a9e',
      why: 'Past subjunctive: the wish/doubt mood in the past, or imaginary "if" situations: "Si tuviera dinero, viajaría" = If I had money, I would travel.' },
    imperativo: { name: 'Command', es: 'imperativo', color: '#364fc7',
      why: 'Command (imperative): telling someone to do something: "¡Ven aquí!" = Come here!' },
    gerundio:   { name: '-ing form', es: 'gerundio', color: '#0c8599',
      why: 'Gerund (-ando / -iendo = "-ing"). Usually with "estar" for something happening right now: "Estoy comiendo" = I am eating.' },
    participio: { name: 'Past participle', es: 'participio', color: '#5c940d',
      why: 'Past participle (-ado / -ido = "-ed"). With "haber" it makes "have done" ("He comido" = I have eaten). Alone it can work as an adjective ("cansado" = tired).' },
    infinitivo: { name: 'Infinitive (base form)', es: 'infinitivo', color: '#495057',
      why: 'Infinitive: the dictionary form ("to do"). Used after another verb ("Quiero bailar"), after prepositions ("para comer"), or in "ir a + infinitive" (going to).' }
  };
  const CHART_TENSES = ['presente', 'preterito', 'imperfecto', 'futuro', 'condicional', 'subjPres', 'subjImp'];

  // ---------- Verb list (infinitive → English) ----------
  const VERB_EN = {
    abrir:'to open', aburrir:'to bore', acabar:'to finish / to have just (acabar de)', aceptar:'to accept', acompañar:'to go with', acordar:'to agree / (acordarse) to remember',
    acostar:'to put to bed / (acostarse) to go to bed', agradecer:'to thank', ahorrar:'to save (money)', alcanzar:'to reach', almorzar:'to eat lunch', alquilar:'to rent', amar:'to love',
    andar:'to walk / to go around', aparecer:'to appear', aprender:'to learn', apurar:'to hurry (apúrate = hurry up)', arreglar:'to fix / to tidy', atender:'to attend to / serve', avisar:'to let know / warn',
    ayudar:'to help', bailar:'to dance', bajar:'to go down / to lower', bañar:'to bathe', beber:'to drink', besar:'to kiss', buscar:'to look for', caber:'to fit', caer:'to fall',
    callar:'to be quiet', cambiar:'to change', caminar:'to walk', cansar:'to tire', cantar:'to sing', casar:'to marry (casarse = to get married)', celebrar:'to celebrate', cenar:'to have dinner',
    cerrar:'to close', chismear:'to gossip', cocinar:'to cook', comenzar:'to begin', comer:'to eat', compartir:'to share', comprar:'to buy', comprender:'to understand', conducir:'to drive (LatAm: manejar)',
    confesar:'to confess', conocer:'to know (a person/place), to meet', conseguir:'to get / to manage to', construir:'to build', contar:'to tell / to count', contestar:'to answer', continuar:'to continue',
    correr:'to run', costar:'to cost', crecer:'to grow', creer:'to believe / to think', cruzar:'to cross', cuidar:'to take care of', cumplir:'to fulfill / to turn (years old)', dar:'to give',
    deber:'to owe / should', decidir:'to decide', decir:'to say / to tell', dejar:'to leave / to let', desaparecer:'to disappear', desayunar:'to have breakfast', descansar:'to rest', descubrir:'to discover',
    desear:'to wish / to want', despertar:'to wake (despertarse = to wake up)', destruir:'to destroy', devolver:'to give back', dibujar:'to draw', disculpar:'to excuse (disculpe = excuse me)', divertir:'to amuse (divertirse = to have fun)',
    doler:'to hurt', dormir:'to sleep', dudar:'to doubt', echar:'to throw / to throw out', elegir:'to choose', empezar:'to start', enamorar:'to make fall in love (enamorarse = to fall in love)', encantar:'to love (something) / to delight',
    encontrar:'to find', enojar:'to anger (enojarse = to get angry)', enseñar:'to teach / to show', entender:'to understand', entrar:'to enter', entregar:'to hand over / deliver', escapar:'to escape', escoger:'to choose',
    escribir:'to write', escuchar:'to listen', esperar:'to wait / to hope', estar:'to be (location, feelings, states)', estudiar:'to study', explicar:'to explain', extrañar:'to miss (someone)', faltar:'to be missing / lacking',
    felicitar:'to congratulate', firmar:'to sign', ganar:'to win / to earn', gastar:'to spend', gritar:'to shout', gustar:'to be pleasing (me gusta = I like)', haber:'to have (helper verb) / hay = there is',
    hablar:'to speak / to talk', hacer:'to do / to make', importar:'to matter', intentar:'to try', invitar:'to invite', ir:'to go', jugar:'to play', juntar:'to gather', lavar:'to wash', leer:'to read',
    levantar:'to lift (levantarse = to get up)', limpiar:'to clean', llamar:'to call (llamarse = to be named)', llegar:'to arrive', llenar:'to fill', llevar:'to carry / to take / to wear', llorar:'to cry', llover:'to rain',
    lograr:'to achieve', mandar:'to send / to order', manejar:'to drive (LatAm)', mantener:'to maintain / to support', matar:'to kill', mentir:'to lie (tell lies)', merecer:'to deserve', meter:'to put in', mirar:'to look at / to watch',
    molestar:'to bother', morir:'to die', mostrar:'to show', mover:'to move', nacer:'to be born', nadar:'to swim', necesitar:'to need', obedecer:'to obey', obtener:'to obtain', odiar:'to hate', ofrecer:'to offer', oír:'to hear',
    olvidar:'to forget', ordenar:'to order / to tidy', pagar:'to pay', parar:'to stop', parecer:'to seem', pasar:'to happen / to pass / to spend (time)', pasear:'to go for a walk', pedir:'to ask for / to order',
    pelear:'to fight', pensar:'to think', perder:'to lose', perdonar:'to forgive', permitir:'to allow', pertenecer:'to belong', platicar:'to chat (LatAm)', poder:'can / to be able to', poner:'to put',
    preferir:'to prefer', preguntar:'to ask (a question)', preocupar:'to worry (preocuparse = to worry)', preparar:'to prepare', presentar:'to introduce / present', probar:'to try / to taste', prometer:'to promise',
    quedar:'to stay / to remain / to be left', quejar:'(quejarse) to complain', querer:'to want / to love', quitar:'to take away / take off', recibir:'to receive', recoger:'to pick up', recordar:'to remember',
    regalar:'to give (as a gift)', regresar:'to return / come back', reír:'to laugh', repetir:'to repeat', respetar:'to respect', responder:'to answer', robar:'to steal', romper:'to break', saber:'to know (facts) / to know how',
    sacar:'to take out', salir:'to leave / to go out', saludar:'to greet', secar:'to dry', seguir:'to follow / to continue', sentar:'to seat (sentarse = to sit down)', sentir:'to feel / to be sorry', ser:'to be (identity, description)',
    servir:'to serve / to be useful', soltar:'to let go', sonar:'to sound / to ring', soñar:'to dream', subir:'to go up / to climb', sufrir:'to suffer', tardar:'to take (time) / to be late', temer:'to fear',
    tener:'to have', terminar:'to finish', tirar:'to throw / to throw away', tocar:'to touch / to play (instrument) / to knock', tomar:'to take / to drink', trabajar:'to work', traducir:'to translate', traer:'to bring',
    tratar:'to try / to treat', usar:'to use', vender:'to sell', venir:'to come', ver:'to see / to watch', vestir:'to dress (vestirse = to get dressed)', viajar:'to travel', visitar:'to visit', vivir:'to live',
    volar:'to fly', volver:'to return / (volver a) to do again', abrazar:'to hug', apostar:'to bet', asustar:'to scare', correr2:'', cuidarse:'', chambear:'to work (Mexico slang)', agarrar:'to grab / take (LatAm)',
    jalar:'to pull (Mexico)', rentar:'to rent (Mexico)', checar:'to check (Mexico)', ganar2:'', cobrar:'to charge (money)', ocurrir:'to occur / happen', existir:'to exist', esconder:'to hide', fingir:'to pretend',
    casarse2:'', sonreír:'to smile', recomendar:'to recommend', ofender:'to offend', lastimar:'to hurt (someone)', engañar:'to deceive / cheat on', vengar:'(vengarse) to take revenge', arrepentir:'(arrepentirse) to regret',
    atrever:'(atreverse) to dare', burlar:'(burlarse) to make fun of', portar:'(portarse) to behave', equivocar:'(equivocarse) to be wrong', acercar:'to bring closer (acercarse = to approach)', alejar:'to move away',
    correr3:'', despedir:'to fire / (despedirse) to say goodbye', tocar2:'', probarse:'', quedarse:'', apagar:'to turn off', prender:'to turn on (LatAm)', encender:'to turn on / light', picar:'to sting / to be spicy',
    aguantar:'to put up with / to hold on', cargar:'to carry / to charge', colgar:'to hang up', llenarse:'', convertir:'to convert (convertirse en = to become)', salvar:'to save (a life)', crear:'to create', dirigir:'to direct',
    proteger:'to protect', advertir:'to warn', pegar:'to glue / to stick / to hit', alegrar:'to make happy (me alegra que… = I\'m glad that…)', exagerar:'to exaggerate', bendecir:'to bless', voltear:'to turn (around) (LatAm)', doblar:'to turn (a corner) / to fold', negociar:'to negotiate', abordar:'to board', detener:'to stop / to detain (detenerse = to stop)', aconsejar:'to advise', dedicar:'to dedicate (¿A qué te dedicas? = What do you do for a living?)', conversar:'to talk, converse', mejorar:'to improve', notar:'to notice (se nota = it shows)', aprovechar:'to take advantage / make the most of', charlar:'to chat', chatear:'to chat online', bienvenir:'', bastar:'to be enough (¡basta! = enough!)', atrapar:'to catch / trap', morder:'to bite', enterar:'(enterarse) to find out', fijar:'to fix / (fijarse) to notice', bromear:'to joke', preocuparse2:'', gritar2:'', pasar2:'', ofrecerse:'', exigir:'to demand', corregir:'to correct', practicar:'to practice', pronunciar:'to pronounce', contar2:''
  };
  Object.keys(VERB_EN).forEach(k => { if (!VERB_EN[k]) delete VERB_EN[k]; });

  // ---------- Irregular verb specs ----------
  // sc: stem change ('ie','ue','i','uue'); yo: irregular yo present; pret: strong preterite stem;
  // fut: future stem; impt: tú command; part: participle; ger: gerund; zc: c→zc; full: whole-tense overrides
  const IRR = {
    ser: { impt: 'sé', full: {
      presente: ['soy','eres','es','somos','sois','son'], preterito: ['fui','fuiste','fue','fuimos','fuisteis','fueron'],
      imperfecto: ['era','eras','era','éramos','erais','eran'], subjPres: ['sea','seas','sea','seamos','seáis','sean'] } },
    estar: { pret: 'estuv', full: {
      presente: ['estoy','estás','está','estamos','estáis','están'], subjPres: ['esté','estés','esté','estemos','estéis','estén'] } },
    ir: { impt: 've', ger: 'yendo', full: {
      presente: ['voy','vas','va','vamos','vais','van'], preterito: ['fui','fuiste','fue','fuimos','fuisteis','fueron'],
      imperfecto: ['iba','ibas','iba','íbamos','ibais','iban'], subjPres: ['vaya','vayas','vaya','vayamos','vayáis','vayan'] } },
    haber: { pret: 'hub', fut: 'habr', full: {
      presente: ['he','has','ha','hemos','habéis','han'], subjPres: ['haya','hayas','haya','hayamos','hayáis','hayan'] } },
    dar: { full: {
      presente: ['doy','das','da','damos','dais','dan'], preterito: ['di','diste','dio','dimos','disteis','dieron'],
      subjPres: ['dé','des','dé','demos','deis','den'] } },
    ver: { part: 'visto', subjStem: 've', full: {
      presente: ['veo','ves','ve','vemos','veis','ven'], preterito: ['vi','viste','vio','vimos','visteis','vieron'],
      imperfecto: ['veía','veías','veía','veíamos','veíais','veían'] } },
    saber: { yo: 'sé', pret: 'sup', fut: 'sabr', subjStem: 'sep' },
    caber: { yo: 'quepo', pret: 'cup', fut: 'cabr' },
    hacer: { yo: 'hago', pret: 'hic', fut: 'har', impt: 'haz', part: 'hecho' },
    decir: { yo: 'digo', sc: 'i', pret: 'dij', fut: 'dir', impt: 'di', part: 'dicho' },
    poder: { sc: 'ue', pret: 'pud', fut: 'podr', ger: 'pudiendo' },
    poner: { yo: 'pongo', pret: 'pus', fut: 'pondr', impt: 'pon', part: 'puesto' },
    querer: { sc: 'ie', pret: 'quis', fut: 'querr' },
    tener: { yo: 'tengo', sc: 'ie', pret: 'tuv', fut: 'tendr', impt: 'ten' },
    mantener: { yo: 'mantengo', sc: 'ie', pret: 'mantuv', fut: 'mantendr', impt: 'mantén' },
    obtener: { yo: 'obtengo', sc: 'ie', pret: 'obtuv', fut: 'obtendr', impt: 'obtén' },
    venir: { yo: 'vengo', sc: 'ie', pret: 'vin', fut: 'vendr', impt: 'ven' },
    bendecir: { yo: 'bendigo', sc: 'i', pret: 'bendij', impt: 'bendice', part: 'bendecido' },
    detener: { yo: 'detengo', sc: 'ie', pret: 'detuv', fut: 'detendr', impt: 'detén' },
    salir: { yo: 'salgo', fut: 'saldr', impt: 'sal' },
    traer: { yo: 'traigo', pret: 'traj' },
    caer: { yo: 'caigo' },
    oír: { full: { presente: ['oigo','oyes','oye','oímos','oís','oyen'] }, yo: 'oigo' },
    reír: { full: { presente: ['río','ríes','ríe','reímos','reís','ríen'], preterito: ['reí','reíste','rio','reímos','reísteis','rieron'],
      subjPres: ['ría','rías','ría','riamos','riáis','rían'] }, ger: 'riendo', part: 'reído', fut: 'reir' },
    sonreír: { full: { presente: ['sonrío','sonríes','sonríe','sonreímos','sonreís','sonríen'], preterito: ['sonreí','sonreíste','sonrió','sonreímos','sonreísteis','sonrieron'],
      subjPres: ['sonría','sonrías','sonría','sonriamos','sonriáis','sonrían'] }, ger: 'sonriendo', part: 'sonreído', fut: 'sonreir' },
    conducir: { zc: true, pret: 'conduj' }, traducir: { zc: true, pret: 'traduj' },
    andar: { pret: 'anduv' },
    conocer: { zc: true }, parecer: { zc: true }, ofrecer: { zc: true }, agradecer: { zc: true }, crecer: { zc: true },
    nacer: { zc: true }, merecer: { zc: true }, obedecer: { zc: true }, desaparecer: { zc: true }, aparecer: { zc: true }, pertenecer: { zc: true },
    pensar: { sc: 'ie' }, cerrar: { sc: 'ie' }, empezar: { sc: 'ie' }, comenzar: { sc: 'ie' }, entender: { sc: 'ie' }, perder: { sc: 'ie' },
    sentir: { sc: 'ie' }, preferir: { sc: 'ie' }, mentir: { sc: 'ie' }, despertar: { sc: 'ie' }, sentar: { sc: 'ie' }, confesar: { sc: 'ie' },
    divertir: { sc: 'ie' }, advertir: { sc: 'ie' }, morder: { sc: 'ue' }, recomendar: { sc: 'ie' }, atender: { sc: 'ie' }, encender: { sc: 'ie' }, arrepentir: { sc: 'ie' }, convertir: { sc: 'ie' },
    poder_: {},
    contar: { sc: 'ue' }, costar: { sc: 'ue' }, dormir: { sc: 'ue' }, encontrar: { sc: 'ue' }, morir: { sc: 'ue', part: 'muerto' }, mostrar: { sc: 'ue' },
    mover: { sc: 'ue' }, probar: { sc: 'ue' }, recordar: { sc: 'ue' }, soñar: { sc: 'ue' }, sonar: { sc: 'ue' }, volar: { sc: 'ue' }, acordar: { sc: 'ue' },
    acostar: { sc: 'ue' }, almorzar: { sc: 'ue' }, llover: { sc: 'ue' }, doler: { sc: 'ue' }, soltar: { sc: 'ue' }, apostar: { sc: 'ue' }, colgar: { sc: 'ue' },
    volver: { sc: 'ue', part: 'vuelto' }, devolver: { sc: 'ue', part: 'devuelto' },
    pedir: { sc: 'i' }, repetir: { sc: 'i' }, servir: { sc: 'i' }, seguir: { sc: 'i' }, conseguir: { sc: 'i' }, vestir: { sc: 'i' }, elegir: { sc: 'i' },
    despedir: { sc: 'i' }, corregir: { sc: 'i' },
    jugar: { sc: 'uue' },
    escribir: { part: 'escrito' }, abrir: { part: 'abierto' }, romper: { part: 'roto' }, descubrir: { part: 'descubierto' },
    continuar: { full: { presente: ['continúo','continúas','continúa','continuamos','continuáis','continúan'], subjPres: ['continúe','continúes','continúe','continuemos','continuéis','continúen'] }, impt: 'continúa' }
  };
  delete IRR.poder_;

  const END = {
    presente:   { ar: ['o','as','a','amos','áis','an'], er: ['o','es','e','emos','éis','en'], ir: ['o','es','e','imos','ís','en'] },
    preterito:  { ar: ['é','aste','ó','amos','asteis','aron'], er: ['í','iste','ió','imos','isteis','ieron'], ir: ['í','iste','ió','imos','isteis','ieron'] },
    imperfecto: { ar: ['aba','abas','aba','ábamos','abais','aban'], er: ['ía','ías','ía','íamos','íais','ían'], ir: ['ía','ías','ía','íamos','íais','ían'] },
    subjPres:   { ar: ['e','es','e','emos','éis','en'], er: ['a','as','a','amos','áis','an'], ir: ['a','as','a','amos','áis','an'] }
  };
  const FUT_END = ['é','ás','á','emos','éis','án'];
  const COND_END = ['ía','ías','ía','íamos','íais','ían'];
  const STRONG_END = ['e','iste','o','imos','isteis','ieron'];
  const VOWELS = 'aeiouáéíóú';

  function stripAccents(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ñ/g, 'ñ'); }
  function norm(s) { // lowercase, remove accents but keep ñ
    return s.toLowerCase().replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ');
  }

  function changeLast(stem, from, to) {
    const i = stem.lastIndexOf(from);
    if (i < 0) return stem;
    return stem.slice(0, i) + to + stem.slice(i + from.length);
  }
  function stemChanged(stem, sc) {
    if (sc === 'ie') return changeLast(stem, 'e', 'ie');
    if (sc === 'ue') return changeLast(stem, 'o', 'ue');
    if (sc === 'i') return changeLast(stem, 'e', 'i');
    if (sc === 'uue') return changeLast(stem, 'u', 'ue');
    return stem;
  }
  function stemWeak(stem, sc) { // -ir verbs: e→i, o→u in some forms
    if (sc === 'ie' || sc === 'i') return changeLast(stem, 'e', 'i');
    if (sc === 'ue') return changeLast(stem, 'o', 'u');
    return stem;
  }

  // join a stem and an ending, applying spelling rules
  function join(stem, end, inf) {
    const e0 = end[0];
    const soft = e0 === 'e' || e0 === 'é';
    const hard = e0 === 'a' || e0 === 'o' || e0 === 'á' || e0 === 'ó';
    if (/car$/.test(inf) && soft) stem = stem.replace(/c$/, 'qu');
    else if (/gar$/.test(inf) && soft) stem = stem.replace(/g$/, 'gu');
    else if (/zar$/.test(inf) && soft) stem = stem.replace(/z$/, 'c');
    else if (/g(e|i)r$/.test(inf) && hard) stem = stem.replace(/g$/, 'j');
    else if (/guir$/.test(inf) && hard) stem = stem.replace(/gu$/, 'g');
    // -uir verbs (construir, destruir): add y before a / e / o
    if (/[^g]uir$/.test(inf) && /u$/.test(stem) && (hard || soft)) stem = stem + 'y';
    // vowel-ending stems (leer, creer, caer, traer, oír, construir)
    const sv = stem.length && VOWELS.includes(stem[stem.length - 1]) && !/(ar)$/.test(inf) && !/[gq]u$/.test(stem);
    if (sv) {
      if (end === 'ió') end = 'yó';
      else if (end === 'ieron') end = 'yeron';
      else if (end === 'iendo') end = 'yendo';
      else if (!/u$/.test(stem) && /^i(ste|mos|steis|do)$/.test(end)) end = 'í' + end.slice(1);
    }
    return stem + end;
  }

  const cache = {};
  function conjugate(infIn) {
    let inf = infIn.toLowerCase().trim();
    let reflexive = false;
    if (/(ar|er|ir|ír)se$/.test(inf)) { inf = inf.slice(0, -2); reflexive = true; }
    if (cache[inf]) return Object.assign({}, cache[inf], { reflexive });
    if (!/(ar|er|ir|ír)$/.test(inf)) return null;
    const spec = IRR[inf] || {};
    const type = inf.endsWith('ar') ? 'ar' : inf.endsWith('er') ? 'er' : 'ir';
    const stem = inf.slice(0, -2);
    const sc = spec.sc;
    const out = { inf, type, spec };

    // present
    const pres = END.presente[type].map((e, p) => {
      let s = stem;
      if (sc && [0, 1, 2, 5].includes(p)) s = stemChanged(stem, sc);
      let f = join(s, e, inf);
      return f;
    });
    if (spec.zc) pres[0] = stem.replace(/c$/, 'zc') + 'o';
    if (spec.yo) pres[0] = spec.yo;
    out.presente = (spec.full && spec.full.presente) || pres;

    // preterite
    let pret;
    if (spec.pret) {
      pret = STRONG_END.map((e, p) => {
        let end = e;
        if (p === 5 && /j$/.test(spec.pret)) end = 'eron';
        return spec.pret + end;
      });
      if (inf === 'hacer') pret[2] = 'hizo';
    } else {
      pret = END.preterito[type].map((e, p) => {
        let s = stem;
        if (type === 'ir' && sc && sc !== 'uue' && (p === 2 || p === 5)) s = stemWeak(stem, sc);
        return join(s, e, inf);
      });
    }
    out.preterito = (spec.full && spec.full.preterito) || pret;

    // imperfect
    out.imperfecto = (spec.full && spec.full.imperfecto) ||
      END.imperfecto[type].map(e => stem + e);

    // future & conditional
    const fs = spec.fut || stripAccents(inf);
    out.futuro = FUT_END.map(e => fs + e);
    out.condicional = COND_END.map(e => fs + e);

    // present subjunctive
    let subj;
    const subjEnds = END.subjPres[type];
    if (spec.subjStem) subj = subjEnds.map(e => spec.subjStem + e);
    else if (spec.yo || spec.zc) {
      const ys = (spec.yo || out.presente[0]).replace(/o$/, '');
      subj = subjEnds.map(e => ys + e);
    } else {
      subj = subjEnds.map((e, p) => {
        let s = stem;
        if (sc && [0, 1, 2, 5].includes(p)) s = stemChanged(stem, sc);
        else if (sc && type === 'ir' && sc !== 'uue') s = stemWeak(stem, sc);
        return join(s, e, inf);
      });
    }
    out.subjPres = (spec.full && spec.full.subjPres) || subj;

    // past subjunctive (from 3rd person plural preterite)
    const base = out.preterito[5].replace(/ron$/, '');
    out.subjImp = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, p) => {
      if (p === 3) return base.replace(/([ae])$/, m => (m === 'a' ? 'á' : 'é')) + e;
      return base + e;
    });

    // gerund & participle
    if (spec.ger) out.gerundio = spec.ger;
    else if (type === 'ar') out.gerundio = stem + 'ando';
    else {
      let s = stem;
      if (type === 'ir' && sc && sc !== 'uue') s = stemWeak(stem, sc);
      out.gerundio = join(s, 'iendo', inf);
    }
    if (spec.part) out.participio = spec.part;
    else if (type === 'ar') out.participio = stem + 'ado';
    else out.participio = join(stem, 'ido', inf);

    // commands (imperative) – Latin American set
    out.imperativo = {
      tu: spec.impt || out.presente[2],
      tuNeg: 'no ' + out.subjPres[1],
      usted: out.subjPres[2],
      nosotros: inf === 'ir' ? 'vamos' : out.subjPres[3],
      ustedes: out.subjPres[5]
    };
    cache[inf] = out;
    return Object.assign({}, out, { reflexive });
  }

  // ---------- Reverse lookup: form → possible verbs ----------
  let FORM_MAP = null, FORM_MAP_N = null;
  function addForm(map, form, info) {
    const k = form.toLowerCase();
    (map[k] = map[k] || []).push(info);
  }
  function buildFormMap() {
    FORM_MAP = {}; FORM_MAP_N = {};
    Object.keys(VERB_EN).forEach(inf => {
      const c = conjugate(inf);
      if (!c) return;
      const add = (form, tense, p) => {
        addForm(FORM_MAP, form, { inf, tense, p });
        addForm(FORM_MAP_N, norm(form), { inf, tense, p });
      };
      CHART_TENSES.forEach(t => c[t].forEach((f, p) => add(f, t, p)));
      add(c.imperativo.tu, 'imperativo', 1);
      add(c.gerundio, 'gerundio', -1);
      add(c.participio, 'participio', -1);
      ['a','o','as','os'].forEach(suf => { // participles used as adjectives: cansada, perdidos
        if (/o$/.test(c.participio) && suf !== 'o') add(c.participio.replace(/o$/, suf), 'participio', -1);
      });
      add(inf, 'infinitivo', -1);
    });
    addForm(FORM_MAP, 'hay', { inf: 'haber', tense: 'presente', p: 2, special: 'hay' });
    addForm(FORM_MAP_N, 'hay', { inf: 'haber', tense: 'presente', p: 2, special: 'hay' });
  }

  // dedupe identical inf+tense+p entries
  function uniq(list) {
    const seen = {}; return list.filter(m => { const k = m.inf + m.tense + m.p; if (seen[k]) return false; seen[k] = 1; return true; });
  }

  const CLITICS = ['nos', 'los', 'las', 'les', 'me', 'te', 'se', 'lo', 'la', 'le'];
  function lookupForms(wordIn) {
    if (!FORM_MAP) buildFormMap();
    const w = wordIn.toLowerCase();
    let m = FORM_MAP[w];
    if (m) return { matches: uniq(m), clitics: [] };
    // attached pronouns: dímelo, levántate, verte, diciéndome
    let stem = w, clitics = [];
    for (let k = 0; k < 3; k++) {
      const c = CLITICS.find(c => stem.length > c.length + 1 && stem.endsWith(c));
      if (!c) break;
      stem = stem.slice(0, -c.length); clitics.unshift(c);
      let plain = norm(stem);
      // nosotros commands drop the final -s before "nos": vámonos, sentémonos
      if (c === 'nos' && !FORM_MAP_N[plain] && FORM_MAP_N[plain + 's']) { stem = stem + 's'; plain = plain + 's'; }
      const cand = (FORM_MAP[stem] || FORM_MAP_N[plain] || []).filter(x =>
        ['infinitivo', 'gerundio', 'imperativo'].includes(x.tense) || (x.tense === 'subjPres' && [2, 3, 5].includes(x.p)) || (x.inf === 'ir' && x.tense === 'presente' && x.p === 3));
      if (cand.length) {
        // attached pronoun + subjunctive form = usted/ustedes/nosotros command
        return { matches: uniq(cand).map(x => x.tense === 'subjPres' ? Object.assign({}, x, { tense: 'imperativo', cmd: true }) : x), clitics };
      }
    }
    m = FORM_MAP_N[norm(w)];
    if (m) return { matches: uniq(m), clitics: [], fuzzy: true };
    return { matches: [], clitics: [] };
  }

  // ---------- Subject pronouns → person ----------
  const SUBJ = { yo: 0, 'tú': 1, tu: -1, 'él': 2, ella: 2, usted: 2, nosotros: 3, nosotras: 3, vosotros: 4, ellos: 5, ellas: 5, ustedes: 5 };
  const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];

  // ---------- Words that are usually NOT verbs even if they look like one ----------
  const NOT_VERB_FIRST = new Set(['como','para','entre','sobre','casa','nada','bajo','cara','solo','sola','claro','mientras','hasta','cuento',
    'libro','paso','vino','vela','amo','dura','mañana','llama','cuenta','vuelta','media','medio','ama','llamada','pena','cocina','baile',
    'canto','beso','abrazo','ayuda','pelea','queja','trabajo','viaje','mira','bueno','baja','trato','cambio','regalo','juego','sueño',
    'miedo','regreso','salida','comida','bebida','cita','gusto','verdad','entrada','caso','pase','carta','lado','vida','visita','cena',
    'pasado','querido','querida','llegada','dicho','hecho','puesto','partido','mando','par','pago','uso','fin','vale','plato','tienda','prueba',
    'recuerdo','olvido','nací','la','las','los','lo','le','les','se','me','te','nos','pues','di','sé','ve','dé','ay','oye','era','fue','ser','salgo']);
  // (words at the end of that list that ARE really verbs get handled by removing them from the non-verb check below)
  ['di','sé','ve','dé','oye','era','fue','ser','salgo','mira','nací'].forEach(w => NOT_VERB_FIRST.delete(w));

  const PAST_HINTS = ['ayer', 'anoche', 'anteayer', 'pasado', 'pasada', 'de repente', 'una vez', 'hace', 'en ese momento', 'luego', 'entonces', 'después'];
  const IMPF_HINTS = ['siempre', 'todos los días', 'cuando era', 'mientras', 'antes', 'de niño', 'de niña', 'había una vez', 'a veces', 'cada'];
  const FUT_HINTS = ['mañana', 'esta noche', 'el próximo', 'la próxima', 'luego', 'pronto', 'al rato'];

  function tokenize(text) {
    // returns tokens: {t: word or punctuation, w: true if word}
    const out = [];
    const re = /([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:'[A-Za-z]+)?)|([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/g;
    let m;
    while ((m = re.exec(text))) out.push(m[1] ? { t: m[1], w: true } : { t: m[2], w: false });
    return out;
  }
  function wordsOf(text) { return tokenize(text).filter(t => t.w).map(t => t.t); }

  function personLabel(p, words) {
    if (p < 0) return '';
    if (p === 2 && words) {
      if (words.includes('usted')) return 'usted (you, formal)';
      if (words.includes('ella')) return 'ella (she)';
      if (words.includes('él')) return 'él (he)';
    }
    if (p === 5 && words && words.includes('ustedes')) return 'ustedes (you all)';
    return PERSONS[p].es + ' (' + PERSONS[p].en + ')';
  }

  /* analyze the word at index wi (index into words array) within a sentence */
  function analyzeVerb(sentence, wi) {
    const words = wordsOf(sentence);
    const lw = words.map(w => w.toLowerCase());
    const word = lw[wi];
    if (!word) return null;
    const res = lookupForms(word);
    if (!res.matches.length) return null;
    const prev = lw[wi - 1] || '', prev2 = lw[wi - 2] || '', next = lw[wi + 1] || '', next2 = lw[wi + 2] || '';
    const sentLow = ' ' + lw.join(' ') + ' ';
    let matches = res.matches.slice();

    // score each interpretation
    const subjPrev = lw.slice(Math.max(0, wi - 3), wi).map(w => SUBJ[w]).filter(v => v !== undefined && v >= 0);
    const hasSubj = subjPrev.length ? subjPrev[subjPrev.length - 1] : (SUBJ[next] !== undefined ? SUBJ[next] : null);
    const before_ = tokensBefore(sentence, wi);
    const inQuestion = /¿[^?]*$/.test(before_);
    const startOfSentence = wi === 0 || /[¡!.?]\s*$/.test(before_);
    matches.forEach(m => {
      let s = 0;
      const order = ['presente','preterito','imperfecto','futuro','imperativo','subjPres','condicional','subjImp','infinitivo','gerundio','participio'];
      s -= order.indexOf(m.tense) * 0.1;
      if (hasSubj !== null && m.p === hasSubj) s += 3;
      if (hasSubj !== null && m.p >= 0 && m.p !== hasSubj) s -= 1;
      if (m.p === 4) s -= 4; // vosotros: Spain only
      if (hasSubj === null && m.p === 2) s += 0.2; // yo/él share a form: without 'yo', él/ella is more likely
      if (m.tense === 'preterito' && PAST_HINTS.some(h => sentLow.includes(' ' + h + ' '))) s += 1.5;
      if (m.tense === 'imperfecto' && IMPF_HINTS.some(h => sentLow.includes(' ' + h))) s += 1.5;
      if ((m.tense === 'subjPres' || m.tense === 'subjImp') && (/ que $/.test(' ' + lw.slice(Math.max(0, wi - 3), wi).join(' ') + ' ') || lw.slice(0, wi).includes('ojalá') || lw.slice(0, wi).includes('que'))) s += 2;
      if ((m.tense === 'subjPres' || m.tense === 'subjImp') && !lw.slice(0, wi).some(w => ['que','ojalá','si','cuando','aunque','quizás','tal'].includes(w))) s -= 2;
      if (m.tense === 'subjImp' && lw.slice(0, wi).includes('si')) s += 1.5;
      if (m.tense === 'imperativo' && startOfSentence && hasSubj === null) s += 2.5;
      if (m.tense === 'imperativo' && !startOfSentence) s -= 1;
      if (m.tense === 'imperativo' && inQuestion) s -= 3; // questions aren't commands
      if (m.cmd) s += 2;
      if (m.tense === 'participio' && ['he','has','ha','hemos','han','había','habías','habían','habíamos','haya','hubiera'].includes(prev)) s += 3;
      if (m.tense === 'infinitivo') s += 0.5;
      if (m.special === 'hay') s += 5;
      s += ({ sentir: 0.3, creer: 0.3, saber: 0.2, ver: 0.1, contar: 0.1, comer: 0.05 })[m.inf] || 0;
      if (/^fu(i|e|iste|imos|eron|era|eras|éramos|eran|ese|eses|esen)$/.test(word)) {
        const goes = ['a', 'al', 'de', 'con', 'para'].includes(next);
        if (m.inf === 'ir') s += goes ? 0.6 : -0.2;
        if (m.inf === 'ser') s += goes ? -0.2 : 0.4;
      }
      m.score = s;
    });
    matches.sort((a, b) => b.score - a.score);
    let best = matches[0];
    // commands that borrow the subjunctive form: "No te enojes", "Empecemos", "Pruebe la roja"
    const ss = sentenceStart(sentence, wi);
    const lead = lw.slice(ss, wi);
    const CL = ['no', 'me', 'te', 'se', 'le', 'les', 'lo', 'la', 'nos', 'los', 'las', 'pues', 'mejor', 'y', 'pero', 'ya'];
    let negCommand = false;
    if (best.tense === 'subjPres' && lead.every(w => CL.includes(w))) {
      const neg = lead.includes('no');
      const c = matches.find(m => m.tense === 'subjPres' && ([2, 3, 5].includes(m.p) || (m.p === 1 && neg)));
      if (c) { negCommand = neg; best = Object.assign({}, c, { tense: 'imperativo', cmd: true, neg }); matches = [best].concat(matches.filter(m => m !== c)); }
    }
    if (best.inf === 'ir' && best.tense === 'presente' && best.p === 3 && res.clitics.includes('nos')) { best = Object.assign({}, best, { tense: 'imperativo', cmd: true }); matches = [best].concat(matches.slice(1)); }

    // constructions (verb phrases)
    let construction = null;
    const inflOf = w => { const r = lookupForms(w); return r.matches; };
    const isInf = w => inflOf(w).some(x => x.tense === 'infinitivo');
    const isPart = w => inflOf(w).some(x => x.tense === 'participio');
    const isGer = w => inflOf(w).some(x => x.tense === 'gerundio');
    const is = (w, inf) => inflOf(w).some(x => x.inf === inf && x.tense !== 'infinitivo');
    if (best.inf === 'haber' && best.special !== 'hay' && isPart(next)) construction = perfectOf(best, next);
    else if (best.tense === 'participio' && is(prev, 'haber')) construction = perfectOf(inflOf(prev).find(x => x.inf === 'haber'), word);
    else if (best.inf === 'ir' && next === 'a' && isInf(next2)) construction = nearFuture(best, next2);
    else if (best.tense === 'infinitivo' && prev === 'a' && is(prev2, 'ir')) construction = nearFuture(inflOf(prev2).find(x => x.inf === 'ir'), word);
    else if (best.inf === 'estar' && isGer(next)) construction = progressive(next);
    else if (best.tense === 'gerundio' && is(prev, 'estar')) construction = progressive(word);
    else if (best.inf === 'tener' && next === 'que') construction = { name: 'tener que + verb', en: 'have to', why: '"Tener que" + infinitive = to HAVE TO do something (obligation). "Tengo que irme" = I have to go.' };
    else if (best.tense === 'infinitivo' && prev === 'que' && is(prev2, 'tener')) construction = { name: 'tener que + verb', en: 'have to', why: 'This infinitive follows "tener que" = have to. The "tener" part changes for the person; this part stays in the base form.' };
    else if (best.special === 'hay' && next === 'que') construction = { name: 'hay que + verb', en: 'one must', why: '"Hay que" + infinitive = "you have to / one must" (general, no specific person).' };
    else if (best.inf === 'acabar' && next === 'de') construction = { name: 'acabar de + verb', en: 'just did', why: '"Acabar de" + infinitive = to have JUST done something. "Acabo de llegar" = I just arrived.' };
    else if (best.inf === 'volver' && next === 'a' && isInf(next2)) construction = { name: 'volver a + verb', en: 'do again', why: '"Volver a" + infinitive = to do something AGAIN. "No vuelvas a hacerlo" = Don\'t do it again.' };
    else if (best.tense === 'infinitivo' && ['poder','querer','deber','necesitar','saber','preferir','pensar','esperar','desear','intentar'].some(v => is(prev, v)))
      construction = { name: 'verb + infinitive', en: '', why: 'When two verbs are together, only the first one changes for the person. The second stays in the base form (infinitive): "Quiero bailar" = I want to dance.' };

    // subjunctive trigger
    let trigger = null;
    if (best.tense === 'subjPres' || best.tense === 'subjImp') {
      const before = lw.slice(0, wi);
      if (before.includes('ojalá')) trigger = '"Ojalá" (I hope / if only) always takes the subjunctive.';
      else if (before.includes('si') && best.tense === 'subjImp') trigger = '"Si" + past subjunctive = an imaginary or unlikely situation ("If I were...").';
      else if (sentLow.includes(' para que ')) trigger = '"Para que" (so that) always takes the subjunctive.';
      else if (before.includes('cuando')) trigger = '"Cuando" + subjunctive = when something WILL happen (not yet real).';
      else if (before.includes('aunque')) trigger = '"Aunque" + subjunctive = "even if".';
      else if (before.includes('que')) {
        const qi = before.lastIndexOf('que');
        const trig = before.slice(Math.max(0, qi - 3), qi).join(' ');
        trigger = 'It comes after "' + (trig ? trig + ' ' : '') + 'que". When one person wants, hopes, asks, fears or doubts something about ANOTHER action, the second verb goes into the subjunctive.';
      }
    }
    let context = null;
    if (best.tense === 'preterito' && PAST_HINTS.some(h => sentLow.includes(' ' + h + ' '))) context = 'Clue in the sentence: a time word like "' + PAST_HINTS.find(h => sentLow.includes(' ' + h + ' ')) + '" points to a finished moment in the past.';
    if (best.tense === 'imperfecto' && IMPF_HINTS.some(h => sentLow.includes(' ' + h))) context = 'Clue in the sentence: "' + IMPF_HINTS.find(h => sentLow.includes(' ' + h)) + '" signals background or a repeated/ongoing past.';
    if (best.tense === 'presente' && FUT_HINTS.some(h => sentLow.includes(' ' + h + ' '))) context = 'Present tense used for a plan in the near future (the time word "' + FUT_HINTS.find(h => sentLow.includes(' ' + h + ' ')) + '" shows it\'s later).';
    if (best.tense === 'futuro' && /¿/.test(sentence)) context = 'A future tense inside a question often means "I wonder...": the speaker is guessing.';

    let cmdWhy = null;
    if (best.tense === 'imperativo') {
      if (best.neg) cmdWhy = 'NEGATIVE command ("don\'t..."). Negative commands always use the subjunctive form: "No ' + (lead.filter(w => w !== 'no').join(' ') + ' ' + word).trim() + '".';
      else if (best.p === 3) cmdWhy = '"Let\'s..." command (nosotros). It uses the subjunctive form' + (best.inf === 'ir' ? ' – except "vamos / vámonos" = let\'s go.' : ': "Empecemos" = Let\'s start.');
      else if (best.p === 2) cmdWhy = 'Polite command to "usted". Usted commands use the subjunctive form (' + conjugate(best.inf).subjPres[2] + ').';
      else if (best.p === 5) cmdWhy = 'Command to "ustedes" (you all). Uses the subjunctive form (' + conjugate(best.inf).subjPres[5] + ').';
      else cmdWhy = 'Friendly command to "tú". Regular tú commands look like the él/ella present form (' + conjugate(best.inf).imperativo.tu + ').';
      if (res.clitics.length) cmdWhy += ' Pronouns (' + res.clitics.join(' + ') + ') get glued to the end of positive commands, and an accent is added to keep the stress.';
    }
    const ambiguous = matches.filter(m => m !== best && m.score > best.score - 1.2 && (m.tense !== best.tense || m.p !== best.p) && m.p !== 4);
    return {
      word: words[wi], inf: best.inf, en: VERB_EN[best.inf] || '', best, matches, ambiguous, construction, trigger, context,
      cmdWhy, clitics: res.clitics, person: personLabel(best.p, lw), tense: TENSES[best.tense], spainOnly: best.p === 4,
      reflexiveHint: best.p >= 0 && REFL[best.p] === prev && best.p !== 4
    };
  }
  function sentenceStart(sentence, wi) {
    const toks = tokenize(sentence); let c = -1, start = 0;
    for (const t of toks) {
      if (t.w) { c++; if (c === wi) break; }
      else if (/[.!?¡¿,;:]/.test(t.t)) start = c + 1;
    }
    return start;
  }
  function tokensBefore(sentence, wi) {
    const toks = tokenize(sentence); let c = -1, s = '';
    for (const t of toks) { if (t.w) { c++; if (c === wi) break; } s += t.t; }
    return s;
  }
  function perfectOf(hab, part) {
    const map = { presente: ['Present perfect', 'have done', '"He + -ado/-ido" = I HAVE done. Used for recent actions or experiences connected to now: "¿Has comido?" = Have you eaten?'],
      imperfecto: ['Past perfect', 'had done', '"Había + -ado/-ido" = had done: something that happened BEFORE another past moment.'],
      futuro: ['Future perfect', 'will have done', '"Habré + -ado/-ido" = will have done (or a guess about the past).'],
      condicional: ['Conditional perfect', 'would have done', '"Habría + -ado/-ido" = would have done.'],
      subjPres: ['Present perfect subjunctive', 'have done (wish/doubt)', '"Haya + -ado/-ido" = have done, after wishes/doubts: "Espero que hayas dormido bien."'],
      subjImp: ['Past perfect subjunctive', 'had done (imaginary)', '"Hubiera + -ado/-ido" = had done, for regrets/imaginary past: "Si hubiera sabido..." = If I had known...'] };
    const m = map[hab && hab.tense] || map.presente;
    return { name: m[0] + ' (haber + ' + part + ')', en: m[1], why: m[2] };
  }
  function nearFuture(irForm, inf) {
    const past = irForm && irForm.tense === 'imperfecto';
    return past ? { name: 'iba a + verb', en: 'was going to', why: '"Iba a" + infinitive = WAS GOING TO do something (often it didn\'t happen).' }
      : { name: 'ir a + verb (near future)', en: 'going to', why: '"Ir a" + infinitive = GOING TO do something. This is the most common way to talk about the future in everyday Latin American Spanish: "Voy a ' + inf + '".' };
  }
  function progressive(ger) {
    return { name: 'estar + -ando/-iendo', en: 'is doing', why: '"Estar" + gerund (' + ger + ') = an action in progress RIGHT NOW: "Estoy hablando" = I am talking.' };
  }

  /* ---------- Practice generator: change who does the action ---------- */
  const TARGET_PRON = ['yo', 'tú', 'él', 'nosotros', null, 'ellos'];
  function makePractice(sentence, preferWi, seed) {
    const words = wordsOf(sentence);
    const lw = words.map(w => w.toLowerCase());
    const LEX = root.Lexicon;
    const FUNC_POS = ['prep', 'conj', 'art', 'pron', 'adj', 'adv', 'q', 'interj', 'num'];
    const isFunctionWord = w => { const e = LEX && LEX.lookup(w); return !!(e && FUNC_POS.includes(e.pos)); };
    const isAdj = w => { const e = LEX && LEX.lookup(w); return !!(e && e.pos === 'adj') || /ísim[oa]s?$/.test(w); };
    const DET = ['el','la','los','las','un','una','unos','unas','mi','mis','tu','tus','su','sus','este','esta','estos','estas','ese','esa','esos','esas','don','doña','nadie','alguien','todo','toda','todos','todas','esto','eso'];
    const QW = ['qué','quién','quiénes','cuánto','cuánta','cuántos','cuántas'];
    const IMPERSONAL = ['gustar','encantar','importar','doler','parecer','bastar','picar','faltar','quedar','molestar','costar','pasar','ocurrir','llover'];
    const ctoks = tokenize(sentence);
    function clauseStart(i) {
      let c = -1, start = 0;
      for (const t of ctoks) {
        if (t.w) { c++; if (c === i) break; if (['que','y','pero','porque','cuando','si'].includes(t.t.toLowerCase())) start = c + 1; }
        else if (/[.!?¡¿,;:]/.test(t.t)) start = c + 1;
      }
      return start;
    }
    function nextIsPunct(i) {
      let c = -1;
      for (let k = 0; k < ctoks.length; k++) { const t = ctoks[k]; if (t.w) { c++; if (c === i) { const n = ctoks[k + 1]; return !n || (!n.w && /[,.!?;:]/.test(n.t)); } } }
      return false;
    }
    const nounSubject = i => {
      const cs = clauseStart(i);
      for (let k = cs; k < i; k++) {
        if (DET.includes(lw[k])) return true;
        if (/^[A-ZÁÉÍÓÚÑ]/.test(words[k]) && SUBJ[lw[k]] === undefined && !lookupForms(lw[k]).matches.length && !(LEX && LEX.DICT[lw[k]])) return true;
      }
      return false;
    };
    const sentenceHasNoun = i => { // a noun/name earlier in the same sentence could be the subject
      let c = -1, start = 0;
      for (const t of ctoks) { if (t.w) { c++; if (c === i) break; } else if (/[.!?]/.test(t.t)) start = c + 1; }
      for (let k = start; k < i; k++) if (DET.includes(lw[k]) && lw[k] !== 'todo') return true;
      return false;
    };
    // candidate verbs: finite forms with a person, safe to change
    const cands = [];
    lw.forEach((w, i) => {
      const hasPron = i > 0 && SUBJ[lw[i - 1]] !== undefined && SUBJ[lw[i - 1]] >= 0;
      if (!hasPron && (NOT_VERB_FIRST.has(w) || isFunctionWord(w))) return;
      const r = lookupForms(w);
      if (!r.matches.length || r.fuzzy) return;           // exact spelling only
      const a = analyzeVerb(sentence, i);
      if (!a) return;
      const p = a.best.p;
      if (p < 0 || p === 4 || a.best.special === 'hay' || a.best.tense === 'imperativo') return;
      const third = p === 2 || p === 5;
      const explicit = SUBJ[lw[i - 1]] !== undefined || SUBJ[lw[i - 2]] !== undefined;
      const CLIT = ['me','te','se','le','les','lo','la','los','las','nos'];
      let pv = i - 1; while (pv >= 0 && CLIT.includes(lw[pv])) pv--;
      if (lw[i - 2] === 'se' && ['me','te','le','nos','les'].includes(lw[i - 1])) return;   // "se te nota", "se le ofrece"
      if (third && !explicit) {
        if (IMPERSONAL.includes(a.inf)) return;                       // "me gusta", "¿qué pasó?"
        if (a.inf === 'haber') return;                                 // "había una vez"
        if (QW.includes(lw[pv])) return;                               // "¿qué hace...?", "¿quién se atreve?"
        if (lw[pv] === 'que') return;                                  // relative clause "lo que es mío"
        if (DET.includes(lw[i + 1])) return;                           // subject after the verb: "¿Dónde vive tu mamá?"
        if (nounSubject(i) || sentenceHasNoun(i)) return;              // "Mi madrina se murió""
        if (a.best.tense === 'subjPres' || a.best.tense === 'subjImp') return; // "que le vaya bien"
        if (['ser', 'estar'].includes(a.inf)) return;                  // adjective / noun agreement
      }
      if ((w === 'vamos' || w === 'vámonos') && nextIsPunct(i)) return; // "¡Vamos!" = come on
      cands.push({ i, a });
    });
    const usable = cands;
    if (!usable.length) return null;
    usable.sort((x, y) => (x.i === preferWi ? -1 : 0) - (y.i === preferWi ? -1 : 0) || ([2, 5].includes(x.a.best.p) ? 1 : 0) - ([2, 5].includes(y.a.best.p) ? 1 : 0));
    let pick = usable.find(c => c.i === preferWi) || usable[(seed || 0) % usable.length];
    const { i, a } = pick;
    const conj = conjugate(a.inf);
    const tense = a.best.tense;
    const forms = conj[tense];
    const orig = a.best.p;
    // keep singular/plural the same when an adjective or noun must agree ("estoy sorda", "me llamo Sam")
    const sameNumber = ['ser', 'estar', 'llamar', 'ver', 'sentir', 'quedar'].includes(a.inf) || isAdj(lw[i + 1] || '') || isAdj(lw[i + 2] || '');
    const plural = p => p === 3 || p === 5;
    // an object pronoun before the verb ("me trata") would clash with some subjects ("nosotros me tratamos")
    const avoid = [];
    const objBefore = lw[i - 1];
    if (objBefore === 'me' && orig !== 0) avoid.push(0, 3);
    if (objBefore === 'te' && orig !== 1) avoid.push(1);
    if (objBefore === 'nos' && orig !== 3) avoid.push(0, 3);
    // subjunctive after "que": the new subject shouldn't be the same as the main verb's ("Quiero que me vaya" ✗)
    if (a.best.tense === 'subjPres' || a.best.tense === 'subjImp') {
      const qi = lw.lastIndexOf('que', i);
      for (let k = qi - 1; k >= 0; k--) { const r = lookupForms(lw[k]); const m = r.matches.find(x => x.p >= 0 && x.tense !== 'infinitivo'); if (m && !isFunctionWord(lw[k])) { avoid.push(m.p); break; } }
    }
    const options = [0, 1, 2, 3, 5].filter(p => p !== orig && forms[p] !== forms[orig] && (!sameNumber || plural(p) === plural(orig)) && !avoid.includes(p));
    if (!options.length) return null;
    const target = options[((seed || 0) * 7 + 3) % options.length];
    const newForm = forms[target];
    // build new word list
    const newWords = words.slice();
    newWords[i] = matchCase(words[i], newForm);
    // change subject pronoun if there is one
    let subjIdx = -1;
    for (let k = i - 1; k >= Math.max(0, i - 3); k--) if (SUBJ[lw[k]] === orig) { subjIdx = k; break; }
    if (subjIdx >= 0) newWords[subjIdx] = matchCase(words[subjIdx], TARGET_PRON[target]);
    // reflexive pronoun before the verb (me llamo → se llama)
    if (i > 0 && lw[i - 1] === REFL[orig] && REFL[orig] !== REFL[target]) newWords[i - 1] = matchCase(words[i - 1], REFL[target]);
    // rebuild with punctuation
    const toks = tokenize(sentence); let c = -1;
    let answer = toks.map(t => { if (!t.w) return t.t; c++; return newWords[c]; }).join('');
    if (subjIdx < 0) {
      // add the pronoun hint so the learner knows who; don't change text
    }
    // distractors: other forms of the same verb in the same tense
    const distract = [0, 1, 2, 3, 5].filter(p => p !== target && forms[p] !== newForm).map(p => forms[p]);
    const dd = [];
    for (const d of distract) { if (!dd.includes(d) && dd.length < 2) dd.push(d); }
    return {
      original: sentence, answer, verbWord: words[i], newVerb: newForm, inf: a.inf, tense,
      fromPerson: orig, toPerson: target, subjChanged: subjIdx >= 0,
      prompt: 'Change the sentence so the action is done by ' + PERSONS[target].es.split(' / ')[0] + ' (' + PERSONS[target].en.split(' / ')[0] + '). Keep the same tense: ' + TENSES[tense].name + '.',
      rule: '"' + words[i] + '" is ' + a.inf + ' in the ' + TENSES[tense].name.toLowerCase() + ' for ' + PERSONS[orig].es.split(' / ')[0] + '. For ' + PERSONS[target].es.split(' / ')[0] + ' it becomes "' + newForm + '".',
      distractors: dd, wordIndex: i
    };
  }
  function matchCase(model, w) {
    if (!w) return w;
    if (model[0] && model[0] === model[0].toUpperCase() && model[0] !== model[0].toLowerCase()) return w[0].toUpperCase() + w.slice(1);
    return w;
  }

  /* ---------- Compare what the learner said with the target ---------- */
  function compareSpeech(target, said) {
    const t = wordsOf(target).map(norm);
    const s = wordsOf(said).map(norm);
    // longest common subsequence
    const dp = Array(t.length + 1).fill(0).map(() => Array(s.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = s.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === s[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const hit = new Array(t.length).fill(false);
    let i = 0, j = 0;
    while (i < t.length && j < s.length) {
      if (t[i] === s[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    const score = t.length ? Math.round(100 * dp[0][0] / t.length) : 0;
    return { score, hit, words: wordsOf(target) };
  }

  /* ---------- What tenses does a learner's sentence use? (for conversation feedback) ---------- */
  function tensesIn(sentence) {
    const words = wordsOf(sentence), found = [];
    words.forEach((w, i) => {
      const lw = w.toLowerCase();
      const prevW = (words[i - 1] || '').toLowerCase();
      const pron = SUBJ[prevW] !== undefined && SUBJ[prevW] >= 0;
      const e = root.Lexicon && root.Lexicon.lookup(lw);
      const firstVerb = i === 0 && lookupForms(lw).matches.some(m => m.p === 0 && m.tense === 'presente') && !(e && e.pos !== 'n');
      if (!pron && !firstVerb && (NOT_VERB_FIRST.has(lw) || (e && e.pos !== 'n'))) return;
      const a = analyzeVerb(sentence, i);
      if (a && a.best.tense !== 'infinitivo') found.push({ word: w, inf: a.inf, tense: a.best.tense, p: a.best.p, construction: a.construction, all: a.matches.map(m => m.tense) });
    });
    return found;
  }

  root.Grammar = {
    PERSONS, CHART_ROWS, TENSES, CHART_TENSES, VERB_EN, IRR,
    conjugate, lookupForms, analyzeVerb, makePractice, compareSpeech, tensesIn,
    tokenize, wordsOf, norm, NOT_VERB_FIRST, SUBJ, isKnownVerb: inf => !!VERB_EN[inf]
  };
})(typeof window !== 'undefined' ? window : globalThis);
