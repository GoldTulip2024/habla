/* =========================================================
   BUILT-IN LESSONS
   Scenes are ORIGINAL practice dialogues written for this app.
   Telenovela / Extra scenes are "inspired by" the shows' characters
   and situations – they are not the official scripts.
   Each line: s = speaker, es = Spanish, en = English,
   n = notes that explain WHY a verb is used in that moment.
   ========================================================= */
(function (root) {
  const SCENES = [
  {
    id: 'maria1', cat: 'telenovelas', show: 'María la del Barrio', title: 'Una nueva casa',
    emoji: '🌹', level: 'Intermedio', focus: 'tú vs. usted · present · preterite',
    desc: 'Don Fernando finds María alone on the street and offers her a home. Practice scene inspired by the 1995 Mexican telenovela.',
    chars: [
      { name: 'Don Fernando', color: '#5f3dc4', emoji: '👴', pitch: 0.75, rate: 0.95 },
      { name: 'María', color: '#d6336c', emoji: '👩🏽', pitch: 1.25, rate: 1.05 }
    ],
    lines: [
      { s: 'Don Fernando', es: 'Oye, muchacha, ¿qué haces aquí en la calle tan tarde?', en: 'Hey, girl, what are you doing here in the street so late?',
        n: { oye: 'A command of "oír" (to hear) used like "Hey!" to get someone\'s attention. Very common.', haces: 'Present tense: he asks what she is doing right now. Spanish often uses the simple present where English uses "are doing".' } },
      { s: 'María', es: '¿Y a usted qué le importa? Yo estoy buscando botellas para vender.', en: 'And what\'s it to you? I\'m looking for bottles to sell.',
        n: { importa: '"Importar" works like "gustar": the thing that matters is the subject. "¿Qué le importa?" = What does it matter to you? (a rude way to say "none of your business").', estoy: '"Estoy buscando" = estar + -ando: an action in progress right now.', vender: 'Infinitive after "para" (in order to): "para vender" = to sell.' } },
      { s: 'Don Fernando', es: 'No te enojes. Me llamo Fernando de la Vega. ¿Cómo te llamas?', en: 'Don\'t get mad. My name is Fernando de la Vega. What\'s your name?',
        n: { enojes: 'Negative command for "tú": "No te enojes" (don\'t get mad). Negative commands use the subjunctive form, not the normal command.', llamo: '"Llamarse" = to be named. "Me llamo" = I call myself.', llamas: 'He uses "tú" with her because she\'s young – older people often do this.' } },
      { s: 'María', es: 'María. María Hernández. Pero todos me dicen la del barrio.', en: 'María. María Hernández. But everyone calls me "the girl from the barrio".',
        n: { dicen: '"Todos me dicen..." = everyone calls me... The verb is plural (ellos) because "todos" = all of them.' } },
      { s: 'Don Fernando', es: '¿Y tu familia? ¿Dónde vive tu mamá?', en: 'And your family? Where does your mom live?',
        n: { vive: 'Present tense for where someone lives now (él/ella form because "tu mamá" is one person).' } },
      { s: 'María', es: 'Mi madrina se murió hace una semana. Ahora no tengo a nadie.', en: 'My godmother died a week ago. Now I don\'t have anyone.',
        n: { murió: 'Preterite: a completed event at a specific time ("hace una semana" = a week ago). "Morirse" with "se" adds emotion, like "she passed away on me".', tengo: 'Present: her situation right now ("ahora").' } },
      { s: 'Don Fernando', es: 'Lo siento mucho, hija. Mira, yo tengo una casa muy grande. Si quieres, puedes vivir con nosotros.', en: 'I\'m very sorry, dear. Look, I have a very big house. If you want, you can live with us.',
        n: { siento: '"Lo siento" = I\'m sorry (literally "I feel it"), from sentir. e→ie stem change: siento.', mira: 'Command of "mirar" used like "Look, ..." to introduce an idea.', quieres: '"Si" + present = a real, possible situation (If you want...).', puedes: 'Poder + infinitive: "puedes vivir" = you can live. Only the first verb changes.' } },
      { s: 'María', es: '¿Con usted? ¿Y por qué me quiere ayudar? Usted ni me conoce.', en: 'With you? And why do you want to help me? You don\'t even know me.',
        n: { quiere: 'She switches to "usted" (formal) – he is an older stranger. "Quiere" is the usted form.', conoce: '"Conocer" = to know a PERSON or place (not facts – that\'s "saber").' } },
      { s: 'Don Fernando', es: 'Porque tienes buen corazón, se te nota. Vamos, súbete al carro.', en: 'Because you have a good heart, it shows. Come on, get in the car.',
        n: { súbete: 'Tú command of "subirse" with "te" attached: "get in/on". "Carro" = car in Mexico and much of Latin America.', vamos: '"Vamos" = let\'s go / come on.' } },
      { s: 'María', es: 'Está bien... pero si me trata mal, me regreso a mi barrio, ¿eh?', en: 'Okay... but if you treat me badly, I\'m going back to my barrio, huh?',
        n: { trata: '"Si" + present = a real possibility. "Trata" is the usted form.', regreso: 'Present tense used for a future consequence. "Regresarse" (to go back) is very Mexican.' } },
      { s: 'Don Fernando', es: 'Trato hecho, María. Nadie te va a tratar mal.', en: 'Deal, María. Nobody is going to treat you badly.',
        n: { va: '"Va a tratar" = ir a + infinitive: GOING TO (near future). The most common future in Latin America.' } }
    ]
  },
  {
    id: 'maria2', cat: 'telenovelas', show: 'María la del Barrio', title: 'María conoce a Luis Fernando',
    emoji: '🌹', level: 'Intermedio', focus: 'preterite · commands · gustar',
    desc: 'María meets Don Fernando\'s spoiled son for the first time – and she doesn\'t let him push her around. Inspired by the telenovela.',
    chars: [
      { name: 'Luis Fernando', color: '#1c7ed6', emoji: '🧑🏻', pitch: 0.85, rate: 1.0 },
      { name: 'María', color: '#d6336c', emoji: '👩🏽', pitch: 1.25, rate: 1.05 }
    ],
    lines: [
      { s: 'Luis Fernando', es: '¿Y tú quién eres? ¿La nueva sirvienta?', en: 'And who are you? The new maid?',
        n: { eres: '"Ser" for identity (who someone is). He uses "tú" – a bit disrespectful here.' } },
      { s: 'María', es: '¡Ay, qué grosero! No soy sirvienta. Su papá me trajo a vivir aquí.', en: 'Oh, how rude! I\'m not a maid. Your dad brought me to live here.',
        n: { soy: '"Ser" for identity/role.', trajo: 'Preterite of "traer" (irregular: traj-). A completed action.' } },
      { s: 'Luis Fernando', es: '¿Mi papá? ¿Y de dónde te sacó? ¿De la basura?', en: 'My dad? And where did he get you from? The trash?',
        n: { sacó: 'Preterite of "sacar": one finished action in the past.' } },
      { s: 'María', es: 'Pues sí, fíjese. Y allá conocí a gente más educada que usted.', en: 'Well yes, imagine that. And over there I met people with better manners than you.',
        n: { fíjese: 'Usted command of "fijarse" with "se" attached = "imagine that / notice".', conocí: 'Preterite of "conocer" = MET (for the first time). In the preterite, conocer means "met", not "knew".' } },
      { s: 'Luis Fernando', es: 'Oye, tranquila. Solo estaba bromeando.', en: 'Hey, calm down. I was only joking.',
        n: { estaba: '"Estaba bromeando" = imperfect of estar + -ando: he WAS in the middle of joking (ongoing past).' } },
      { s: 'María', es: 'Pues sus bromas no me gustan, joven.', en: 'Well, I don\'t like your jokes, young man.',
        n: { gustan: '"Gustar" agrees with the thing you like. "Bromas" is plural, so it\'s "gustan". Literally: "your jokes don\'t please me".' } },
      { s: 'Luis Fernando', es: 'Está bien, perdóname. Empecemos otra vez. Me llamo Luis Fernando.', en: 'Okay, forgive me. Let\'s start again. My name is Luis Fernando.',
        n: { perdóname: 'Tú command of "perdonar" + "me" attached. An accent is added to keep the stress.', empecemos: '"Let\'s start" – the nosotros command uses the subjunctive form (z→c before e).' } },
      { s: 'María', es: 'Yo soy María. Y le advierto que no me dejo de nadie.', en: 'I\'m María. And I\'m warning you that I don\'t let anyone push me around.',
        n: { advierto: 'Present of "advertir" (to warn), e→ie stem change.', dejo: '"No me dejo de nadie" = Mexican expression: I don\'t let anybody walk all over me.' } },
      { s: 'Luis Fernando', es: 'Ya me di cuenta. Bienvenida a la casa, María.', en: 'I already noticed. Welcome to the house, María.',
        n: { di: '"Darse cuenta" = to realize. "Me di cuenta" = I realized (preterite of dar).' } },
      { s: 'María', es: 'Gracias, Luis Fernando. Pero no se burle de mí otra vez.', en: 'Thank you, Luis Fernando. But don\'t make fun of me again.',
        n: { burle: 'Negative usted command: "No se burle" (don\'t make fun). It uses the subjunctive form.' } }
    ]
  },
  {
    id: 'maria3', cat: 'telenovelas', show: 'María la del Barrio', title: 'Soraya está celosa',
    emoji: '🌹', level: 'Avanzado', focus: 'subjunctive · si + past subjunctive · ir a',
    desc: 'The famous villain Soraya Montenegro finds María in the house and explodes with jealousy. Soraya is one of the most famous telenovela villains ever! Inspired by the telenovela.',
    chars: [
      { name: 'Soraya', color: '#c92a2a', emoji: '💃🏻', pitch: 1.4, rate: 1.12 },
      { name: 'María', color: '#d6336c', emoji: '👩🏽', pitch: 1.2, rate: 1.05 },
      { name: 'Luis Fernando', color: '#1c7ed6', emoji: '🧑🏻', pitch: 0.85, rate: 1.0 }
    ],
    lines: [
      { s: 'Soraya', es: '¿Qué hace esta muchachita en la casa de mi novio?', en: 'What is this little girl doing in my boyfriend\'s house?',
        n: { hace: 'Present tense = "is doing" right now.' } },
      { s: 'María', es: 'Yo vivo aquí, señorita. Don Fernando me invitó.', en: 'I live here, miss. Don Fernando invited me.',
        n: { vivo: 'Present: a current situation.', invitó: 'Preterite: a completed action (he invited her once).' } },
      { s: 'Soraya', es: '¡No me importa! Quiero que te vayas de esta casa hoy mismo.', en: 'I don\'t care! I want you to leave this house today.',
        n: { vayas: 'SUBJUNCTIVE! After "Quiero que...", when one person wants ANOTHER person to do something, the second verb goes into the subjunctive: "quiero que te vayas" = I want you to leave.', quiero: 'Present of querer (e→ie).' } },
      { s: 'María', es: 'Usted no manda aquí. Y no me grite, que no estoy sorda.', en: 'You don\'t give orders here. And don\'t yell at me, I\'m not deaf.',
        n: { grite: 'Negative usted command = subjunctive form: "no me grite".', estoy: '"Estar" for a condition/state (sorda = deaf).' } },
      { s: 'Soraya', es: '¡Insolente! Si fueras una dama, sabrías cuál es tu lugar.', en: 'Insolent girl! If you were a lady, you would know your place.',
        n: { fueras: '"Si" + past subjunctive = an imaginary situation (Soraya says María is NOT a lady).', sabrías: 'Conditional ("would know"). The pattern is: Si + past subjunctive, conditional.' } },
      { s: 'Luis Fernando', es: 'Soraya, ¡ya basta! María es parte de la familia.', en: 'Soraya, that\'s enough! María is part of the family.',
        n: { basta: '"¡Ya basta!" = That\'s enough! (from bastar).', es: '"Ser" for identity/belonging.' } },
      { s: 'Soraya', es: '¿Parte de la familia? ¡Esto me lo vas a pagar, María!', en: 'Part of the family? You\'re going to pay for this, María!',
        n: { vas: '"Vas a pagar" = ir a + infinitive (going to). A classic telenovela threat!' } },
      { s: 'María', es: 'Yo no le tengo miedo, señorita.', en: 'I\'m not afraid of you, miss.',
        n: { tengo: '"Tener miedo" = to be afraid (literally: to have fear). Spanish uses "tener" for fear, hunger, cold, age...' } },
      { s: 'Soraya', es: 'Pues deberías. Nadie me quita lo que es mío.', en: 'Well, you should be. Nobody takes what is mine.',
        n: { deberías: 'Conditional of "deber" = you SHOULD (softer, like advice or a threat).', quita: 'Present for a general truth (nobody takes...).' } },
      { s: 'Luis Fernando', es: 'Vámonos, María. No le hagas caso.', en: 'Let\'s go, María. Don\'t pay attention to her.',
        n: { vámonos: '"Vámonos" = let\'s go (ir + nos). Super common.', hagas: 'Negative tú command uses the subjunctive form: "No le hagas caso" = Don\'t pay attention to her.' } }
    ]
  },
  {
    id: 'extra1', cat: 'sitcoms', show: 'Extra en Español', title: 'Sam llega',
    emoji: '🧳', level: 'Básico', focus: 'present · preterite · ir a · ustedes',
    desc: 'An American guy named Sam shows up at Ana and Lola\'s apartment. Their neighbor Pablo is jealous. Inspired by "Extra en Español" – rewritten in Latin American Spanish (the real show is filmed in Spain).',
    chars: [
      { name: 'Ana', color: '#e8590c', emoji: '👱🏻‍♀️', pitch: 1.15, rate: 1.0 },
      { name: 'Lola', color: '#ae3ec9', emoji: '👩🏻‍🦰', pitch: 1.3, rate: 1.08 },
      { name: 'Sam', color: '#2f9e44', emoji: '🧑🏼', pitch: 0.9, rate: 0.85 },
      { name: 'Pablo', color: '#1971c2', emoji: '🧔🏻', pitch: 0.8, rate: 1.05 }
    ],
    lines: [
      { s: 'Ana', es: 'Lola, ¿quién es? ¡Alguien está tocando la puerta!', en: 'Lola, who is it? Someone is knocking on the door!',
        n: { está: '"Está tocando" = estar + -ando: happening right now.' } },
      { s: 'Lola', es: '¡Voy! Hola, ¿qué se le ofrece?', en: 'Coming! Hi, how can I help you?',
        n: { voy: '"¡Voy!" = I\'m coming! (present of ir).', ofrece: '"¿Qué se le ofrece?" = polite Mexican way to ask "How can I help you?".' } },
      { s: 'Sam', es: 'Hola. Me llamo Sam. Soy de Estados Unidos. Ana me invitó.', en: 'Hi. My name is Sam. I\'m from the United States. Ana invited me.',
        n: { soy: '"Ser de" = to be from (origin uses ser).', invitó: 'Preterite: finished action.' } },
      { s: 'Ana', es: '¡Sam! ¡Por fin llegaste! Pásale, pásale.', en: 'Sam! You finally arrived! Come in, come in.',
        n: { llegaste: 'Preterite: a completed arrival. "Por fin" = finally.', pásale: '"Pásale" = come in! Very Mexican way to invite someone in.' } },
      { s: 'Sam', es: 'Gracias. La casa es muy bonita.', en: 'Thanks. The house is very pretty.',
        n: { es: '"Ser" for a description/characteristic.' } },
      { s: 'Lola', es: '¡Ay, qué lindo! Oye, ¿tienes hambre? ¿Quieres comer algo?', en: 'Aw, how sweet! Hey, are you hungry? Do you want to eat something?',
        n: { tienes: '"Tener hambre" = to be hungry (to have hunger).', quieres: 'Querer + infinitive (comer).' } },
      { s: 'Sam', es: 'Sí, tengo mucha hambre. Ayer no comí nada en el avión.', en: 'Yes, I\'m very hungry. Yesterday I didn\'t eat anything on the plane.',
        n: { comí: 'Preterite: "ayer" (yesterday) marks a finished time in the past.' } },
      { s: 'Pablo', es: '¿Qué onda, chicas? ¿Y este quién es?', en: 'What\'s up, girls? And who is this guy?',
        n: { es: '"Ser" for identity.' } },
      { s: 'Ana', es: 'Pablo, te presento a Sam. Va a vivir con nosotras un tiempo.', en: 'Pablo, this is Sam. He\'s going to live with us for a while.',
        n: { presento: '"Te presento a..." = let me introduce you to...', va: '"Va a vivir" = ir a + infinitive: going to live.' } },
      { s: 'Pablo', es: '¿Con ustedes? ¡Qué suerte tienes, amigo!', en: 'With you guys? You\'re so lucky, buddy!',
        n: { tienes: '"Tener suerte" = to be lucky.' } },
      { s: 'Sam', es: '¿Suerte? No entiendo. Hablo poco español.', en: 'Lucky? I don\'t understand. I speak little Spanish.',
        n: { entiendo: 'Present of entender – stem change e→ie (entiendo, entiendes, but entendemos).', hablo: 'Present, yo form (-o).' } },
      { s: 'Lola', es: 'No te preocupes. Nosotras te vamos a enseñar.', en: 'Don\'t worry. We\'re going to teach you.',
        n: { preocupes: 'Negative tú command → subjunctive form: "No te preocupes" = Don\'t worry.', vamos: '"Vamos a enseñar" = we\'re going to teach (ir a + infinitive).' } }
    ]
  },
  {
    id: 'extra2', cat: 'sitcoms', show: 'Extra en Español', title: 'Sam va de compras',
    emoji: '🛍️', level: 'Básico', focus: 'usted commands · quedar · costar',
    desc: 'Lola takes Sam shopping because his shirt is "horrible". Inspired by "Extra en Español", rewritten in Mexican Spanish.',
    chars: [
      { name: 'Lola', color: '#ae3ec9', emoji: '👩🏻‍🦰', pitch: 1.3, rate: 1.08 },
      { name: 'Sam', color: '#2f9e44', emoji: '🧑🏼', pitch: 0.9, rate: 0.85 },
      { name: 'Vendedora', color: '#f08c00', emoji: '👩🏾‍💼', pitch: 1.1, rate: 1.0 }
    ],
    lines: [
      { s: 'Lola', es: 'Sam, necesitas ropa nueva. Esa camisa está horrible.', en: 'Sam, you need new clothes. That shirt looks horrible.',
        n: { está: '"Estar" + adjective = how something looks right now (a judgment), not what it always is.' } },
      { s: 'Sam', es: '¿Horrible? Mi mamá me la compró hace dos años.', en: 'Horrible? My mom bought it for me two years ago.',
        n: { compró: 'Preterite: a finished action "hace dos años" (two years ago). "Me la" = it (la camisa) for me.' } },
      { s: 'Lola', es: 'Por eso. Vamos a esa tienda.', en: 'That\'s why. Let\'s go to that store.',
        n: { vamos: '"Vamos a + place" = let\'s go to...' } },
      { s: 'Vendedora', es: 'Buenas tardes. ¿En qué les puedo ayudar?', en: 'Good afternoon. How can I help you?',
        n: { puedo: 'Poder (o→ue) + ayudar. "Les" = you all (ustedes).' } },
      { s: 'Sam', es: 'Quiero comprar unos pantalones y una chamarra.', en: 'I want to buy some pants and a jacket.',
        n: { quiero: 'Querer + infinitive. Only the first verb changes for the person.' } },
      { s: 'Vendedora', es: '¿Qué talla usa? Tenemos de todo.', en: 'What size do you wear? We have everything.',
        n: { usa: 'Usted form: the saleswoman is polite with a customer.', tenemos: 'Nosotros form: "we (the store) have".' } },
      { s: 'Sam', es: 'No sé. En mi país uso la mediana.', en: 'I don\'t know. In my country I wear medium.',
        n: { sé: '"No sé" = I don\'t know (saber has an irregular yo form: sé).' } },
      { s: 'Vendedora', es: 'Pruébese estos. El probador está allá.', en: 'Try these on. The fitting room is over there.',
        n: { pruébese: 'Usted command of "probarse" (to try on) with "se" attached.', está: '"Estar" for location.' } },
      { s: 'Sam', es: '¿Qué tal? ¿Cómo me veo?', en: 'How\'s this? How do I look?',
        n: { veo: '"Verse" = to look (appearance). "¿Cómo me veo?" = How do I look?' } },
      { s: 'Lola', es: '¡Te ves guapísimo! ¡Te queda perfecto!', en: 'You look super handsome! It fits you perfectly!',
        n: { ves: '"Te ves" = you look.', queda: '"Quedar" = to fit (clothes). "Te queda" = it fits you.' } },
      { s: 'Sam', es: '¿Cuánto cuesta todo?', en: 'How much does everything cost?',
        n: { cuesta: 'Costar (o→ue): cuesta.' } },
      { s: 'Vendedora', es: 'Son mil doscientos pesos.', en: 'It\'s twelve hundred pesos.',
        n: { son: 'Prices use "ser": "Son ... pesos".' } },
      { s: 'Sam', es: '¿Mil doscientos? Creo que mi camisa vieja no está tan mal.', en: 'Twelve hundred? I think my old shirt isn\'t so bad.',
        n: { creo: '"Creo que..." = I think that...' } }
    ]
  },
  {
    id: 'cuento1', cat: 'kids', show: 'Cuento infantil', title: 'El león y el ratón',
    emoji: '🦁', level: 'Básico', focus: 'preterite vs. imperfect in stories',
    desc: 'A classic fable (public domain) told like a Latin American bedtime storybook. Perfect to hear how stories mix the imperfect (background) and preterite (events).',
    chars: [
      { name: 'Narrador', color: '#495057', emoji: '📖', pitch: 1.0, rate: 0.95 },
      { name: 'León', color: '#e67700', emoji: '🦁', pitch: 0.6, rate: 0.9 },
      { name: 'Ratón', color: '#868e96', emoji: '🐭', pitch: 1.7, rate: 1.15 }
    ],
    lines: [
      { s: 'Narrador', es: 'Había una vez un león enorme que dormía bajo un árbol.', en: 'Once upon a time there was a huge lion who was sleeping under a tree.',
        n: { había: '"Había una vez" = Once upon a time. Imperfect of "haber" (there was) sets the scene.', dormía: 'Imperfect: background – what was going on when the story starts.' } },
      { s: 'Narrador', es: 'Un ratoncito pasaba por ahí y, sin querer, despertó al león.', en: 'A little mouse was passing by and, by accident, woke up the lion.',
        n: { pasaba: 'Imperfect: the background action (was passing).', despertó: 'Preterite: the EVENT that interrupts the background. Imperfect = scene, preterite = what happened.' } },
      { s: 'León', es: '¿Quién se atreve a despertarme? ¡Te voy a comer!', en: 'Who dares to wake me up? I\'m going to eat you!',
        n: { atreve: '"Atreverse a" = to dare to.', voy: '"Voy a comer" = ir a + infinitive: going to eat.' } },
      { s: 'Ratón', es: '¡Por favor, no me coma, señor león! Algún día yo lo voy a ayudar.', en: 'Please, don\'t eat me, Mr. Lion! Someday I\'m going to help you.',
        n: { coma: 'Negative usted command (the mouse is respectful): "no me coma".', voy: 'Ir a + ayudar = going to help.' } },
      { s: 'León', es: '¿Tú? ¿Ayudarme a mí? ¡Ja, ja, ja! Está bien, vete.', en: 'You? Help me? Ha ha ha! Okay, go away.',
        n: { vete: 'Tú command of "irse" (to leave): "vete" = go away.' } },
      { s: 'Narrador', es: 'Unos días después, unos cazadores atraparon al león con una red.', en: 'A few days later, some hunters caught the lion with a net.',
        n: { atraparon: 'Preterite: a new event in the story ("unos días después").' } },
      { s: 'León', es: '¡Ayúdenme! ¡No me puedo mover!', en: 'Help me! I can\'t move!',
        n: { ayúdenme: 'Ustedes command (talking to anyone who can hear) + "me".', puedo: 'Poder (o→ue) + mover.' } },
      { s: 'Narrador', es: 'El ratoncito oyó los rugidos y corrió a buscarlo.', en: 'The little mouse heard the roars and ran to look for him.',
        n: { oyó: 'Preterite of oír (i→y): oyó. One event...', corrió: '...then another event. A chain of actions = preterite.' } },
      { s: 'Ratón', es: 'No se preocupe, amigo. Voy a romper la red con mis dientes.', en: 'Don\'t worry, friend. I\'m going to break the net with my teeth.',
        n: { preocupe: 'Negative usted command: "No se preocupe".' } },
      { s: 'Narrador', es: 'Mordió la cuerda hasta que el león quedó libre.', en: 'He bit the rope until the lion was free.',
        n: { mordió: 'Preterite: completed action.', quedó: '"Quedar libre" = to end up free (preterite: the result).' } },
      { s: 'León', es: 'Gracias, pequeño. Nunca pensé que un ratón pudiera salvarme.', en: 'Thank you, little one. I never thought a mouse could save me.',
        n: { pensé: 'Preterite: "I never thought" (at that moment).', pudiera: 'Past subjunctive after "Nunca pensé que...": doubt/disbelief triggers the subjunctive.' } },
      { s: 'Narrador', es: 'Y desde ese día, el león y el ratón fueron grandes amigos. Fin.', en: 'And from that day on, the lion and the mouse were great friends. The end.',
        n: { fueron: 'Preterite of ser – the story\'s final result, seen as a completed whole.' } }
    ]
  },
  {
    id: 'tacos', cat: 'sitcoms', show: 'Escena original · México', title: 'En la taquería',
    emoji: '🌮', level: 'Intermedio', focus: 'Mexican slang · ordering · ojalá + subjunctive',
    desc: 'Two friends order tacos in Mexico City and gossip about a friend\'s new job. Full of real Mexican expressions.',
    chars: [
      { name: 'Taquero', color: '#e8590c', emoji: '👨🏽‍🍳', pitch: 0.8, rate: 1.1 },
      { name: 'Diego', color: '#1c7ed6', emoji: '🧑🏽', pitch: 0.95, rate: 1.05 },
      { name: 'Valeria', color: '#d6336c', emoji: '👩🏻', pitch: 1.25, rate: 1.05 }
    ],
    lines: [
      { s: 'Taquero', es: '¡Buenas! ¿Qué les damos, jóvenes?', en: 'Hi there! What can we get you, young folks?',
        n: { damos: 'Present used as "What shall we give you?" – friendly way to take orders.' } },
      { s: 'Diego', es: '¿Qué onda? Me da cinco tacos al pastor, por favor.', en: 'What\'s up? Can I get five al pastor tacos, please.',
        n: { da: '"Me da..." (usted, present) is how Mexicans order politely – literally "you give me...".' } },
      { s: 'Taquero', es: '¿Con todo? ¿Cebolla, cilantro y piña?', en: 'With everything? Onion, cilantro and pineapple?', n: {} },
      { s: 'Diego', es: 'Sí, con todo. Y un agua de horchata.', en: 'Yes, with everything. And a horchata.', n: {} },
      { s: 'Valeria', es: 'Para mí, tres de suadero, pero sin cebolla. ¿La salsa verde pica mucho?', en: 'For me, three suadero tacos, but no onion. Is the green salsa very spicy?',
        n: { pica: '"Picar" = to be spicy (also: to sting).' } },
      { s: 'Taquero', es: 'Uy, sí pica, güerita. Mejor pruebe la roja.', en: 'Oof, yes it\'s spicy, blondie. Better try the red one.',
        n: { pruebe: 'Usted command of probar (o→ue): "pruebe" = try.' } },
      { s: 'Valeria', es: 'Órale, la roja entonces.', en: 'Okay, the red one then.', n: {} },
      { s: 'Diego', es: 'Oye, Vale, ¿ya supiste que Marco consiguió chamba?', en: 'Hey, Vale, did you hear that Marco got a job?',
        n: { supiste: 'Preterite of SABER = "found out / heard". In the preterite, saber changes meaning!', consiguió: 'Preterite of conseguir (e→i in él form): got, managed to get.' } },
      { s: 'Valeria', es: '¡No manches! ¿En serio? ¿Dónde?', en: 'No way! Seriously? Where?', n: {} },
      { s: 'Diego', es: 'En una empresa de computadoras. Empieza el lunes.', en: 'At a computer company. He starts on Monday.',
        n: { empieza: 'Present tense for a scheduled future event ("el lunes"). Empezar: e→ie.' } },
      { s: 'Valeria', es: '¡Qué padre! Ojalá que le vaya muy bien.', en: 'How cool! I hope it goes really well for him.',
        n: { vaya: '"Ojalá" (I hope) ALWAYS takes the subjunctive. "Que le vaya bien" = may it go well for him.' } },
      { s: 'Taquero', es: '¡Aquí están sus tacos! ¡Provecho!', en: 'Here are your tacos! Enjoy!',
        n: { están: '"Estar" for location: here they are.' } },
      { s: 'Diego', es: '¡Están buenísimos! Ahorita pedimos más.', en: 'They\'re super good! We\'ll order more in a bit.',
        n: { están: '"Estar" + adjective for how food tastes right now.', pedimos: 'Present for the very near future. "Ahorita" = in a little bit (Mexico).' } }
    ]
  },
  {
    id: 'chisme', cat: 'telenovelas', show: 'Escena original · Colombia', title: 'El chisme del edificio',
    emoji: '☕', level: 'Intermedio', focus: 'preterite vs imperfect · usted in Colombia · reported speech',
    desc: 'Doña Rosa tells her neighbor the juicy gossip from last night. Colombian Spanish, where people use "usted" even with friends.',
    chars: [
      { name: 'Doña Rosa', color: '#862e9c', emoji: '👵🏽', pitch: 1.05, rate: 1.0 },
      { name: 'Camila', color: '#0c8599', emoji: '👩🏽‍🦱', pitch: 1.25, rate: 1.05 }
    ],
    lines: [
      { s: 'Doña Rosa', es: 'Camila, mija, ¿usted se enteró de lo que pasó anoche?', en: 'Camila, dear, did you hear about what happened last night?',
        n: { enteró: '"Enterarse" = to find out (preterite).', pasó: 'Preterite: "anoche" (last night) = finished time.' } },
      { s: 'Camila', es: 'No, doña Rosa. ¿Qué pasó? Cuénteme.', en: 'No, Doña Rosa. What happened? Tell me.',
        n: { cuénteme: 'Usted command of contar (o→ue) + "me": tell me!' } },
      { s: 'Doña Rosa', es: 'Pues el vecino del cuarto piso llegó a las tres de la mañana cantando.', en: 'Well, the neighbor from the fourth floor arrived at three in the morning singing.',
        n: { llegó: 'Preterite: a specific moment (a las tres).' } },
      { s: 'Camila', es: '¡No le creo! ¿El señor serio de lentes?', en: 'I don\'t believe you! The serious man with glasses?',
        n: { creo: '"No le creo" = I don\'t believe you (usted).' } },
      { s: 'Doña Rosa', es: 'El mismo. Y la esposa lo estaba esperando en la puerta, furiosa.', en: 'The very same. And his wife was waiting for him at the door, furious.',
        n: { estaba: '"Estaba esperando" = imperfect progressive: the background scene when he arrived.' } },
      { s: 'Camila', es: '¡Uy, qué boleta! ¿Y qué le dijo?', en: 'Oh, how embarrassing! And what did she tell him?',
        n: { dijo: 'Preterite of decir (irregular: dij-).' } },
      { s: 'Doña Rosa', es: 'Le dijo que si volvía a llegar tarde, lo iba a dejar dormir en la calle.', en: 'She told him that if he came home late again, she was going to make him sleep in the street.',
        n: { volvía: 'Reported speech: when you retell what someone said in the past, "si vuelves" becomes "si volvía" (imperfect).', iba: '"Iba a dejar" = was going to (the past of "va a").' } },
      { s: 'Camila', es: '¡Jajaja! Qué chévere este edificio, nunca me aburro.', en: 'Hahaha! This building is so great, I\'m never bored.',
        n: { aburro: '"Aburrirse" = to get bored. Present for a general truth.' } },
      { s: 'Doña Rosa', es: 'Pero no le cuente a nadie, ¿oyó? Eso me lo dijo la portera.', en: 'But don\'t tell anyone, you hear? The doorwoman told me that.',
        n: { cuente: 'Negative usted command: "no le cuente" (subjunctive form).', oyó: '"¿Oyó?" = You hear? Preterite of oír used as a tag question.' } },
      { s: 'Camila', es: 'Tranquila, doña Rosa. Yo no digo nada. ¡Hágale pues!', en: 'Don\'t worry, Doña Rosa. I won\'t say anything. Alright then!',
        n: { digo: 'Present for a promise: "I won\'t say anything".', hágale: '"¡Hágale!" = Colombian for "go for it / okay, let\'s do it".' } }
    ]
  }
  ];

  /* ---------- YouTube library ----------
     id: a YouTube video id when known. Otherwise "q" is a search.
     Tap a card → search YouTube → Share → copy link → paste back.
     The app remembers the link for that card. */
  const VIDEO_CATS = [
    { id: 'sitcoms', name: 'Cartoons & Sitcoms', emoji: '📺' },
    { id: 'telenovelas', name: 'Telenovelas', emoji: '🌹' },
    { id: 'life', name: 'Real life & learners', emoji: '🎙️' },
    { id: 'music', name: 'Music', emoji: '🎵' }
  ];
  const VIDEOS = [
    { cat: 'sitcoms', title: 'Extra en Español – Episodio 1', q: 'Extra en español episodio 1 la llegada de Sam', note: 'Sitcom made for learners. ⚠️ Filmed in Spain (Spain accent & "vosotros"). The app flags Spain-only words for you.', scene: 'extra1' },
    { cat: 'sitcoms', title: 'Cuentos infantiles (storybooks)', q: 'cuentos infantiles en español latino para dormir', note: 'Narrated children\'s storybooks – slow, clear Latin American voice.', scene: 'cuento1' },
    { cat: 'sitcoms', title: 'El León y el Ratón – cuento', q: 'el león y el ratón cuento infantil español latino', note: 'The same fable as the built-in lesson.', scene: 'cuento1' },
    { cat: 'sitcoms', title: 'Peppa Pig en español latino', q: 'Peppa Pig español latino capitulos completos', note: 'Very simple sentences, great for speed practice.' },
    { cat: 'sitcoms', title: 'Bluey en español latino', q: 'Bluey español latino episodio', note: 'Natural family conversations, Latin American dub.' },
    { cat: 'sitcoms', title: 'Plaza Sésamo', q: 'Plaza Sésamo episodio completo', note: 'Sesame Street, made in Mexico.' },
    { cat: 'sitcoms', title: 'El Chavo del Ocho', q: 'El Chavo del 8 capitulo completo', note: 'Legendary Mexican sitcom. Lots of everyday Mexican phrases.' },
    { cat: 'sitcoms', title: 'La Familia P. Luche', q: 'La Familia P. Luche capitulo completo', note: 'Mexican family sitcom – fast and funny.' },
    { cat: 'sitcoms', title: 'Una Familia de Diez', q: 'Una Familia de Diez capitulo completo', note: 'Mexican sitcom about a very crowded family.' },
    { cat: 'telenovelas', title: 'María la del Barrio – Capítulo 1', q: 'María la del Barrio capítulo 1', note: 'Mexico, 1995 – Thalía as María. Practice scenes inside the app!', scene: 'maria1' },
    { cat: 'telenovelas', title: 'María la del Barrio – Soraya escenas', q: 'María la del Barrio Soraya Montenegro escena', note: 'Soraya Montenegro, the legendary villain.', scene: 'maria3' },
    { cat: 'telenovelas', title: 'Yo soy Betty, la fea', q: 'Yo soy Betty la fea capítulo 1', note: 'Colombia – clear, polite speech with lots of "usted". Super popular.' },
    { cat: 'telenovelas', title: 'Marimar', q: 'Marimar telenovela capítulo 1 Thalía', note: 'Mexico, 1994 – another Thalía classic.' },
    { cat: 'telenovelas', title: 'La Usurpadora', q: 'La Usurpadora capítulo 1 Gabriela Spanic', note: 'Mexico, 1998 – twin sisters switch lives.' },
    { cat: 'telenovelas', title: 'Rubí', q: 'Rubí telenovela capítulo 1 Bárbara Mori', note: 'Mexico, 2004 – ambition and drama.' },
    { cat: 'telenovelas', title: 'Café con aroma de mujer', q: 'Café con aroma de mujer capítulo 1', note: 'Colombia – coffee country accent.' },
    { cat: 'life', title: 'Easy Spanish – street interviews', q: 'Easy Spanish Mexico City street interview', note: 'Real people on the street in Mexico, with subtitles.' },
    { cat: 'life', title: 'Dreaming Spanish (intermediate)', q: 'Dreaming Spanish intermediate Mexico', note: 'Comprehensible input at your level.' },
    { cat: 'life', title: 'Spanish with Latin American guides', q: 'Dreaming Spanish Colombia intermediate', note: 'Colombian guides – very clear.' },
    { cat: 'music', title: 'Despacito – Luis Fonsi ft. Daddy Yankee', id: 'kJQP7kiw5Fk', note: 'Puerto Rico. Already loaded – good for testing the player. Turn on YouTube CC for lyrics.' },
    { cat: 'music', title: 'Songs to learn Spanish', q: 'canciones para aprender español con letra latino', note: 'Music with lyrics on screen.' }
  ];

  /* ---------- Video call partners (offline mode) ---------- */
  const PARTNERS = [
    { id: 'sofia', name: 'Sofía', from: 'Ciudad de México 🇲🇽', emoji: '👩🏽', color: '#d6336c', pitch: 1.2, rate: 0.95, accent: 'es-MX',
      bio: '28 · barista in Coyoacán · loves tacos, telenovelas and her cat Frida',
      praise: ['¡Qué padre!', '¡Órale, muy bien!', '¡Qué bonito!', '¡Ay, qué chido!', '¡Me encanta!'],
      hello: '¡Hola! ¿Cómo estás? Soy Sofía, de la Ciudad de México. Qué gusto platicar contigo.' },
    { id: 'mateo', name: 'Mateo', from: 'Medellín 🇨🇴', emoji: '🧑🏻', color: '#1c7ed6', pitch: 0.85, rate: 0.95, accent: 'es-US',
      bio: '31 · music teacher · plays guitar, loves football and arepas',
      praise: ['¡Qué chévere!', '¡Uy, bacano!', '¡Muy bien, parce!', '¡Qué bueno!', '¡Excelente!'],
      hello: '¡Hola, hola! ¿Qué más? Soy Mateo, de Medellín, Colombia. ¡Qué chévere conocerte!' },
    { id: 'lucia', name: 'Lucía', from: 'Lima 🇵🇪', emoji: '👩🏻‍🍳', color: '#2f9e44', pitch: 1.1, rate: 0.92, accent: 'es-US',
      bio: '35 · chef · knows everything about ceviche and travel in South America',
      praise: ['¡Qué bacán!', '¡Qué rico!', '¡Muy bien!', '¡Genial!', '¡Qué interesante!'],
      hello: '¡Hola! Soy Lucía, de Lima, Perú. Me encanta conocer gente nueva. ¿Conversamos un ratito?' }
  ];

  const TOPICS = [
    { id: 'hoy', name: 'Me presento', en: 'Introduce yourself', tense: 'presente', emoji: '👋',
      qs: [
        { q: '¿Cómo te llamas y de dónde eres?', en: 'What\'s your name and where are you from?', starter: 'Me llamo... y soy de...', ex: ['Me llamo Alex y soy de Texas.', 'Soy de Chicago, pero vivo en Florida.'] },
        { q: '¿A qué te dedicas? ¿Trabajas o estudias?', en: 'What do you do? Do you work or study?', starter: 'Trabajo en... / Estudio...', ex: ['Trabajo en una oficina.', 'Soy enfermera y trabajo en un hospital.'] },
        { q: '¿Qué te gusta hacer los fines de semana?', en: 'What do you like to do on weekends?', starter: 'Me gusta...', ex: ['Me gusta ver telenovelas y cocinar.', 'Los sábados camino en el parque.'] },
        { q: '¿Por qué estás aprendiendo español?', en: 'Why are you learning Spanish?', starter: 'Estoy aprendiendo español porque...', ex: ['Porque quiero hablar con mis amigos.', 'Porque me encantan las telenovelas.'] }
      ] },
    { id: 'ayer', name: '¿Qué hiciste?', en: 'Talk about yesterday', tense: 'preterito', emoji: '⏪',
      tip: 'Use the PRETERITE for finished actions: fui, comí, trabajé, vi, hice.',
      qs: [
        { q: '¿Qué hiciste ayer?', en: 'What did you do yesterday?', starter: 'Ayer yo...', ex: ['Ayer trabajé y después vi una película.', 'Ayer fui al supermercado.'] },
        { q: '¿Qué comiste hoy?', en: 'What did you eat today?', starter: 'Hoy comí...', ex: ['Hoy comí huevos con tortillas.', 'Comí una ensalada.'] },
        { q: '¿Adónde fuiste en tus últimas vacaciones?', en: 'Where did you go on your last vacation?', starter: 'Fui a...', ex: ['Fui a la playa con mi familia.', 'Viajé a México el año pasado.'] },
        { q: '¿Qué película o serie viste la semana pasada?', en: 'What movie or show did you watch last week?', starter: 'Vi...', ex: ['Vi una telenovela mexicana.', 'Vi una película de acción.'] }
      ] },
    { id: 'nino', name: 'Cuando era niño', en: 'Your childhood', tense: 'imperfecto', emoji: '🧸',
      tip: 'Use the IMPERFECT for habits and descriptions in the past: vivía, jugaba, era, tenía, me gustaba.',
      qs: [
        { q: 'Cuando eras niño o niña, ¿dónde vivías?', en: 'When you were a kid, where did you live?', starter: 'Cuando era niño/niña, vivía en...', ex: ['Cuando era niña, vivía en una casa pequeña.', 'Vivía en Nueva York con mis abuelos.'] },
        { q: '¿Qué te gustaba hacer después de la escuela?', en: 'What did you like to do after school?', starter: 'Me gustaba...', ex: ['Me gustaba jugar con mis amigos.', 'Siempre veía caricaturas.'] },
        { q: '¿Cómo era tu mejor amigo o amiga?', en: 'What was your best friend like?', starter: 'Mi mejor amigo era...', ex: ['Era muy divertido y tenía un perro.', 'Mi mejor amiga era muy inteligente.'] }
      ] },
    { id: 'planes', name: 'Mis planes', en: 'Future plans', tense: 'futuro', emoji: '🗓️',
      tip: 'Use "voy a + verb" (going to) or the future: iré, haré, viajaré. For dreams use the conditional: me gustaría...',
      qs: [
        { q: '¿Qué vas a hacer este fin de semana?', en: 'What are you going to do this weekend?', starter: 'Voy a...', ex: ['Voy a descansar y ver una película.', 'Voy a visitar a mi familia.'] },
        { q: 'Si pudieras viajar a cualquier país, ¿adónde irías?', en: 'If you could travel to any country, where would you go?', starter: 'Iría a...', ex: ['Iría a Colombia porque es muy bonito.', 'Me gustaría ir a Perú.'] },
        { q: '¿Qué harás para practicar español este año?', en: 'What will you do to practice Spanish this year?', starter: 'Voy a... / Practicaré...', ex: ['Voy a practicar todos los días.', 'Veré telenovelas sin subtítulos.'] }
      ] },
    { id: 'consejos', name: 'Dame un consejo', en: 'Give advice (subjunctive)', tense: 'subjPres', emoji: '💡',
      tip: 'Use "Te recomiendo que..." or "Es importante que..." + SUBJUNCTIVE: comas, vayas, hables, practiques.',
      qs: [
        { q: 'Quiero mejorar mi inglés. ¿Qué me recomiendas?', en: 'I want to improve my English. What do you recommend?', starter: 'Te recomiendo que...', ex: ['Te recomiendo que veas series en inglés.', 'Es importante que practiques todos los días.'] },
        { q: 'Estoy muy cansada. ¿Qué me aconsejas?', en: 'I\'m really tired. What do you advise?', starter: 'Es mejor que...', ex: ['Es mejor que duermas más.', 'Te recomiendo que tomes un descanso.'] },
        { q: 'Mi amiga viene a tu ciudad. ¿Qué quieres que visite?', en: 'My friend is coming to your city. What do you want her to visit?', starter: 'Quiero que visite...', ex: ['Quiero que visite el parque central.', 'Quiero que coma en mi restaurante favorito.'] }
      ] }
  ];

  root.Lessons = { SCENES, VIDEO_CATS, VIDEOS, PARTNERS, TOPICS };
})(typeof window !== 'undefined' ? window : globalThis);
