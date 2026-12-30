/* More built-in scenes and call topics (original dialogues written for learning). */
(function (root) {
  const L = root.Lessons;

  L.SCENES.push(
  /* ---------- 1. Telenovela: ser vs. estar ---------- */
  {
    id: 'maria4', cat: 'telenovelas', show: 'María la del Barrio', title: 'María aprende a leer',
    emoji: '🌹', level: 'Intermedio', focus: 'ser vs. estar',
    desc: 'Vladimir the butler teaches María her first letters, and Don Fernando is proud. Practice scene inspired by the 1995 Mexican telenovela.',
    chars: [
      { name: 'Vladimir', color: '#495057', emoji: '🤵🏻', pitch: 0.8, rate: 0.9 },
      { name: 'María', color: '#845ef7', emoji: '👩🏽', pitch: 1.25, rate: 1.05 },
      { name: 'Don Fernando', color: '#5f3dc4', emoji: '👴', pitch: 0.7, rate: 0.92 }
    ],
    lines: [
      { s: 'Vladimir', es: 'Señorita María, ¿está lista para su clase? El señor dice que hoy es un día muy importante.', en: 'Miss María, are you ready for your class? The master says today is a very important day.',
        n: { 'está': '"Estar lista" = to be ready (a temporary state). Careful: "ser lista" means to be clever!', es: 'Ser describes what kind of day it is – a characteristic, not a passing condition.' } },
      { s: 'María', es: 'Ay, Vladimir, estoy muy nerviosa. Yo no soy buena para estas cosas de los libros.', en: 'Oh, Vladimir, I\'m really nervous. I\'m not good at this book stuff.',
        n: { estoy: 'Estar for a feeling she has right now (nervous).', soy: 'Ser because she thinks of "not being good at it" as part of who she is – a trait.' } },
      { s: 'Vladimir', es: 'Usted no es tonta, señorita. Solo está asustada porque nunca tuvo la oportunidad.', en: 'You\'re not stupid, miss. You\'re just scared because you never had the chance.',
        n: { es: 'Ser for a permanent characteristic (intelligence).', 'está': 'Estar for a temporary condition: she is scared at this moment.', tuvo: 'Preterite of "tener": her whole past is seen as one closed block – she never got the chance.' } },
      { s: 'Vladimir', es: 'Mire, esta letra es la eme. ¿Dónde está la eme en su nombre?', en: 'Look, this letter is "M". Where is the "M" in your name?',
        n: { mire: 'Usted command of "mirar" – polite "look". Vladimir always uses usted with her.', es: 'Ser to identify what something is.', 'está': 'Estar for location – always estar for WHERE something is.' } },
      { s: 'María', es: '¡Aquí está! Eme, a, erre... ¡Ma-rí-a! ¡Es mi nombre! ¡Está escrito aquí!', en: 'Here it is! M, A, R... Ma-rí-a! It\'s my name! It\'s written here!',
        n: { 'está': 'Estar twice: for location ("Aquí está") and with a participle for a resulting state ("está escrito" = it\'s written).', es: 'Ser to identify: this word IS my name.' } },
      { s: 'Don Fernando', es: '¿Qué es todo este escándalo? ¿Dónde están todos?', en: 'What is all this racket? Where is everybody?',
        n: { es: '"¿Qué es...?" asks what something is – identity, so ser.', 'están': 'Estar for location of people.' } },
      { s: 'María', es: '¡Don Fernando! Estamos en la biblioteca. ¡Ya sé leer mi nombre!', en: 'Don Fernando! We\'re in the library. I can read my name now!',
        n: { estamos: 'Estar for where they are.', 'sé': '"Saber + infinitive" = to know how to do something. "Sé leer" = I can read.' } },
      { s: 'Don Fernando', es: '¡Qué maravilla, hija! Estoy muy orgulloso de ti. Eres una muchacha muy inteligente.', en: 'How wonderful, dear! I\'m very proud of you. You\'re a very intelligent girl.',
        n: { estoy: 'Estar for his feeling right now (proud).', eres: 'Ser + noun ("una muchacha...") – with a noun you always use ser.' } },
      { s: 'María', es: 'Gracias. Oiga, la fiesta de mañana es en el jardín, ¿verdad? Quiero leer las tarjetas de los invitados.', en: 'Thank you. Say, tomorrow\'s party is in the garden, right? I want to read the guests\' cards.',
        n: { es: 'Tricky rule: for where an EVENT takes place, use ser, not estar. "La fiesta es en el jardín."', quiero: 'Querer + infinitive: "quiero leer" = I want to read.' } },
      { s: 'Vladimir', es: 'Así es, señorita. La fiesta es a las ocho, y las tarjetas ya están en la mesa.', en: 'That\'s right, miss. The party is at eight, and the cards are already on the table.',
        n: { es: 'Ser for the time of an event.', 'están': 'Estar for the location of objects (the cards) – compare with the party, which uses ser.' } },
      { s: 'María', es: 'Entonces esta noche voy a practicar hasta que esté perfecta.', en: 'Then tonight I\'m going to practice until I\'m perfect.',
        n: { voy: 'Ir a + infinitive: her plan for tonight.', 'esté': 'Subjunctive of estar after "hasta que" – the moment hasn\'t happened yet.' } },
      { s: 'Don Fernando', es: 'Así me gusta. Pero no estés tan seria, María. Aprender también es divertido.', en: 'That\'s what I like to see. But don\'t be so serious, María. Learning is fun too.',
        n: { 'estés': 'Negative tú command of estar (uses the subjunctive form). Estar seria = looking serious right now.', es: 'Ser divertido = to be fun (a characteristic). "Estar divertido" would mean "to be amused".' } }
    ]
  },

  /* ---------- 2. Telenovela: por vs. para ---------- */
  {
    id: 'betty1', cat: 'telenovelas', show: 'Yo soy Betty, la fea', title: 'Un día en Ecomoda',
    emoji: '👓', level: 'Intermedio', focus: 'por vs. para · usted commands',
    desc: 'Betty works overtime for Don Armando while Patricia makes trouble at the office. Practice scene inspired by the Colombian telenovela "Yo soy Betty, la fea".',
    chars: [
      { name: 'Don Armando', color: '#1971c2', emoji: '👨🏻‍💼', pitch: 0.85, rate: 1.05 },
      { name: 'Betty', color: '#1098ad', emoji: '👓', pitch: 1.2, rate: 1.1 },
      { name: 'Patricia', color: '#748ffc', emoji: '💁🏼‍♀️', pitch: 1.35, rate: 1.0 }
    ],
    lines: [
      { s: 'Don Armando', es: 'Beatriz, necesito el informe para mañana a las nueve. Es para la junta directiva.', en: 'Beatriz, I need the report by tomorrow at nine. It\'s for the board of directors.',
        n: { necesito: 'Present: what he needs right now.', para: 'Para points to a destination: a deadline ("para mañana" = by tomorrow) and a recipient ("para la junta" = for the board).' } },
      { s: 'Betty', es: 'Sí, doctor, con mucho gusto. Me quedo hasta tarde por usted... digo, ¡por la empresa!', en: 'Yes, sir, gladly. I\'ll stay late for you... I mean, for the company!',
        n: { quedo: 'Present tense for something she\'ll do soon. "Quedarse" = to stay. In Colombia office workers often call the boss "doctor".', por: 'Por = for the sake of / because of. She\'s staying late on his behalf (oops!) – not "in order to".' } },
      { s: 'Patricia', es: 'Ay, por favor. ¿Por qué siempre le da el trabajo importante a ella? Yo también trabajo aquí, Armando.', en: 'Oh, please. Why do you always give the important work to her? I work here too, Armando.',
        n: { da: 'Present for a habit ("siempre"). "Le da" = you give (to) her – "le" is the indirect object.', trabajo: 'Present, yo form: a fact about her.' } },
      { s: 'Don Armando', es: 'Patricia, ¿usted para qué vino? ¿Para trabajar o para tomar café?', en: 'Patricia, what did you come here for? To work or to drink coffee?',
        n: { para: 'Para = purpose. "¿Para qué?" = what for? "Para trabajar" = in order to work.', vino: 'Preterite of "venir", usted form: she came (a finished action). Same spelling as "vino" = wine!' } },
      { s: 'Patricia', es: 'Vine para hablar con usted, pero veo que está muy ocupado con su secretaria.', en: 'I came to talk to you, but I see you\'re very busy with your secretary.',
        n: { vine: 'Preterite of "venir", yo form: irregular stem "vin-" with no accent.', para: 'Purpose again: para + infinitive = in order to.', 'está': 'Estar + ocupado: a temporary state.' } },
      { s: 'Betty', es: '¡Qué pena con usted, doña Patricia! Si quiere, le paso un mensaje al doctor por correo.', en: 'I\'m so sorry, Doña Patricia! If you like, I can pass the doctor a message by email.',
        n: { paso: 'Present used to offer something right away ("I\'ll pass").', por: 'Por = by means of: "por correo" (by email), "por teléfono" (by phone). "¡Qué pena con usted!" is a very Colombian "I\'m so sorry".' } },
      { s: 'Don Armando', es: 'No, no. Beatriz, usted que camina por todo el edificio: lleve estos papeles a Mario, por favor.', en: 'No, no. Beatriz, you walk all over the building: take these papers to Mario, please.',
        n: { por: 'Por = through / around a place: "por todo el edificio".', lleve: 'Usted command of "llevar" (to take). -ar verbs switch to -e in usted commands.' } },
      { s: 'Betty', es: 'Claro, doctor. ¿Y estas facturas? ¿Las pago hoy o las dejo para el lunes?', en: 'Sure, sir. And these invoices? Do I pay them today or leave them for Monday?',
        n: { las: '"Las" = them (las facturas). Object pronouns go right before a conjugated verb.', pago: 'Present used to ask "shall I...?".', para: 'Para = deadline: "para el lunes" = for / by Monday.' } },
      { s: 'Don Armando', es: 'Páguelas hoy. Las compramos por dos millones de pesos y hay que pagarlas antes de las cinco.', en: 'Pay them today. We bought them for two million pesos and they have to be paid before five.',
        n: { 'páguelas': 'Affirmative usted command of "pagar" with "las" attached to the end (hence the written accent).', compramos: 'Preterite, nosotros. It looks like the present – context tells you it\'s past.', por: 'Por = in exchange for (price).' } },
      { s: 'Patricia', es: 'Por lo menos dígale a su secretaria que se arregle un poquito para la fiesta de esta noche.', en: 'At least tell your secretary to fix herself up a bit for tonight\'s party.',
        n: { 'dígale': 'Usted command of "decir" + "le" (to her) attached.', arregle: 'Subjunctive: after "decir que" used as an ORDER (tell her to...), the second verb goes in the subjunctive.', para: 'Para = for an event / purpose.' } },
      { s: 'Betty', es: 'No se preocupe, doña Patricia. Por dentro soy muy bonita, y eso es para siempre.', en: 'Don\'t worry, Doña Patricia. On the inside I\'m very pretty, and that\'s forever.',
        n: { preocupe: 'Negative usted command of "preocuparse": "no se preocupe" = don\'t worry.', soy: 'Ser for an essential quality.', para: '"Para siempre" = forever (a fixed expression with para).' } },
      { s: 'Don Armando', es: 'Por eso la necesito, Beatriz. Por inteligente y por leal.', en: 'That\'s why I need you, Beatriz. Because you\'re smart and loyal.',
        n: { por: 'Por = reason / cause: "por eso" (that\'s why), "por inteligente" (because she\'s smart).', la: '"La" = her / you (usted, feminine) – direct object of "necesito".', necesito: 'Present: how things are now.' } }
    ]
  },

  /* ---------- 3. Life: doctor (Mexico) ---------- */
  {
    id: 'doctor', cat: 'life', show: 'Escena original · México', title: 'En el consultorio',
    emoji: '🩺', level: 'Intermedio', focus: 'present perfect (he/ha + participle) vs. preterite',
    desc: 'Carlos visits a doctor in Mexico City with a sore throat. Hear how "he tomado / ha tenido" talks about a period up to now.',
    chars: [
      { name: 'Doctora', color: '#2b8a3e', emoji: '👩🏽‍⚕️', pitch: 1.1, rate: 0.95 },
      { name: 'Carlos', color: '#4263eb', emoji: '🧑🏻', pitch: 0.85, rate: 1.0 }
    ],
    lines: [
      { s: 'Doctora', es: 'Buenos días, pásele. Siéntese, por favor. ¿Qué le ha pasado?', en: 'Good morning, come in. Please sit down. What\'s been happening?',
        n: { 'pásele': 'Very Mexican, polite "come in": usted command of "pasar" + a friendly "le".', 'siéntese': 'Usted command of "sentarse" with "se" attached.', ha: '"Ha pasado" = present perfect: what has happened recently, still affecting him now.' } },
      { s: 'Carlos', es: 'Buenos días, doctora. Me he sentido muy mal toda la semana. Me duele mucho la garganta.', en: 'Good morning, doctor. I\'ve felt really bad all week. My throat hurts a lot.',
        n: { he: '"He sentido" = I have felt. Present perfect because "toda la semana" is a period that reaches up to now.', duele: '"Doler" works like "gustar": the throat is the subject – it hurts (to) me. o→ue.' } },
      { s: 'Doctora', es: '¿Ha tenido fiebre? ¿Ha tomado alguna medicina?', en: 'Have you had a fever? Have you taken any medicine?',
        n: { ha: 'Usted form of haber. She asks about anything in the time up to now.', tomado: 'Past participle of "tomar". The participle never changes: ha tomado, he tomado, hemos tomado.' } },
      { s: 'Carlos', es: 'Sí, anoche tuve fiebre, pero no he tomado nada. No he podido dormir bien.', en: 'Yes, last night I had a fever, but I haven\'t taken anything. I haven\'t been able to sleep well.',
        n: { tuve: 'Preterite – "anoche" (last night) is a finished time, so no present perfect here.', he: 'Present perfect: no specific time, it\'s about "up to now".', podido: 'Participle of "poder": "no he podido" = I haven\'t been able to.' } },
      { s: 'Doctora', es: '¿Mande? Disculpe, no le escuché bien.', en: 'Sorry? Excuse me, I didn\'t hear you well.',
        n: { mande: '"¿Mande?" is the polite Mexican "pardon?" – literally a usted command of "mandar" (at your command).', 'escuché': 'Preterite: a single moment that just ended.' } },
      { s: 'Carlos', es: 'Que no he tomado nada. Es que he trabajado mucho y no he tenido tiempo de ir a la farmacia.', en: 'That I haven\'t taken anything. It\'s just that I\'ve been working a lot and haven\'t had time to go to the pharmacy.',
        n: { he: 'Three present perfects: all about this recent period that isn\'t over. "Que..." at the start = "(I said) that...".', trabajado: 'Participle of "trabajar" (-ar → -ado).', tenido: 'Participle of "tener" (-er → -ido).' } },
      { s: 'Doctora', es: 'A ver, abra la boca y diga «aaa»... Sí, tiene la garganta muy inflamada.', en: 'Let\'s see, open your mouth and say "aaa"... Yes, your throat is very swollen.',
        n: { abra: 'Usted command of "abrir": -ir verbs switch to -a.', diga: 'Usted command of "decir" – from the yo form "digo".', tiene: 'Spanish says "you have the throat swollen" instead of "your throat is swollen".' } },
      { s: 'Doctora', es: '¿Alguna vez ha sido alérgico a la penicilina?', en: 'Have you ever been allergic to penicillin?',
        n: { ha: '"Alguna vez" (ever) + present perfect = life experience up to now.', sido: 'Participle of "ser": "ha sido" = has been.' } },
      { s: 'Carlos', es: 'No, nunca he tenido alergias. ¿Es algo grave, doctora?', en: 'No, I\'ve never had allergies. Is it something serious, doctor?',
        n: { he: '"Nunca he..." = I have never... – a classic present perfect pattern.', es: 'Ser for what kind of thing it is.' } },
      { s: 'Doctora', es: 'No se preocupe, es una infección. Le voy a dar un antibiótico. Tómelo cada ocho horas.', en: 'Don\'t worry, it\'s an infection. I\'m going to give you an antibiotic. Take it every eight hours.',
        n: { preocupe: 'Negative usted command of "preocuparse".', voy: 'Ir a + dar = going to give.', 'tómelo': 'Usted command + "lo" (it = the antibiotic) attached at the end.' } },
      { s: 'Carlos', es: '¿Y cuándo me voy a sentir mejor? Ahorita tengo mucho trabajo.', en: 'And when am I going to feel better? Right now I have a lot of work.',
        n: { voy: 'Ir a + sentir(se): "me voy a sentir" = I\'m going to feel. The "me" can go before "voy" or on the end: "voy a sentirme".', tengo: 'Present. "Ahorita" = right now (very Mexican).' } },
      { s: 'Doctora', es: 'En dos o tres días. Pero ya ha trabajado suficiente: descanse y tome mucha agua.', en: 'In two or three days. But you\'ve worked enough already: rest and drink lots of water.',
        n: { ha: 'Present perfect: all the work up to now.', descanse: 'Usted command of "descansar".', tome: 'Usted command of "tomar" – in Latin America "tomar" = to drink.' } }
    ]
  },

  /* ---------- 4. Life: job interview (Colombia) ---------- */
  {
    id: 'entrevista', cat: 'life', show: 'Escena original · Colombia', title: 'La entrevista de trabajo',
    emoji: '💼', level: 'Avanzado', focus: 'conditional · si + past subjunctive',
    desc: 'Andrés has a job interview in Bogotá. Very polite "usted" Spanish, full of "would" (conditional) and "if I had..." (si + past subjunctive).',
    chars: [
      { name: 'Señora Ospina', color: '#1971c2', emoji: '👩🏻‍💼', pitch: 1.05, rate: 0.95 },
      { name: 'Andrés', color: '#0c8599', emoji: '🧑🏽‍💼', pitch: 0.9, rate: 1.05 }
    ],
    lines: [
      { s: 'Señora Ospina', es: 'Buenos días, Andrés. Siga, por favor, y siéntese. ¿Le gustaría un tintico?', en: 'Good morning, Andrés. Come in, please, and have a seat. Would you like a little coffee?',
        n: { siga: '"Siga" (usted command of "seguir") = come in – very Colombian.', 'gustaría': 'Conditional = "would like". Softer and more polite than "¿Quiere...?". A "tintico" is a small black coffee in Colombia.' } },
      { s: 'Andrés', es: 'Muy amable, señora Ospina. Sí, me encantaría, muchas gracias.', en: 'Very kind, Mrs. Ospina. Yes, I\'d love one, thank you very much.',
        n: { 'encantaría': 'Conditional of "encantar": "I would love it" – the polite way to accept.' } },
      { s: 'Señora Ospina', es: 'Cuénteme, ¿por qué le gustaría trabajar en nuestra empresa?', en: 'Tell me, why would you like to work at our company?',
        n: { 'cuénteme': 'Usted command of "contar" (o→ue) + "me". "Cuénteme" = tell me.', 'gustaría': 'Conditional for a polite question about wishes.' } },
      { s: 'Andrés', es: 'Porque me encanta el diseño, y creo que podría aprender mucho con ustedes.', en: 'Because I love design, and I think I could learn a lot with you.',
        n: { encanta: 'Present: a fact about him. Like "gustar", the thing loved is the subject.', 'podría': 'Conditional of "poder" = could. It sounds modest – more humble than "puedo".' } },
      { s: 'Señora Ospina', es: 'Muy bien. Ahora, una pregunta difícil: si tuviera un problema con un compañero, ¿qué haría?', en: 'Very good. Now, a hard question: if you had a problem with a coworker, what would you do?',
        n: { tuviera: 'Past subjunctive after "si" for an imaginary situation: "si tuviera" = if you had.', 'haría': 'Conditional = would do. The formula: si + past subjunctive, conditional.' } },
      { s: 'Andrés', es: 'Primero hablaría con él en privado. Si eso no sirviera, le pediría ayuda a mi jefe.', en: 'First I would talk to him in private. If that didn\'t work, I would ask my boss for help.',
        n: { 'hablaría': 'Conditional: what he would do in the imagined situation.', sirviera: 'Past subjunctive of "servir" (to work / be useful) after "si".', 'pediría': 'Conditional of "pedir" (to ask for). Regular: infinitive + -ía.' } },
      { s: 'Señora Ospina', es: 'Y si le ofreciéramos el puesto, ¿cuándo podría empezar?', en: 'And if we offered you the position, when could you start?',
        n: { 'ofreciéramos': 'Past subjunctive, nosotros form – note the accent. "Si" + imaginary offer.', 'podría': 'Conditional, usted form: "could you".' } },
      { s: 'Andrés', es: 'Podría empezar el lunes. Pero si fuera posible, me gustaría conocer al equipo antes.', en: 'I could start on Monday. But if it were possible, I\'d like to meet the team first.',
        n: { 'podría': 'Conditional, yo form (same as usted).', fuera: 'Past subjunctive of "ser": "si fuera posible" = if it were possible – a very polite formula.', 'gustaría': '"Me gustaría" = I would like.' } },
      { s: 'Señora Ospina', es: 'Claro que sí. ¿Y cuánto esperaría ganar usted?', en: 'Of course. And how much would you expect to earn?',
        n: { 'esperaría': 'Conditional makes a delicate question (salary!) softer: "would you expect".', ganar: 'Infinitive after another verb: esperar + ganar.' } },
      { s: 'Andrés', es: 'Si pudiera escoger, pediría un poco más, pero estaría abierto a negociar.', en: 'If I could choose, I\'d ask for a bit more, but I\'d be open to negotiating.',
        n: { pudiera: 'Past subjunctive of "poder" (irregular stem "pud-") after "si".', 'pediría': 'Conditional – the result of the "if".', 'estaría': 'Conditional of "estar": would be (open).' } },
      { s: 'Señora Ospina', es: 'Me parece justo. Yo, en su lugar, diría lo mismo.', en: 'That seems fair to me. In your place, I would say the same thing.',
        n: { parece: '"Parecer" works like "gustar": "me parece" = it seems to me.', 'diría': 'Conditional of "decir" (irregular stem "dir-"). "En su lugar" = in your shoes, so it\'s hypothetical.' } },
      { s: 'Andrés', es: 'Qué pena preguntarle, pero... ¿cuándo me avisarían?', en: 'Sorry to ask, but... when would you let me know?',
        n: { preguntarle: 'Infinitive + "le" attached: to ask you.', 'avisarían': 'Conditional, ustedes form (the company). Sounds much more polite than "¿cuándo me avisan?".' } },
      { s: 'Señora Ospina', es: 'Tranquilo, con mucho gusto. Lo llamamos esta misma semana.', en: 'Don\'t worry, gladly. We\'ll call you this very week.',
        n: { lo: '"Lo" = you (usted, masculine) as a direct object.', llamamos: 'Present for a near-future promise – very common in speech.' } }
    ]
  },

  /* ---------- 5. Life: taxi to the airport (Peru) ---------- */
  {
    id: 'taxi', cat: 'life', show: 'Escena original · Perú', title: 'Taxi al aeropuerto',
    emoji: '🚕', level: 'Intermedio', focus: 'commands: tú vs. usted, affirmative vs. negative',
    desc: 'Laura rushes to the airport in Lima, then asks for directions inside. Hear friendly tú commands and polite usted commands side by side.',
    chars: [
      { name: 'Diego', color: '#7048e8', emoji: '🧑🏻', pitch: 0.9, rate: 1.12 },
      { name: 'Laura', color: '#5c7cfa', emoji: '👩🏼', pitch: 1.2, rate: 1.05 },
      { name: 'Taxista', color: '#495057', emoji: '👨🏽', pitch: 0.7, rate: 0.95 },
      { name: 'Empleada', color: '#1098ad', emoji: '👩🏽‍✈️', pitch: 1.15, rate: 0.9 }
    ],
    lines: [
      { s: 'Diego', es: 'Laura, ¡apúrate! El vuelo sale a las diez. No te olvides del pasaporte.', en: 'Laura, hurry up! The flight leaves at ten. Don\'t forget your passport.',
        n: { 'apúrate': 'Affirmative tú command of "apurarse" with "te" attached. Very common in Latin America.', sale: 'Present for a scheduled event (timetables).', olvides: 'NEGATIVE tú command uses the subjunctive: "no te olvides" (not "no te olvida").' } },
      { s: 'Laura', es: 'Tranquilo, ya lo tengo. Espérame en la puerta cuatro y no te vayas sin mí.', en: 'Relax, I already have it. Wait for me at gate four and don\'t leave without me.',
        n: { lo: '"Lo" = it (el pasaporte).', 'espérame': 'Affirmative tú command + "me" attached.', vayas: 'Negative tú command of "irse" – subjunctive "vayas".' } },
      { s: 'Laura', es: 'Buenos días, señor. Al aeropuerto Jorge Chávez, por favor. ¿Cuánto me cobra?', en: 'Good morning, sir. To Jorge Chávez airport, please. How much will you charge me?',
        n: { cobra: 'Present, usted form: "How much do you charge me?" Always agree on the price first in a Lima taxi!' } },
      { s: 'Taxista', es: 'Cuarenta soles, señorita. Suba nomás y póngase el cinturón.', en: 'Forty soles, miss. Go ahead and get in, and put on your seatbelt.',
        n: { suba: 'Usted command of "subir" (get in). "Nomás" softens it: "go right ahead".', 'póngase': 'Usted command of "ponerse" (irregular: pong-) with "se" attached.' } },
      { s: 'Laura', es: 'Está bien, pero por favor no vaya por la Javier Prado, que a esta hora hay mucho tráfico.', en: 'Okay, but please don\'t go along Javier Prado, because at this time there\'s a lot of traffic.',
        n: { vaya: 'Negative usted command of "ir". Usted commands look the same affirmative or negative.', hay: '"Hay" = there is / there are (from "haber").' } },
      { s: 'Taxista', es: 'No se preocupe, pe. Conozco un atajo por la Costa Verde. Llegamos al toque.', en: 'Don\'t worry. I know a shortcut along the Costa Verde. We\'ll get there in no time.',
        n: { preocupe: 'Negative usted command of "preocuparse". "Pe" is a Peruvian filler word (from "pues").', conozco: 'Yo form of "conocer" – irregular "-zco".', llegamos: 'Present used for a confident near future. "Al toque" = right away (Peru).' } },
      { s: 'Taxista', es: 'Listo, señorita, ya llegamos. Bájese por este lado y no deje nada en el carro.', en: 'Done, miss, we\'re here. Get out on this side and don\'t leave anything in the car.',
        n: { llegamos: 'Preterite, nosotros: "we (have) arrived". Same spelling as the present – "ya" signals it\'s done.', 'bájese': 'Usted command of "bajarse" (to get out of a vehicle).', deje: 'Negative usted command of "dejar".' } },
      { s: 'Laura', es: 'Muchas gracias, señor. Aquí tiene. Quédese con el cambio.', en: 'Thank you very much, sir. Here you go. Keep the change.',
        n: { tiene: '"Aquí tiene" = here you go (literally "here you have").', 'quédese': 'Usted command of "quedarse": "quédese con..." = keep...' } },
      { s: 'Laura', es: 'Disculpe, señorita, ¿dónde queda el mostrador para el vuelo a Cusco?', en: 'Excuse me, miss, where is the counter for the flight to Cusco?',
        n: { disculpe: 'Usted command of "disculpar" = excuse me.', queda: '"Quedar" = to be located. "¿Dónde queda...?" is very common for asking directions.' } },
      { s: 'Empleada', es: 'Siga derecho, pase el control y voltee a la izquierda. Está al fondo.', en: 'Go straight, go through security and turn left. It\'s at the back.',
        n: { siga: 'Usted command of "seguir" (e→i): keep going.', pase: 'Usted command of "pasar".', voltee: 'Usted command of "voltear" = to turn (Latin America).' } },
      { s: 'Laura', es: '¿Derecho y luego a la izquierda? Perdone, ¿me lo repite, por favor?', en: 'Straight and then left? Sorry, could you repeat it for me, please?',
        n: { perdone: 'Usted command of "perdonar".', lo: '"Me lo" = it to me. Indirect (me) comes before direct (lo).', repite: 'Present tense as a polite request: "¿me lo repite?" = will you repeat it for me?' } },
      { s: 'Empleada', es: 'Claro. Camine hasta el final y doble a la izquierda. ¡No corra, que todavía tiene tiempo!', en: 'Sure. Walk to the end and turn left. Don\'t run, you still have time!',
        n: { camine: 'Usted command of "caminar".', doble: 'Usted command of "doblar" = to turn (at a corner).', corra: 'Negative usted command of "correr".' } },
      { s: 'Diego', es: '¡Laura, aquí estoy! Ven, ven... ¡corre, que ya están abordando!', en: 'Laura, I\'m here! Come, come... run, they\'re already boarding!',
        n: { ven: 'Irregular tú command of "venir". Compare usted: "venga".', corre: 'Affirmative tú command = same as the él/ella present. Compare with the usted "No corra" above!' } }
    ]
  },

  /* ---------- 6. Sitcom: who broke the vase ---------- */
  {
    id: 'florero', cat: 'sitcoms', show: 'Escena original · México', title: '¿Quién rompió el florero?',
    emoji: '🏺', level: 'Intermedio', focus: 'preterite vs. imperfect · object pronouns (lo, le, se lo)',
    desc: 'Grandma\'s vase is broken and the whole family has an alibi. A sitcom-style dinner argument full of "estaba / rompió" and "me lo dijiste".',
    chars: [
      { name: 'Mamá', color: '#7048e8', emoji: '👩🏽', pitch: 1.15, rate: 1.05 },
      { name: 'Papá', color: '#1c7ed6', emoji: '👨🏽', pitch: 0.75, rate: 0.95 },
      { name: 'Sebas', color: '#1098ad', emoji: '👦🏻', pitch: 1.35, rate: 1.12 },
      { name: 'Lupita', color: '#845ef7', emoji: '👧🏽', pitch: 1.55, rate: 1.1 }
    ],
    lines: [
      { s: 'Mamá', es: 'A ver, ¿quién rompió el florero de la abuela? Estaba en la mesa cuando salí.', en: 'Okay, who broke Grandma\'s vase? It was on the table when I left.',
        n: { 'rompió': 'Preterite: one completed event (the breaking).', estaba: 'Imperfect: describes where the vase was – background.', 'salí': 'Preterite: the moment she left.' } },
      { s: 'Sebas', es: 'Yo no fui. Yo estaba en mi cuarto haciendo la tarea.', en: 'It wasn\'t me. I was in my room doing homework.',
        n: { fui: '"Yo no fui" = it wasn\'t me. Preterite of "ser" (same as "ir"!).', estaba: 'Imperfect progressive (estaba + -ando/-iendo): what he was in the middle of doing.' } },
      { s: 'Lupita', es: '¡Mentira! Estabas jugando con la pelota en la sala. Yo te vi.', en: 'Liar! You were playing with the ball in the living room. I saw you.',
        n: { estabas: 'Imperfect: an ongoing action in the past.', te: '"Te" = you, direct object of "vi".', vi: 'Preterite of "ver": a single moment of seeing.' } },
      { s: 'Sebas', es: 'Bueno, sí jugaba, pero no lo toqué. La pelota se cayó sola.', en: 'Well, yes, I was playing, but I didn\'t touch it. The ball fell by itself.',
        n: { jugaba: 'Imperfect: "I was playing" – the situation.', lo: '"Lo" = it (el florero).', 'toqué': 'Preterite of "tocar": c→qu before é to keep the hard sound.' } },
      { s: 'Papá', es: '¿Sola? Mira, mijo, cuando yo era niño, siempre decía lo mismo.', en: 'By itself? Look, son, when I was a kid, I always said the same thing.',
        n: { era: 'Imperfect of "ser" for age / a stage of life: "cuando era niño".', 'decía': 'Imperfect for a habit – "siempre decía" = I always used to say.' } },
      { s: 'Mamá', es: 'Jorge, no le des ideas. Sebastián, ¿dónde están los pedazos? ¿Los tiraste?', en: 'Jorge, don\'t give him ideas. Sebastián, where are the pieces? Did you throw them away?',
        n: { le: '"Le" = to him (indirect object).', des: 'Negative tú command of "dar" – subjunctive form "des".', tiraste: 'Preterite, tú form. "Los" = them (los pedazos).' } },
      { s: 'Sebas', es: 'No, los escondí debajo del sillón. Pensaba arreglarlo antes de que llegaras.', en: 'No, I hid them under the couch. I was planning to fix it before you got home.',
        n: { 'escondí': 'Preterite: a completed action.', pensaba: 'Imperfect of "pensar" + infinitive = "was planning to" (a plan that didn\'t happen).', arreglarlo: 'Infinitive with "lo" (it = the vase) attached to the end.' } },
      { s: 'Lupita', es: 'Y además, mamá, el florero ya estaba roto. Papá lo pegó con pegamento el mes pasado.', en: 'And besides, Mom, the vase was already broken. Dad glued it together last month.',
        n: { estaba: 'Imperfect: describes the vase\'s condition at that time.', 'pegó': 'Preterite of "pegar" (to glue / to stick): "el mes pasado" is a finished time.' } },
      { s: 'Papá', es: '¡Lupita! Ese era nuestro secreto...', en: 'Lupita! That was our secret...',
        n: { era: 'Imperfect of "ser": describes what it was (and no longer is!).' } },
      { s: 'Mamá', es: '¿Cómo? ¿Tú lo rompiste primero y no me lo dijiste?', en: 'What? You broke it first and you didn\'t tell me?',
        n: { rompiste: 'Preterite, tú form.', me: '"Me lo" = it to me. The indirect pronoun (me) always comes before the direct one (lo).', dijiste: 'Preterite of "decir" – irregular stem "dij-".' } },
      { s: 'Papá', es: 'Es que se me cayó mientras limpiaba. Te lo iba a decir, mi amor, te lo juro.', en: 'It\'s just that I dropped it while I was cleaning. I was going to tell you, honey, I swear.',
        n: { 'cayó': '"Se me cayó" = it fell on me (I dropped it by accident). Preterite: a sudden event.', limpiaba: 'Imperfect after "mientras" (while): the background action.', iba: '"Iba a + infinitive" = was going to (but didn\'t).' } },
      { s: 'Mamá', es: 'Ay, esta familia... Bueno, ¡se lo voy a contar todo a la abuela!', en: 'Oh, this family... Well, I\'m going to tell Grandma everything!',
        n: { lo: '"Se lo" = it to her. "Le" changes to "se" before lo/la/los/las (never "le lo").', voy: 'Ir a + contar: going to tell.' } },
      { s: 'Lupita', es: '¡No, mamá, por favor, no se lo cuentes!', en: 'No, Mom, please, don\'t tell her!',
        n: { cuentes: 'Negative tú command of "contar" (o→ue) – subjunctive. With negative commands, pronouns go BEFORE the verb: "no se lo cuentes".' } }
    ]
  },

  /* ---------- 7. Life: phone call with abuela ---------- */
  {
    id: 'abuela', cat: 'life', show: 'Escena original · México', title: 'Llamada con la abuela',
    emoji: '📞', level: 'Intermedio', focus: 'future · ir a · subjunctive after wishes, emotions & doubt',
    desc: 'Daniel calls his grandmother to tell her he\'s coming for Christmas. Future plans mixed with "espero que", "me alegra que" and "dudo que".',
    chars: [
      { name: 'Abuela', color: '#5f3dc4', emoji: '👵🏽', pitch: 1.05, rate: 0.88 },
      { name: 'Daniel', color: '#2b8a3e', emoji: '🧑🏽', pitch: 0.9, rate: 1.05 }
    ],
    lines: [
      { s: 'Abuela', es: '¿Bueno? ¿Danielito? ¡Ay, mijo, qué milagro que me llames!', en: 'Hello? Danielito? Oh, honey, what a miracle that you\'re calling me!',
        n: { bueno: '"¿Bueno?" is how Mexicans answer the phone.', llames: 'Subjunctive after an emotional reaction: "qué milagro que..." (what a surprise that...).' } },
      { s: 'Daniel', es: 'Hola, abuelita. Te llamo porque tengo noticias: voy a ir a visitarte en diciembre.', en: 'Hi, Grandma. I\'m calling because I have news: I\'m going to come visit you in December.',
        n: { llamo: 'Present: what he\'s doing right now.', voy: '"Voy a ir" = I\'m going to go. Ir a + infinitive, and the infinitive can be "ir" too!', visitarte: 'Infinitive with "te" attached.' } },
      { s: 'Abuela', es: '¡Qué padre! Me alegra mucho que vengas. ¿Cuántos días te vas a quedar?', en: 'How wonderful! I\'m so happy you\'re coming. How many days are you going to stay?',
        n: { alegra: '"Me alegra que..." = it makes me happy that... (works like "gustar").', vengas: 'Subjunctive after an emotion + que. "¡Qué padre!" = how cool (Mexico).', vas: 'Ir a + quedarse: "te vas a quedar" = you\'re going to stay.' } },
      { s: 'Daniel', es: 'Estaré allá dos semanas. Llegaré el veinte y saldré el tres de enero.', en: 'I\'ll be there two weeks. I\'ll arrive on the twentieth and leave on January third.',
        n: { 'estaré': 'Simple future: infinitive + -é. Sounds a bit firmer than "voy a estar".', 'llegaré': 'Future, yo form.', 'saldré': 'Irregular future of "salir": stem "saldr-".' } },
      { s: 'Abuela', es: '¡Entonces pasarás la Navidad con nosotros! Espero que traigas a tu novia.', en: 'So you\'ll spend Christmas with us! I hope you bring your girlfriend.',
        n: { 'pasarás': 'Future, tú form: "you will spend".', traigas: 'Subjunctive after "espero que" (I hope that). From the yo form "traigo".' } },
      { s: 'Daniel', es: 'Dudo que ella pueda ir, abuela. Tiene que trabajar en diciembre.', en: 'I doubt she can go, Grandma. She has to work in December.',
        n: { dudo: '"Dudo que" (I doubt that) always triggers the subjunctive.', pueda: 'Subjunctive of "poder" after doubt.', tiene: '"Tener que + infinitive" = to have to.' } },
      { s: 'Abuela', es: 'Qué lástima. Bueno, ojalá que venga para el Año Nuevo. Le haré mis tamales.', en: 'What a shame. Well, I hope she comes for New Year\'s. I\'ll make her my tamales.',
        n: { venga: 'Subjunctive after "ojalá (que)" = I hope / let\'s hope.', 'haré': 'Irregular future of "hacer": stem "har-". "Le" = for her.' } },
      { s: 'Daniel', es: '¿Tamales? ¡Uy! Seguro que voy a subir cinco kilos.', en: 'Tamales? Wow! I\'m sure I\'m going to gain five kilos.',
        n: { voy: '"Seguro que" expresses certainty, so NO subjunctive – normal indicative "voy a subir".', subir: '"Subir de peso / subir kilos" = to gain weight.' } },
      { s: 'Abuela', es: 'No exageres, mijo. Oye, ¿me vas a ayudar con la posada?', en: 'Don\'t exaggerate, honey. Listen, are you going to help me with the posada?',
        n: { exageres: 'Negative tú command of "exagerar" – subjunctive form.', vas: 'Ir a + ayudar. A "posada" is a Mexican Christmas party.' } },
      { s: 'Daniel', es: 'Claro que sí. Te ayudaré con todo lo que necesites.', en: 'Of course. I\'ll help you with everything you need.',
        n: { 'ayudaré': 'Future for a promise.', necesites: 'Subjunctive after "lo que" when the thing is unknown / still in the future (whatever you need).' } },
      { s: 'Abuela', es: 'Ay, qué bueno. Quiero que todos estemos juntos esta vez. Ya no soy tan joven.', en: 'Oh, good. I want all of us to be together this time. I\'m not so young anymore.',
        n: { quiero: '"Quiero que" + subjunctive: wanting something for others.', estemos: 'Subjunctive of "estar", nosotros.', soy: 'Ser for a characteristic (age).' } },
      { s: 'Daniel', es: 'No digas eso, abuelita. Te vas a sentir joven cuando me veas llegar.', en: 'Don\'t say that, Grandma. You\'re going to feel young when you see me arrive.',
        n: { digas: 'Negative tú command of "decir".', vas: 'Ir a + sentirse: going to feel.', veas: 'Subjunctive after "cuando" for a future moment (it hasn\'t happened yet).' } },
      { s: 'Abuela', es: 'Que Dios te bendiga, mijo. Cuídate mucho y avísame cuando compres el boleto.', en: 'God bless you, honey. Take good care of yourself and let me know when you buy the ticket.',
        n: { bendiga: 'Subjunctive of "bendecir" (to bless): "Que Dios te bendiga" is a wish, so subjunctive.', 'cuídate': 'Tú command of "cuidarse" + te.', compres: 'Subjunctive after "cuando" – a future moment.' } }
    ]
  },

  /* ---------- 8. Kids: La liebre y la tortuga ---------- */
  {
    id: 'tortuga', cat: 'kids', show: 'Cuento infantil', title: 'La liebre y la tortuga',
    emoji: '🐢', level: 'Básico', focus: 'reflexive verbs (se levantó, se durmió) · preterite vs. imperfect',
    desc: 'Aesop\'s classic fable (public domain) retold as a bedtime story. Lots of reflexive verbs: levantarse, acostarse, dormirse, despertarse.',
    chars: [
      { name: 'Narrador', color: '#495057', emoji: '📖', pitch: 1.0, rate: 0.95 },
      { name: 'Liebre', color: '#4263eb', emoji: '🐇', pitch: 1.45, rate: 1.15 },
      { name: 'Tortuga', color: '#2b8a3e', emoji: '🐢', pitch: 0.7, rate: 0.85 }
    ],
    lines: [
      { s: 'Narrador', es: 'Había una vez una liebre que siempre se burlaba de los otros animales porque era muy rápida.', en: 'Once upon a time there was a hare who always made fun of the other animals because she was very fast.',
        n: { 'había': '"Había una vez" = once upon a time. Imperfect sets the scene.', burlaba: 'Imperfect for a habit ("siempre"). "Burlarse de" = to make fun of – reflexive.', era: 'Imperfect of "ser" for description.' } },
      { s: 'Liebre', es: '¡Ja! Tortuga, eres tan lenta que te duermes caminando.', en: 'Ha! Tortoise, you\'re so slow you fall asleep while walking.',
        n: { eres: 'Ser for a characteristic.', duermes: '"Dormirse" (reflexive) = to fall asleep; "dormir" = to sleep. o→ue.' } },
      { s: 'Tortuga', es: 'Puede ser. Pero te apuesto que llego a la meta antes que tú.', en: 'Maybe. But I bet you I\'ll reach the finish line before you.',
        n: { apuesto: 'Present of "apostar" (o→ue): I bet.', llego: 'Present used for a future result – very natural in speech.' } },
      { s: 'Narrador', es: 'Al día siguiente, todos los animales se juntaron en el bosque para ver la carrera.', en: 'The next day, all the animals gathered in the forest to watch the race.',
        n: { juntaron: 'Preterite, ellos form. "Juntarse" = to get together (reflexive).', ver: 'Infinitive after "para" (in order to).' } },
      { s: 'Narrador', es: 'Esa mañana, la tortuga se levantó muy temprano, se lavó la cara y se preparó para correr.', en: 'That morning, the tortoise got up very early, washed her face and got ready to run.',
        n: { 'levantó': 'Preterite of "levantarse" (to get up): first step in a sequence of completed actions.', 'lavó': '"Se lavó la cara" = washed her face. Spanish uses "la", not "su", with body parts.', 'preparó': '"Prepararse" = to get ready. A chain of preterites = one event after another.' } },
      { s: 'Liebre', es: 'Yo no me preocupo. Me voy a acostar un ratito debajo de este árbol.', en: 'I\'m not worried. I\'m going to lie down for a little while under this tree.',
        n: { preocupo: 'Present of "preocuparse", yo form: "me preocupo".', voy: '"Me voy a acostar" = ir a + acostarse. The "me" can also go on the end: "voy a acostarme".', acostar: '"Acostarse" = to lie down / go to bed.' } },
      { s: 'Narrador', es: 'La liebre se acostó y se durmió. Mientras tanto, la tortuga caminaba despacito, sin parar.', en: 'The hare lay down and fell asleep. Meanwhile, the tortoise kept walking slowly, without stopping.',
        n: { 'acostó': 'Preterite: a completed action.', 'durmió': 'Preterite of "dormirse": o→u in the él/ella form.', caminaba: 'Imperfect: an ongoing action in the background ("mientras tanto").' } },
      { s: 'Narrador', es: 'Cuando la liebre se despertó, el sol ya se estaba escondiendo.', en: 'When the hare woke up, the sun was already setting.',
        n: { 'despertó': 'Preterite of "despertarse": the event.', estaba: 'Imperfect progressive: what was already happening at that moment (the sun setting).' } },
      { s: 'Liebre', es: '¿Qué hora es? ¡Ay, no! ¡Me quedé dormida!', en: 'What time is it? Oh, no! I overslept!',
        n: { es: 'Ser for telling time.', 'quedé': '"Quedarse dormido/a" = to fall asleep / oversleep. Preterite: it happened.' } },
      { s: 'Narrador', es: 'Corrió lo más rápido que pudo, pero la tortuga ya estaba cruzando la meta.', en: 'She ran as fast as she could, but the tortoise was already crossing the finish line.',
        n: { 'corrió': 'Preterite: her action.', pudo: 'Preterite of "poder" (irregular "pud-").', estaba: 'Imperfect progressive: the tortoise was in the middle of crossing.' } },
      { s: 'Tortuga', es: '¿Ves, amiga? No te burles de nadie. Despacio se llega lejos.', en: 'You see, friend? Don\'t make fun of anyone. Slow and steady gets you far.',
        n: { ves: 'Present of "ver": "¿Ves?" = you see?', burles: 'Negative tú command of "burlarse" – subjunctive, and "te" goes before the verb.', llega: '"Se llega" = one gets (impersonal "se").' } },
      { s: 'Narrador', es: 'Y desde ese día, la liebre nunca más se rio de sus amigos.', en: 'And from that day on, the hare never laughed at her friends again.',
        n: { rio: 'Preterite of "reírse" (to laugh at). Written "rio" without an accent.' } }
    ]
  }
  );

  L.TOPICS.push(
    { id: 'familia', name: 'Mi familia', en: 'Talk about your family', tense: 'presente', emoji: '👨‍👩‍👧',
      tip: 'Use the PRESENT with ser for who people are and tener for age: mi hermana es..., tiene 30 años, vive en...',
      qs: [
        { q: '¿Cuántas personas hay en tu familia?', en: 'How many people are in your family?', starter: 'En mi familia hay...', ex: ['En mi familia hay cinco personas.', 'Somos cuatro: mis papás, mi hermano y yo.'] },
        { q: '¿Cómo es tu mamá o tu papá?', en: 'What is your mom or dad like?', starter: 'Mi mamá es...', ex: ['Mi mamá es muy cariñosa y trabajadora.', 'Mi papá es alto y muy chistoso.'] },
        { q: '¿Tienes hermanos? ¿Dónde viven?', en: 'Do you have siblings? Where do they live?', starter: 'Tengo... / No tengo...', ex: ['Tengo una hermana que vive en California.', 'No tengo hermanos, soy hijo único.'] },
        { q: '¿Qué hacen ustedes cuando están juntos?', en: 'What do you all do when you\'re together?', starter: 'Cuando estamos juntos...', ex: ['Cuando estamos juntos, comemos y vemos películas.', 'Siempre jugamos cartas y platicamos mucho.'] }
      ] },
    { id: 'rutina', name: 'Mi rutina diaria', en: 'Your daily routine (reflexive verbs)', tense: 'presente', emoji: '⏰',
      tip: 'Use REFLEXIVE verbs in the present: me levanto, me baño, me visto, me acuesto – the "me" goes before the verb.',
      qs: [
        { q: '¿A qué hora te levantas normalmente?', en: 'What time do you usually get up?', starter: 'Me levanto a las...', ex: ['Me levanto a las seis y media.', 'Entre semana me levanto temprano, pero los domingos no.'] },
        { q: '¿Qué haces primero en la mañana?', en: 'What do you do first in the morning?', starter: 'Primero me...', ex: ['Primero me baño y después me visto.', 'Primero tomo café y luego me lavo los dientes.'] },
        { q: '¿Qué haces para relajarte en la noche?', en: 'What do you do to relax at night?', starter: 'Para relajarme...', ex: ['Para relajarme, leo un libro.', 'Me siento en el sofá y veo una serie.'] },
        { q: '¿A qué hora te acuestas y te duermes rápido?', en: 'What time do you go to bed, and do you fall asleep quickly?', starter: 'Me acuesto a las...', ex: ['Me acuesto a las once y me duermo rápido.', 'Me acuesto tarde y a veces no me duermo hasta la una.'] }
      ] },
    { id: 'algunavez', name: '¿Alguna vez has...?', en: 'Life experiences', tense: 'perfecto', emoji: '✈️',
      tip: 'Use the PRESENT PERFECT (he/has/ha + -ado/-ido) for experiences: he viajado, nunca he comido, he visto.',
      qs: [
        { q: '¿Alguna vez has viajado a otro país?', en: 'Have you ever traveled to another country?', starter: 'Sí, he viajado a... / No, nunca he...', ex: ['Sí, he viajado a México dos veces.', 'No, nunca he salido de Estados Unidos.'] },
        { q: '¿Has comido algo muy raro?', en: 'Have you eaten something really strange?', starter: 'He comido...', ex: ['He comido chapulines en Oaxaca.', 'Nunca he comido nada muy raro.'] },
        { q: '¿Qué es lo más difícil que has hecho?', en: 'What is the hardest thing you\'ve done?', starter: 'Lo más difícil que he hecho es...', ex: ['Lo más difícil que he hecho es correr un maratón.', 'He aprendido a manejar en una ciudad muy grande.'] },
        { q: '¿Has conocido a alguna persona famosa?', en: 'Have you ever met a famous person?', starter: 'He conocido a... / Nunca he conocido...', ex: ['He conocido a un jugador de béisbol.', 'Nunca he conocido a nadie famoso.'] }
      ] },
    { id: 'loteria', name: 'Si ganaras la lotería...', en: 'Imaginary situations', tense: 'condicional', emoji: '💰',
      tip: 'Use SI + PAST SUBJUNCTIVE (ganara, tuviera, pudiera) and the CONDITIONAL for the result: compraría, viajaría, haría.',
      qs: [
        { q: 'Si ganaras la lotería, ¿qué comprarías primero?', en: 'If you won the lottery, what would you buy first?', starter: 'Si ganara la lotería, compraría...', ex: ['Si ganara la lotería, compraría una casa en la playa.', 'Primero le compraría un carro nuevo a mi mamá.'] },
        { q: '¿Seguirías trabajando o dejarías tu trabajo?', en: 'Would you keep working or would you quit your job?', starter: 'Yo seguiría... / Yo dejaría...', ex: ['Dejaría mi trabajo y viajaría por el mundo.', 'Seguiría trabajando, pero menos horas.'] },
        { q: 'Si pudieras vivir en cualquier ciudad, ¿dónde vivirías?', en: 'If you could live in any city, where would you live?', starter: 'Si pudiera, viviría en...', ex: ['Si pudiera, viviría en Buenos Aires.', 'Viviría en Medellín porque el clima es perfecto.'] },
        { q: 'Si tuvieras un día libre mañana, ¿qué harías?', en: 'If you had a day off tomorrow, what would you do?', starter: 'Si tuviera un día libre...', ex: ['Si tuviera un día libre, dormiría hasta tarde.', 'Iría a la playa con mis amigos.'] }
      ] },
    { id: 'opiniones', name: 'Creo que... / No creo que...', en: 'Give your opinion', tense: 'subjPres', emoji: '🤔',
      tip: '"Creo que" takes the normal indicative (creo que es), but "no creo que / dudo que / es posible que" take the SUBJUNCTIVE: no creo que sea, dudo que tenga.',
      qs: [
        { q: '¿Crees que el español es difícil?', en: 'Do you think Spanish is hard?', starter: 'Creo que... / No creo que sea...', ex: ['No creo que sea tan difícil, pero los verbos sí.', 'Creo que es difícil, pero no es imposible.'] },
        { q: '¿Crees que los niños deben tener celular?', en: 'Do you think kids should have a cell phone?', starter: 'No creo que... / Es importante que...', ex: ['No creo que un niño de ocho años necesite celular.', 'Es mejor que tengan uno para emergencias.'] },
        { q: '¿Piensas que vas a hablar español con fluidez este año?', en: 'Do you think you\'ll speak Spanish fluently this year?', starter: 'Dudo que... / Es posible que...', ex: ['Es posible que hable con fluidez en diciembre.', 'Dudo que sea este año, pero voy a seguir practicando.'] },
        { q: '¿Qué esperas que pase en tu vida el próximo año?', en: 'What do you hope happens in your life next year?', starter: 'Espero que...', ex: ['Espero que mi familia esté bien.', 'Espero que pueda viajar a Sudamérica.'] }
      ] },
    { id: 'recuerdo', name: 'Un recuerdo especial', en: 'Tell a special memory', tense: 'pasado', emoji: '📸',
      tip: 'Mix the IMPERFECT for the background (era, hacía calor, estaba) with the PRETERITE for what happened (fui, conocí, me dijo).',
      qs: [
        { q: 'Cuéntame de un día muy feliz en tu vida. ¿Qué pasó?', en: 'Tell me about a very happy day in your life. What happened?', starter: 'Un día muy feliz fue cuando...', ex: ['Un día muy feliz fue cuando nació mi hija.', 'Fue el día de mi boda. Hacía sol y todos estaban contentos.'] },
        { q: '¿Dónde estabas y con quién?', en: 'Where were you and who were you with?', starter: 'Estaba en... con...', ex: ['Estaba en el hospital con mi esposo.', 'Estábamos en un jardín muy bonito con toda la familia.'] },
        { q: '¿Cómo te sentías ese día?', en: 'How did you feel that day?', starter: 'Me sentía...', ex: ['Me sentía nervioso pero muy emocionado.', 'Estaba tan feliz que lloré.'] },
        { q: '¿Qué fue lo más divertido o sorprendente?', en: 'What was the funniest or most surprising thing?', starter: 'Lo más divertido fue que...', ex: ['Lo más divertido fue que mi tío se cayó bailando.', 'Lo más sorprendente fue que llovió de repente.'] }
      ] },
    { id: 'restaurante', name: 'En el restaurante', en: 'Ordering as a customer', tense: 'presente', emoji: '🍽️',
      tip: 'Order politely with the present: me trae..., quiero..., ¿me da...?, or softer with the conditional: quisiera, me gustaría.',
      qs: [
        { q: 'Vamos a jugar: yo soy el mesero y tú eres el cliente. Buenas tardes, ¿qué le gustaría tomar?', en: 'Let\'s play: I\'m the waiter and you\'re the customer. Good afternoon, what would you like to drink?', starter: 'Me trae... / Quisiera...', ex: ['Me trae un agua de jamaica, por favor.', 'Quisiera una limonada sin azúcar.'] },
        { q: '¿Ya sabe qué va a pedir?', en: 'Do you know what you\'re going to order?', starter: 'Sí, quiero... / Voy a pedir...', ex: ['Sí, quiero los tacos al pastor, por favor.', 'Voy a pedir el pollo con arroz.'] },
        { q: '¿Cómo está todo? ¿Le falta algo?', en: 'How is everything? Do you need anything?', starter: 'Todo está... / ¿Me da...?', ex: ['Todo está delicioso, gracias.', '¿Me da más tortillas, por favor?'] },
        { q: '¿Algo más? ¿Un postre o un cafecito?', en: 'Anything else? A dessert or a little coffee?', starter: 'No, gracias. ¿Me trae la cuenta?', ex: ['No, gracias. ¿Me trae la cuenta, por favor?', 'Sí, un flan y un café, por favor.'] }
      ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);
