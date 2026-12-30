/* CEFR-aligned item bank: reading & listening passages (A1–C1). a = index of the correct option (the app shuffles options). */
(function (root) {
  const B = root.TestBank = root.TestBank || {};
  (B.reading = B.reading || []).push(
    { lvl: 'A1', title: 'Una nota de mamá', text: 'Hola, Diego: Hoy llego tarde del trabajo, a las ocho de la noche. En el refrigerador hay pollo y arroz para la cena. Por favor, compra pan y leche en la tienda de la esquina. El dinero está en la mesa de la cocina. Tu abuela llama por teléfono a las seis. Besos, mamá.', qs: [
      { q: '¿A qué hora llega la mamá?', opts: ['A las seis', 'A las ocho', 'A las siete', 'A las nueve'], a: 1 },
      { q: '¿Qué tiene que comprar Diego?', opts: ['Pollo y arroz', 'Pan y leche', 'Pan y pollo', 'Arroz y leche'], a: 1 },
      { q: '¿Dónde está el dinero?', opts: ['En el refrigerador', 'En la tienda', 'En la mesa de la cocina', 'Con la abuela'], a: 2 }
    ] },
    { lvl: 'A1', title: 'Apartamento en Chapinero', text: 'Se arrienda apartamento en Chapinero, Bogotá. Tiene dos habitaciones, un baño, cocina y un balcón pequeño. Está cerca del parque y de la estación de TransMilenio. Precio: 1.800.000 pesos al mes. No se permiten mascotas. Llamar a la señora Beatriz al 310 555 4321, de lunes a viernes.', qs: [
      { q: '¿Cuántas habitaciones tiene el apartamento?', opts: ['Una', 'Tres', 'Cuatro', 'Dos'], a: 3 },
      { q: '¿Qué está cerca del apartamento?', opts: ['El parque', 'La playa', 'El hospital', 'La universidad'], a: 0 },
      { q: '¿Cuándo se puede llamar a la señora Beatriz?', opts: ['Todos los días', 'Solo los sábados', 'De lunes a viernes', 'Los fines de semana'], a: 2 }
    ] },
    { lvl: 'A1', title: 'Valentina, guía en Cusco', text: 'Me llamo Valentina Quispe. Tengo veinticuatro años y soy de Cusco, Perú. Soy guía de turismo. Hablo español, quechua e inglés. Vivo con mis padres y mi hermano menor. Los fines de semana camino en las montañas con mi perro, Tito. Mi comida favorita es la sopa de quinua.', qs: [
      { q: '¿Cuántos años tiene Valentina?', opts: ['Catorce', 'Veinticuatro', 'Veinte', 'Treinta y cuatro'], a: 1 },
      { q: '¿Cuál es el trabajo de Valentina?', opts: ['Profesora de inglés', 'Cocinera', 'Guía de turismo', 'Doctora'], a: 2 },
      { q: '¿Con quién camina en las montañas?', opts: ['Con su perro', 'Con sus padres', 'Con su hermano', 'Con unos turistas'], a: 0 }
    ] },
    { lvl: 'A1', title: 'Horario de la biblioteca', text: 'Biblioteca Municipal de Ñuñoa, Santiago. Horario: de lunes a viernes, de 9:00 a 19:00. Sábados, de 10:00 a 14:00. Domingos: cerrado. Prohibido comer y beber en la sala de lectura. Por favor, hablar en voz baja. Los libros se prestan por dos semanas. Internet gratis para todos los visitantes.', qs: [
      { q: '¿Qué día está cerrada la biblioteca?', opts: ['El lunes', 'El sábado', 'El viernes', 'El domingo'], a: 3 },
      { q: '¿A qué hora cierra la biblioteca el sábado?', opts: ['A las 19:00', 'A las 14:00', 'A las 10:00', 'A las 9:00'], a: 1 },
      { q: '¿Por cuánto tiempo se prestan los libros?', opts: ['Una semana', 'Tres días', 'Dos semanas', 'Un mes'], a: 2 }
    ] },
    { lvl: 'A1', title: 'Invitación al cine', text: 'Hola, Marisol. Soy Ernesto. ¿Vamos al cine el sábado? La película empieza a las cuatro y media en el cine de la calle Ocho, en Miami. Las entradas cuestan nueve dólares. Después podemos comer en el restaurante cubano de mi tío. Mi hermana Lucía también viene. ¡Escríbeme!', qs: [
      { q: '¿Qué día quiere ir Ernesto al cine?', opts: ['El sábado', 'El domingo', 'El viernes', 'El jueves'], a: 0 },
      { q: '¿Cuánto cuestan las entradas?', opts: ['Ocho dólares', 'Cuatro dólares', 'Diez dólares', 'Nueve dólares'], a: 3 },
      { q: '¿Quién más va al cine con ellos?', opts: ['El tío de Ernesto', 'La hermana de Ernesto', 'La mamá de Marisol', 'Un amigo cubano'], a: 1 }
    ] },
    { lvl: 'A1', title: 'Clases de salsa en San Juan', text: '¡Aprende a bailar salsa! Academia Ritmo Boricua, San Juan, Puerto Rico. Clases para adultos: martes y jueves a las siete de la noche. Clases para niños: sábados a las diez de la mañana. Precio: 40 dólares al mes. ¡La primera clase es gratis! Dirección: calle Loíza, número 215.', qs: [
      { q: '¿Cuándo son las clases para niños?', opts: ['Martes a las siete', 'Jueves a las diez', 'Sábados a las diez', 'Sábados a las siete'], a: 2 },
      { q: '¿Cuánto cuesta la primera clase?', opts: ['40 dólares', 'Nada, es gratis', '15 dólares', '10 dólares'], a: 1 },
      { q: '¿Qué días son las clases para adultos?', opts: ['Lunes y miércoles', 'Sábados y domingos', 'Martes y sábados', 'Martes y jueves'], a: 3 }
    ] },
    { lvl: 'A1', title: 'Cafetería La Ceiba', text: 'Cafetería La Ceiba, Antigua Guatemala. Desayuno típico (huevos, frijoles, plátano y tortillas): Q35. Café con leche: Q12. Jugo de naranja: Q15. Pan dulce: Q8. Abierto todos los días de 7:00 a 15:00. Tenemos mesas en el jardín y wifi gratis para los clientes. Aceptamos tarjeta.', qs: [
      { q: '¿Cuánto cuesta el jugo de naranja?', opts: ['Q15', 'Q12', 'Q8', 'Q35'], a: 0 },
      { q: '¿A qué hora abre la cafetería?', opts: ['A las 15:00', 'A las 8:00', 'A las 7:00', 'A las 12:00'], a: 2 },
      { q: '¿Dónde hay mesas?', opts: ['En la terraza', 'En el jardín', 'En la calle', 'En el segundo piso'], a: 1 }
    ] },
    { lvl: 'A1', title: 'Una postal de Tamarindo', text: 'Querida Sofía: Estoy en Costa Rica con mi esposo. Estamos en un hotel pequeño en la playa de Tamarindo. Hace mucho calor y el mar es muy bonito. Por la mañana nadamos y por la tarde leemos. Mañana vamos a un parque nacional para ver monos. Regresamos a Monterrey el viernes. Un abrazo, Carmen.', qs: [
      { q: '¿Con quién está Carmen en Costa Rica?', opts: ['Con Sofía', 'Con su hermana', 'Con sus hijos', 'Con su esposo'], a: 3 },
      { q: '¿Qué hacen por la tarde?', opts: ['Nadan', 'Leen', 'Ven monos', 'Duermen'], a: 1 },
      { q: '¿Cuándo regresan a Monterrey?', opts: ['El viernes', 'Mañana', 'El lunes', 'El domingo'], a: 0 }
    ] }
  );
  (B.listening = B.listening || []).push(
    { lvl: 'A1', title: 'Vuelo a Cusco', lines: [
      { v: 'f', t: 'Atención, pasajeros del vuelo trescientos cuarenta y dos con destino a Cusco.' },
      { v: 'f', t: 'El vuelo sale a las diez y cuarto de la puerta número doce.' },
      { v: 'f', t: 'Por favor, tengan su pasaporte o documento de identidad en la mano.' }
    ], qs: [
      { q: '¿Adónde va el vuelo?', opts: ['A Lima', 'A Cusco', 'A Arequipa', 'A Quito'], a: 1 },
      { q: '¿A qué hora sale el vuelo?', opts: ['A las doce', 'A las diez menos cuarto', 'A las diez y cuarto', 'A las tres'], a: 2 },
      { q: '¿De qué puerta sale el vuelo?', opts: ['De la puerta doce', 'De la puerta dos', 'De la puerta cuarenta y dos', 'De la puerta diez'], a: 0 }
    ] },
    { lvl: 'A1', title: 'Aguacates en el mercado', lines: [
      { v: 'm', t: 'Buenos días, señora. ¿Cuánto cuestan los aguacates?' },
      { v: 'f', t: 'Cuestan veinte pesos el kilo. Los tomates están a quince pesos.' },
      { v: 'm', t: 'Entonces, dos kilos de aguacates, por favor.' }
    ], qs: [
      { q: '¿Cuánto cuesta un kilo de aguacates?', opts: ['Quince pesos', 'Doce pesos', 'Cuarenta pesos', 'Veinte pesos'], a: 3 },
      { q: '¿Qué compra el hombre?', opts: ['Dos kilos de tomates', 'Dos kilos de aguacates', 'Un kilo de aguacates', 'Un kilo de tomates'], a: 1 }
    ] },
    { lvl: 'A1', title: 'Daniela se presenta', lines: [
      { v: 'f', t: 'Hola a todos. Me llamo Daniela Ortiz y soy de Honduras.' },
      { v: 'f', t: 'Vivo en Houston con mi tía. Trabajo en un hospital: soy enfermera.' },
      { v: 'f', t: 'Estudio inglés los lunes y los miércoles por la noche.' }
    ], qs: [
      { q: '¿De dónde es Daniela?', opts: ['De Houston', 'De México', 'De Honduras', 'De Nicaragua'], a: 2 },
      { q: '¿Cuál es el trabajo de Daniela?', opts: ['Es enfermera', 'Es profesora', 'Es doctora', 'Es estudiante de medicina'], a: 0 },
      { q: '¿Cuándo estudia inglés?', opts: ['Los martes y jueves', 'Los lunes y miércoles', 'Los sábados', 'Todos los días'], a: 1 }
    ] },
    { lvl: 'A1', title: 'Mensaje de Rafael', lines: [
      { v: 'm', t: 'Hola, Ana, soy Rafael. La fiesta de cumpleaños de mi hijo es el domingo a las tres de la tarde.' },
      { v: 'm', t: 'Es en mi casa, en la calle Duarte, número cuarenta. ¿Puedes traer un pastel? Gracias.' }
    ], qs: [
      { q: '¿Cuándo es la fiesta?', opts: ['El sábado a las tres', 'El domingo a las cuatro', 'El viernes a las tres', 'El domingo a las tres'], a: 3 },
      { q: '¿Qué tiene que llevar Ana?', opts: ['Un regalo', 'Un pastel', 'Refrescos', 'Flores'], a: 1 }
    ] },
    { lvl: 'A1', title: 'Una camisa azul', lines: [
      { v: 'f', t: 'Buenas tardes. ¿Tiene esta camisa en color azul?' },
      { v: 'm', t: 'Sí, señorita. Tenemos azul y verde, en talla mediana.' },
      { v: 'f', t: '¿Cuánto cuesta?' },
      { v: 'm', t: 'Cuesta dieciocho dólares.' }
    ], qs: [
      { q: '¿Qué colores tienen?', opts: ['Azul y verde', 'Azul y blanco', 'Verde y negro', 'Solo azul'], a: 0 },
      { q: '¿Cuánto cuesta la camisa?', opts: ['Ocho dólares', 'Ochenta dólares', 'Dieciocho dólares', 'Diecinueve dólares'], a: 2 }
    ] },
    { lvl: 'A1', title: 'Ofertas de frutas', lines: [
      { v: 'f', t: 'Estimados clientes: hoy, martes, tenemos ofertas en frutas.' },
      { v: 'f', t: 'La piña cuesta un dólar y las bananas, cincuenta centavos la libra.' },
      { v: 'f', t: 'El supermercado cierra hoy a las nueve de la noche.' }
    ], qs: [
      { q: '¿Cuánto cuesta la piña?', opts: ['Cincuenta centavos', 'Dos dólares', 'Un dólar', 'Nueve dólares'], a: 2 },
      { q: '¿A qué hora cierra el supermercado?', opts: ['A las ocho', 'A las diez', 'A las siete', 'A las nueve'], a: 3 }
    ] },
    { lvl: 'A1', title: 'Llegada al hotel', lines: [
      { v: 'm', t: 'Buenas noches. Tengo una reservación. Me llamo Jorge Mendoza.' },
      { v: 'f', t: 'Bienvenido, señor Mendoza. Su habitación es la quinientos ocho, en el quinto piso.' },
      { v: 'f', t: 'El desayuno es de seis a diez, en el restaurante del primer piso.' }
    ], qs: [
      { q: '¿Cuál es el número de la habitación?', opts: ['La 508', 'La 805', 'La 518', 'La 106'], a: 0 },
      { q: '¿Dónde es el desayuno?', opts: ['En la habitación', 'En el quinto piso', 'En el primer piso', 'En el segundo piso'], a: 2 },
      { q: '¿Hasta qué hora es el desayuno?', opts: ['Hasta las seis', 'Hasta las diez', 'Hasta las nueve', 'Hasta las once'], a: 1 }
    ] },
    { lvl: 'A1', title: 'El autobús al centro', lines: [
      { v: 'f', t: 'Disculpe, ¿este autobús va al centro de Valparaíso?' },
      { v: 'm', t: 'No, señora. Este va a Viña del Mar. Usted necesita el autobús número seiscientos doce.' },
      { v: 'f', t: '¿Y dónde para ese autobús?' },
      { v: 'm', t: 'Enfrente del banco, al otro lado de la calle.' }
    ], qs: [
      { q: '¿Adónde quiere ir la señora?', opts: ['A Viña del Mar', 'Al banco', 'Al centro de Valparaíso', 'A Santiago'], a: 2 },
      { q: '¿Qué autobús necesita?', opts: ['El 602', 'El 612', 'El 216', 'El 620'], a: 1 },
      { q: '¿Dónde para ese autobús?', opts: ['Enfrente del banco', 'Al lado del mercado', 'Detrás del hospital', 'En el centro'], a: 0 }
    ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  const B = root.TestBank = root.TestBank || {};
  (B.reading = B.reading || []).push(
    { lvl: 'A2', title: 'Un correo desde Guadalajara',
      text: 'Hola, Daniela:\n¿Cómo estás? Te escribo desde Guadalajara. Llegué aquí hace dos semanas porque empecé un trabajo nuevo en una escuela de inglés. Doy clases a niños de ocho a diez años por la mañana y a adultos los martes y jueves por la tarde. Me gusta mucho, pero termino muy cansada. Vivo en un departamento pequeño cerca del centro, con una compañera de Monterrey que se llama Karla. Ella cocina muy bien y los domingos vamos juntas al mercado. El mes que viene mis papás vienen a visitarme. ¿Por qué no vienes tú en Semana Santa?\nUn abrazo,\nMariana',
      qs: [
        { q: '¿Por qué Mariana vive ahora en Guadalajara?', opts: ['Porque estudia en la universidad', 'Porque empezó un trabajo nuevo', 'Porque su familia vive allí', 'Porque su compañera es de allí'], a: 1 },
        { q: '¿Cuándo da clases a adultos?', opts: ['Los domingos', 'Todas las mañanas', 'Los martes y jueves por la tarde', 'Los lunes y miércoles por la noche'], a: 2 },
        { q: '¿Quién va a visitar a Mariana el próximo mes?', opts: ['Daniela', 'Karla', 'Sus alumnos', 'Sus papás'], a: 3 }
      ] },
    { lvl: 'A2', title: 'Se arrienda habitación en Chapinero',
      text: 'SE ARRIENDA HABITACIÓN\nHabitación amplia en apartamento del barrio Chapinero, Bogotá. Tiene cama, escritorio y clóset. El baño es compartido con otra persona. El precio es de 900.000 pesos al mes e incluye agua, luz e internet. No incluye comida. El apartamento está a cinco minutos de la estación de TransMilenio y cerca de dos universidades. Buscamos a una persona tranquila que no fume. No se aceptan mascotas. La habitación está disponible desde el 1 de marzo. Para visitarla, llame a doña Gloria al 310 555 2847, de lunes a viernes, después de las 5 de la tarde.',
      qs: [
        { q: '¿Qué está incluido en el precio?', opts: ['La comida', 'El internet', 'Un baño privado', 'El transporte'], a: 1 },
        { q: '¿Quién NO puede vivir en esta habitación?', opts: ['Un estudiante universitario', 'Una persona tranquila', 'Una persona con un gato', 'Una persona que no fuma'], a: 2 },
        { q: '¿Cuándo se puede llamar a doña Gloria?', opts: ['El sábado por la mañana', 'El martes a las 6 de la tarde', 'El lunes a las 10 de la mañana', 'El domingo por la tarde'], a: 1 }
      ] },
    { lvl: 'A2', title: 'Buses de Santiago a Valparaíso',
      text: 'Buses Costa Azul – Horario de verano\nSalidas de Santiago (Terminal Alameda) a Valparaíso: de lunes a viernes, cada 30 minutos desde las 6:30 hasta las 21:00. Sábados y domingos, cada hora desde las 8:00 hasta las 20:00. El viaje dura una hora y cuarenta minutos.\nPrecios: adultos, $4.500; estudiantes con credencial, $3.000; niños menores de 5 años no pagan.\nLos pasajes se pueden comprar en la boletería o en nuestra página web. Cada pasajero puede llevar una maleta grande y un bolso de mano. Por favor, llegue al terminal 15 minutos antes de la salida.',
      qs: [
        { q: '¿A qué hora sale el primer bus el sábado?', opts: ['A las 6:30', 'A las 8:00', 'A las 20:00', 'A las 21:00'], a: 1 },
        { q: 'Si un bus sale a las 10:00, ¿a qué hora llega a Valparaíso?', opts: ['A las 10:40', 'A las 11:00', 'A las 11:40', 'A las 12:00'], a: 2 },
        { q: '¿Cuánto paga un estudiante con credencial?', opts: ['$4.500', 'Nada', '$1.500', '$3.000'], a: 3 }
      ] },
    { lvl: 'A2', title: 'Aviso de la biblioteca de Heredia',
      text: 'AVISO – Biblioteca Municipal de Heredia\nEstimados usuarios: La biblioteca estará cerrada del lunes 14 al viernes 18 de julio porque vamos a pintar las salas y cambiar las computadoras. Durante esa semana, pueden devolver los libros en el buzón que está al lado de la puerta principal. No hay multas por libros atrasados durante esos días. El sábado 19 abrimos otra vez con horario normal, de 9:00 a. m. a 4:00 p. m. Ese día también tendremos una actividad especial para niños: lectura de cuentos a las 10:00 a. m. en la sala infantil. La entrada es gratis. Gracias por su comprensión.',
      qs: [
        { q: '¿Por qué cierra la biblioteca?', opts: ['Porque es un día feriado', 'Porque no hay empleados', 'Porque hay una actividad para niños', 'Porque van a pintar las salas y cambiar las computadoras'], a: 3 },
        { q: '¿Qué pueden hacer los usuarios durante esa semana?', opts: ['Devolver libros en el buzón', 'Usar las computadoras nuevas', 'Pedir libros por teléfono', 'Escuchar cuentos en la sala infantil'], a: 0 },
        { q: '¿Qué pasa el sábado 19 a las 10:00 a. m.?', opts: ['Cierra la biblioteca', 'Llegan las computadoras nuevas', 'Hay lectura de cuentos para niños', 'Empiezan a pintar las salas'], a: 2 }
      ] },
    { lvl: 'A2', title: 'Mi viaje a Cusco',
      text: 'El año pasado, en las vacaciones de julio, viajé con mi hermano Rodrigo de Lima a Cusco. Fuimos en avión porque en bus el viaje es de más de veinte horas. El primer día no hicimos casi nada: me dolía la cabeza por la altura y tomamos mucho mate de coca en el hotel. El segundo día visitamos la Plaza de Armas y comimos en un mercado muy barato. El tercer día tomamos el tren a Machu Picchu. Hacía frío por la mañana, pero después salió el sol. Rodrigo tomó más de doscientas fotos. Fue un viaje inolvidable y queremos volver el próximo año con nuestros padres.\n— Valeria',
      qs: [
        { q: '¿Por qué Valeria y Rodrigo viajaron en avión?', opts: ['Porque el viaje en bus es muy largo', 'Porque era más barato', 'Porque no había tren', 'Porque Rodrigo tenía miedo del bus'], a: 0 },
        { q: '¿Qué hicieron el primer día?', opts: ['Visitaron la Plaza de Armas', 'Tomaron el tren a Machu Picchu', 'Descansaron en el hotel', 'Comieron en un mercado'], a: 2 },
        { q: '¿Qué quieren hacer el próximo año?', opts: ['Viajar a Cusco en bus', 'Vivir en Cusco', 'Visitar otro país', 'Volver a Cusco con sus padres'], a: 3 }
      ] },
    { lvl: 'A2', title: 'Invitación a los quince de Jimena',
      text: 'Querida familia y amigos:\nCon mucha alegría los invitamos a los quince años de nuestra hija Jimena Castillo. La misa será el sábado 12 de octubre a las 4:00 p. m. en la iglesia San Judas, en el este de Los Ángeles. Después, a las 7:00 p. m., celebraremos con una cena y baile en el salón Las Palomas, en la calle César Chávez. Habrá música de mariachi y un DJ. Por favor, confirmen su asistencia antes del 30 de septiembre por mensaje de texto a Rosa (323-555-0192). No es necesario traer regalo: su presencia es el mejor regalo. Los niños son bienvenidos.\nCon cariño,\nRosa y Ernesto Castillo',
      qs: [
        { q: '¿Qué celebra la familia Castillo?', opts: ['El cumpleaños número quince de Jimena', 'La boda de Rosa y Ernesto', 'La graduación de Jimena', 'Un bautizo'], a: 0 },
        { q: '¿Dónde es la cena?', opts: ['En la iglesia San Judas', 'En la casa de los Castillo', 'En el salón Las Palomas', 'En un restaurante mexicano'], a: 2 },
        { q: '¿Qué deben hacer los invitados antes del 30 de septiembre?', opts: ['Comprar un regalo', 'Enviar un mensaje a Rosa', 'Llamar al DJ', 'Ir a la iglesia'], a: 1 }
      ] },
    { lvl: 'A2', title: 'Clases de cocina en Oaxaca',
      text: 'CLASES DE COCINA OAXAQUEÑA\n¿Quiere aprender a preparar un mole auténtico? En la Casa de Doña Amparo, en el centro de Oaxaca, ofrecemos clases de cocina tradicional para turistas y personas locales. La clase empieza a las 9:00 de la mañana con una visita al mercado para comprar los ingredientes. Después, cocinamos juntos tres platillos: mole negro, tortillas a mano y agua de jamaica. A las 2:00 de la tarde comemos todo lo que preparamos. Las clases son de martes a sábado, con máximo ocho personas por grupo. Precio: 1.200 pesos por persona. Los niños menores de 12 años pagan la mitad. Reserve por WhatsApp con un día de anticipación.',
      qs: [
        { q: '¿Qué hacen los alumnos primero?', opts: ['Comen juntos', 'Hacen tortillas', 'Preparan agua de jamaica', 'Van al mercado'], a: 3 },
        { q: '¿Cuánto paga un niño de 8 años?', opts: ['Nada', '600 pesos', '1.200 pesos', '2.400 pesos'], a: 1 },
        { q: '¿Qué día NO hay clases?', opts: ['El lunes', 'El martes', 'El viernes', 'El sábado'], a: 0 }
      ] },
    { lvl: 'A2', title: 'Canelo se escapó',
      text: 'El domingo pasado, mi perro Canelo se escapó de la casa. Mi hermanita dejó la puerta abierta cuando salió a comprar pan. Lo buscamos toda la tarde por el barrio, en el parque y cerca del colmado, pero no lo encontramos. Esa noche no pude dormir. El lunes por la mañana hice carteles con su foto y mi número de teléfono, y los pegué en las calles. Por la tarde, una señora me llamó: Canelo estaba en su patio, a tres cuadras de mi casa, ¡comiendo arroz con habichuelas! Fui corriendo a buscarlo. Ahora siempre reviso la puerta antes de salir.\n— Andrés, Santo Domingo',
      qs: [
        { q: '¿Por qué se escapó Canelo?', opts: ['Porque tenía hambre', 'Porque la puerta estaba abierta', 'Porque Andrés lo llevó al parque', 'Porque había ruido en la calle'], a: 1 },
        { q: '¿Qué hizo Andrés el lunes por la mañana?', opts: ['Buscó al perro en el parque', 'Compró pan', 'Hizo carteles y los pegó en las calles', 'Llamó a una señora'], a: 2 },
        { q: '¿Dónde estaba Canelo?', opts: ['En el patio de una señora', 'En el parque', 'Cerca del colmado', 'En la panadería'], a: 0 }
      ] }
  );
  (B.listening = B.listening || []).push(
    { lvl: 'A2', title: 'Mensaje de la clínica en Quetzaltenango',
      lines: [
        { v: 'f', t: 'Buenos días, este es un mensaje para el señor Julio Ajanel, de la Clínica San Rafael, en Quetzaltenango.' },
        { v: 'f', t: 'Su cita con la doctora Morales era el jueves a las diez, pero la doctora no puede ese día.' },
        { v: 'f', t: 'Le ofrecemos una nueva cita el viernes a las tres de la tarde.' },
        { v: 'f', t: 'Por favor, no coma nada desde las ocho de la mañana, porque le vamos a hacer un análisis de sangre.' },
        { v: 'f', t: 'Llámenos para confirmar al siete, siete, seis, cinco, cuatro, tres, dos, uno. Gracias.' }
      ],
      qs: [
        { q: '¿Por qué cambian la cita?', opts: ['Porque el señor Ajanel está enfermo', 'Porque la doctora no puede el jueves', 'Porque la clínica está cerrada', 'Porque el análisis no está listo'], a: 1 },
        { q: '¿Cuándo es la nueva cita?', opts: ['El jueves a las diez', 'El viernes a las ocho', 'El viernes a las tres', 'El jueves a las tres'], a: 2 },
        { q: '¿Qué NO debe hacer el señor el viernes desde las ocho?', opts: ['Comer', 'Llamar a la clínica', 'Caminar', 'Manejar'], a: 0 }
      ] },
    { lvl: 'A2', title: 'Una camisa en la Ciudad de México',
      lines: [
        { v: 'm', t: 'Buenas tardes. ¿Tiene esta camisa azul en talla mediana?' },
        { v: 'f', t: 'Déjeme ver... En azul solo tenemos chica y grande. En mediana la tengo en blanco y en verde.' },
        { v: 'm', t: 'Mmm, la blanca no, porque ya tengo muchas. ¿Cuánto cuesta la verde?' },
        { v: 'f', t: 'Cuesta cuatrocientos cincuenta pesos, pero hoy tiene veinte por ciento de descuento.' },
        { v: 'm', t: '¡Qué bien! Me la llevo. ¿Puedo pagar con tarjeta?' },
        { v: 'f', t: 'Claro que sí. Pase a la caja, por favor.' }
      ],
      qs: [
        { q: '¿Por qué el cliente no compra la camisa azul?', opts: ['Porque es muy cara', 'Porque no le gusta el color', 'Porque ya tiene muchas azules', 'Porque no hay en su talla'], a: 3 },
        { q: '¿Qué camisa compra el cliente?', opts: ['La blanca', 'La azul grande', 'La verde', 'La azul chica'], a: 2 },
        { q: '¿Cómo va a pagar?', opts: ['Con tarjeta', 'En efectivo', 'Con un cheque', 'Por transferencia'], a: 0 }
      ] },
    { lvl: 'A2', title: 'Un boleto para Baños',
      lines: [
        { v: 'f', t: 'Buenos días. Un boleto para Baños, por favor. ¿A qué hora sale el próximo bus?' },
        { v: 'm', t: 'El de las once ya está lleno. El siguiente sale a las doce y media.' },
        { v: 'f', t: 'Está bien. ¿Y cuánto tiempo dura el viaje?' },
        { v: 'm', t: 'Más o menos tres horas y media. Son cinco dólares con cincuenta.' },
        { v: 'f', t: 'Aquí tiene. ¿De qué andén sale?' },
        { v: 'm', t: 'Del andén número siete. Abajo, a la derecha.' }
      ],
      qs: [
        { q: '¿Por qué la señora no toma el bus de las once?', opts: ['Porque llegó tarde', 'Porque es muy caro', 'Porque ya no hay asientos', 'Porque el viaje es muy largo'], a: 2 },
        { q: '¿A qué hora va a llegar a Baños, más o menos?', opts: ['A las dos y media', 'A las cuatro', 'A las tres y media', 'A las doce y media'], a: 1 },
        { q: '¿Cuánto paga por el boleto?', opts: ['Cinco dólares', 'Siete dólares', 'Tres dólares con cincuenta', 'Cinco dólares con cincuenta'], a: 3 }
      ] },
    { lvl: 'A2', title: 'Planes para el sábado en Concepción',
      lines: [
        { v: 'm', t: 'Oye, Camila, ¿qué vas a hacer el sábado?' },
        { v: 'f', t: 'En la mañana tengo que estudiar para la prueba de química, pero en la tarde estoy libre. ¿Por qué?' },
        { v: 'm', t: 'Con Felipe vamos a ir a la playa en Dichato. ¿Quieres venir con nosotros?' },
        { v: 'f', t: '¡Me encantaría! Pero si llueve, mejor vamos al cine, ¿ya?' },
        { v: 'm', t: 'Dale. Te pasamos a buscar a las tres en el auto de Felipe.' }
      ],
      qs: [
        { q: '¿Qué va a hacer Camila el sábado en la mañana?', opts: ['Ir a la playa', 'Estudiar', 'Ir al cine', 'Trabajar'], a: 1 },
        { q: '¿Qué van a hacer si llueve?', opts: ['Estudiar juntos', 'Quedarse en casa', 'Ir al cine', 'Ir a la playa igual'], a: 2 },
        { q: '¿Cómo van a ir?', opts: ['En bus', 'En bicicleta', 'En taxi', 'En el auto de Felipe'], a: 3 }
      ] },
    { lvl: 'A2', title: 'En la farmacia de Medellín',
      lines: [
        { v: 'm', t: 'Buenas. Tengo mucha tos desde hace tres días. ¿Qué me recomienda?' },
        { v: 'f', t: '¿Tiene fiebre también?' },
        { v: 'm', t: 'No, fiebre no. Solo tos, y me duele un poco la garganta.' },
        { v: 'f', t: 'Entonces le recomiendo este jarabe. Tome una cucharada tres veces al día, después de las comidas.' },
        { v: 'f', t: 'Si en cinco días sigue igual, vaya al médico.' }
      ],
      qs: [
        { q: '¿Qué problema tiene el señor?', opts: ['Tos y dolor de garganta', 'Fiebre y dolor de cabeza', 'Dolor de estómago', 'Fiebre y tos'], a: 0 },
        { q: '¿Cuándo debe tomar el jarabe?', opts: ['Antes de dormir', 'Una vez al día', 'Después de las comidas', 'Antes de las comidas'], a: 2 },
        { q: '¿Qué debe hacer si no mejora en cinco días?', opts: ['Volver a la farmacia', 'Ir al médico', 'Tomar más jarabe', 'Descansar en casa'], a: 1 }
      ] },
    { lvl: 'A2', title: 'Una reserva en Lima',
      lines: [
        { v: 'f', t: 'Restaurante El Ceviche de Mamá Lucha, buenas noches.' },
        { v: 'm', t: 'Buenas noches. Quisiera reservar una mesa para el domingo al mediodía, para seis personas.' },
        { v: 'f', t: 'Al mediodía ya no tenemos mesas, señor. ¿Le parece bien a la una y media?' },
        { v: 'm', t: 'Sí, está bien. Es el cumpleaños de mi mamá. ¿Pueden preparar una torta?' },
        { v: 'f', t: 'Claro, no hay problema. ¿A nombre de quién hago la reserva?' },
        { v: 'm', t: 'A nombre de Gustavo Quispe. Muchas gracias.' }
      ],
      qs: [
        { q: '¿Para cuántas personas es la reserva?', opts: ['Dos', 'Cuatro', 'Seis', 'Ocho'], a: 2 },
        { q: '¿A qué hora es la reserva?', opts: ['A las doce', 'A la una y media', 'A las seis', 'A la una'], a: 1 },
        { q: '¿Qué celebran?', opts: ['El cumpleaños de la mamá de Gustavo', 'El cumpleaños de Gustavo', 'Un aniversario', 'Una graduación'], a: 0 }
      ] },
    { lvl: 'A2', title: 'Llamada del taller en Houston',
      lines: [
        { v: 'm', t: 'Hola, señora Elena, le habla Ramiro, del Taller Hernández, en Houston.' },
        { v: 'm', t: 'Ya revisamos su carro. El problema son los frenos, no el motor, como pensábamos.' },
        { v: 'm', t: 'Cambiarlos cuesta doscientos ochenta dólares, y el carro puede estar listo mañana a las cuatro.' },
        { v: 'm', t: 'Pero necesito su permiso antes de empezar. Llámeme hoy antes de las seis, por favor.' }
      ],
      qs: [
        { q: '¿Qué problema tiene el carro?', opts: ['El motor', 'Las llantas', 'Los frenos', 'La batería'], a: 2 },
        { q: '¿Qué tiene que hacer la señora Elena hoy?', opts: ['Llamar a Ramiro antes de las seis', 'Recoger el carro', 'Pagar doscientos ochenta dólares', 'Llevar el carro al taller'], a: 0 },
        { q: '¿Cuándo puede estar listo el carro?', opts: ['Hoy a las seis', 'Mañana a las cuatro', 'Hoy a las cuatro', 'Mañana a las seis'], a: 1 }
      ] },
    { lvl: 'A2', title: 'Anuncio en el aeropuerto de Tocumen',
      lines: [
        { v: 'f', t: 'Atención, pasajeros del vuelo cuatro setenta y dos con destino a San José, Costa Rica.' },
        { v: 'f', t: 'Por el mal tiempo, el vuelo va a salir con una hora de retraso, a las cinco y cuarenta de la tarde.' },
        { v: 'f', t: 'Además, hay un cambio de puerta. Ahora el embarque es por la puerta veintitrés, no por la puerta doce.' },
        { v: 'f', t: 'Los pasajeros con niños pequeños pueden abordar primero. Gracias por su paciencia.' }
      ],
      qs: [
        { q: '¿Por qué sale tarde el vuelo?', opts: ['Por un problema con el avión', 'Porque falta el piloto', 'Porque hay muchos pasajeros', 'Por el mal tiempo'], a: 3 },
        { q: '¿A qué hora iba a salir el vuelo antes del cambio?', opts: ['A las cuatro y cuarenta', 'A las cinco y cuarenta', 'A las seis y cuarenta', 'A las tres y cuarenta'], a: 0 },
        { q: '¿Por qué puerta deben embarcar ahora los pasajeros?', opts: ['La doce', 'La cuatro setenta y dos', 'La veintitrés', 'La treinta y dos'], a: 2 }
      ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  const B = root.TestBank = root.TestBank || {};
  (B.reading = B.reading || []).push(
    { lvl: 'B1', title: 'El mole de mi abuela', text: 'El verano pasado decidí aprender a preparar el mole de mi abuela Rosario. Ella vive en Guadalajara y siempre cocina este platillo para los cumpleaños de la familia. Yo pensaba que sería fácil, pero me equivoqué. La receta tiene más de veinte ingredientes: varios tipos de chile, chocolate, ajonjolí, plátano y muchas especias. Pasamos un sábado completo en la cocina. Mi abuela no usa medidas exactas; dice que todo se hace "a ojo", así que yo tenía que anotar todo mientras ella trabajaba. Lo más difícil fue tostar los chiles sin quemarlos. La primera vez se me quemaron y la cocina se llenó de humo. Mi abuela se rio mucho y me dijo que a ella le pasó lo mismo cuando tenía mi edad. Al final, el mole quedó delicioso. Ahora tengo la receta escrita en un cuaderno y quiero prepararlo yo sola para la Navidad. Mi abuela ya me prometió que será la primera en probarlo.', qs: [
      { q: '¿Cuál es el tema principal del texto?', opts: ['Una fiesta de cumpleaños en Guadalajara', 'Un curso de cocina profesional', 'Cómo la autora aprendió una receta familiar', 'Los mejores restaurantes de mole de la ciudad'], a: 2 },
      { q: '¿Qué fue lo más difícil para la autora?', opts: ['Conseguir todos los ingredientes', 'Tostar los chiles sin quemarlos', 'Derretir el chocolate', 'Lavar la cocina después'], a: 1 },
      { q: '¿Por qué la autora tenía que anotar todo?', opts: ['Porque su abuela no usa medidas exactas', 'Porque quería publicar la receta en internet', 'Porque su abuela no recordaba la receta', 'Porque iba a vender el mole'], a: 0 }
    ] },
    { lvl: 'B1', title: 'Carta desde Valparaíso', text: 'Hola, Camila: ¿Cómo estás? Perdona que no te escribí antes, pero este mes ha sido una locura. Como sabes, acepté el trabajo en la empresa de turismo y me mudé a Valparaíso hace tres semanas. Al principio me sentía un poco solo, porque no conocía a nadie, pero mis compañeros son muy simpáticos y el sábado pasado me invitaron a almorzar en el cerro Alegre. La ciudad es preciosa, aunque hay que subir muchísimas escaleras todos los días. ¡Creo que voy a estar en muy buena forma! Mi departamento es pequeño, pero tiene una vista increíble al mar. El único problema es que el arriendo es más caro de lo que esperaba, así que estoy buscando a alguien para compartirlo. ¿Todavía quieres venir en febrero? Si vienes, puedes quedarte conmigo y te llevo a pasear en los ascensores antiguos. Escríbeme pronto. Un abrazo, Tomás', qs: [
      { q: '¿Para qué escribe Tomás?', opts: ['Para pedirle dinero a Camila', 'Para ofrecerle un trabajo en turismo', 'Para cancelar la visita de Camila', 'Para contarle cómo es su nueva vida en Valparaíso'], a: 3 },
      { q: '¿Qué problema tiene Tomás con su departamento?', opts: ['Es muy ruidoso', 'No tiene vista al mar', 'Cuesta más de lo que pensaba', 'Está lejos de su trabajo'], a: 2 },
      { q: '¿Qué se puede deducir sobre Camila?', opts: ['Vive en Valparaíso', 'Había pensado visitar a Tomás', 'Trabaja con Tomás en la empresa', 'Busca un departamento para compartir'], a: 1 }
    ] },
    { lvl: 'B1', title: 'Una biblioteca sobre ruedas en los Andes', text: 'CUSCO. Un grupo de cinco profesores jubilados ha convertido un viejo autobús escolar en una biblioteca sobre ruedas. Desde marzo, el bus visita cada semana seis comunidades rurales cerca de Cusco, donde muchos niños no tienen acceso a libros. El proyecto se llama "Páginas Andinas" y tiene más de dos mil libros, muchos de ellos donados por familias de la ciudad. Además de prestar libros, los voluntarios organizan lecturas en voz alta en español y en quechua, porque muchos niños hablan quechua en casa. "Queremos que los niños vean que su lengua también está en los libros", explica Marta Huamán, una de las fundadoras. El mayor desafío es el transporte: algunos caminos son muy estrechos y, en temporada de lluvias, el bus no puede llegar a todas las comunidades. Por eso, el grupo está pidiendo donaciones para comprar una camioneta más pequeña. Los interesados en colaborar pueden comunicarse a través de las redes sociales del proyecto.', qs: [
      { q: '¿Qué es "Páginas Andinas"?', opts: ['Una librería en el centro de Cusco', 'Una biblioteca en un autobús que visita comunidades', 'Una escuela para profesores jubilados', 'Una editorial de libros en quechua'], a: 1 },
      { q: '¿Por qué hacen lecturas también en quechua?', opts: ['Porque los libros donados están en quechua', 'Porque el gobierno lo exige', 'Porque muchos niños hablan esa lengua en casa', 'Porque los voluntarios no hablan bien español'], a: 2 },
      { q: '¿Para qué piden donaciones?', opts: ['Para comprar un vehículo más pequeño', 'Para comprar más libros', 'Para pagar a los voluntarios', 'Para construir una biblioteca nueva'], a: 0 }
    ] },
    { lvl: 'B1', title: 'Opinión: los domingos de Ciclovía', text: 'Todos los domingos, más de cien kilómetros de calles de Bogotá se cierran a los carros y se abren a ciclistas, patinadores y peatones. Es la famosa Ciclovía, y en mi opinión es lo mejor que tiene la ciudad. Algunos vecinos se quejan porque no pueden usar el carro por la mañana, y entiendo su molestia. Sin embargo, creo que los beneficios son mucho mayores. Primero, la Ciclovía es gratuita, así que cualquier persona puede hacer ejercicio sin pagar un gimnasio. Segundo, el aire está más limpio durante esas horas. Y tercero, y para mí lo más importante, es un espacio donde se encuentran personas de todos los barrios, ricos y pobres, jóvenes y abuelos. Yo voy cada domingo con mi hija de ocho años, que aprendió a montar en bicicleta allí. Lo único que cambiaría es el horario: termina a las dos de la tarde y me gustaría que durara hasta las cinco. Otras ciudades deberían copiar esta idea.', qs: [
      { q: '¿Qué opina el autor de la Ciclovía?', opts: ['Piensa que debería cerrarse', 'Cree que es demasiado cara', 'Piensa que solo sirve para los jóvenes', 'Cree que tiene más ventajas que desventajas'], a: 3 },
      { q: 'Según el autor, ¿cuál es el beneficio más importante?', opts: ['Que es gratuita', 'Que el aire está más limpio', 'Que reúne a personas de distintos barrios y edades', 'Que ahí su hija aprendió a montar en bicicleta'], a: 2 },
      { q: '¿Qué le cambiaría el autor a la Ciclovía?', opts: ['La abriría también los sábados', 'Haría que terminara más tarde', 'Permitiría pasar a los carros', 'Cobraría una pequeña entrada'], a: 1 }
    ] },
    { lvl: 'B1', title: 'De tía a entrenadora', text: 'Hace dos años, mi sobrino me pidió que lo acompañara a sus prácticas de béisbol en el parque del barrio, aquí en Santiago de los Caballeros. Yo jugué sóftbol en la universidad, así que me quedaba mirando y a veces daba algún consejo. Un día, el entrenador se enfermó y me preguntó si podía dirigir la práctica. Acepté sin pensarlo mucho y fue un desastre: los niños no me hacían caso y terminé con dolor de garganta de tanto gritar. Esa noche pensé en renunciar, pero mi sobrino me dijo que los muchachos se habían divertido. Entonces decidí prepararme mejor. Tomé un curso de entrenadora los fines de semana y aprendí que con los niños es mejor explicar con juegos que con órdenes. Hoy tengo mi propio equipo de niñas de diez a doce años. No siempre ganamos, pero ellas llegan a cada práctica con una sonrisa, y eso para mí vale más que cualquier trofeo. (Yadira)', qs: [
      { q: '¿Cómo empezó Yadira a entrenar?', opts: ['Tomó un curso de entrenadora', 'El entrenador se enfermó y le pidió ayuda', 'Su sobrino quería formar un equipo nuevo', 'La contrataron en la universidad'], a: 1 },
      { q: '¿Qué aprendió Yadira en el curso?', opts: ['Que es mejor enseñar con juegos que con órdenes', 'Que hay que gritar para que los niños escuchen', 'Que ganar es lo más importante', 'Que las niñas juegan mejor que los niños'], a: 0 },
      { q: '¿Qué es lo más valioso para Yadira hoy?', opts: ['Ganar trofeos', 'Entrenar al equipo de su sobrino', 'Volver a jugar sóftbol', 'Que las niñas disfruten de las prácticas'], a: 3 }
    ] },
    { lvl: 'B1', title: 'Un huerto en el este de Los Ángeles', text: 'Cuando llegué a Los Ángeles desde Michoacán hace quince años, lo que más extrañaba era el olor de la tierra mojada. Vivía en un apartamento sin patio y trabajaba en una fábrica, así que casi nunca veía plantas. Hace cuatro años, una vecina me habló del huerto comunitario que estaba en un terreno abandonado cerca de nuestra calle. Por veinte dólares al año, cada familia recibe un pedacito de tierra para cultivar lo que quiera. Yo siembro tomates, chiles, cilantro y calabazas, igual que hacía mi papá en el rancho. Pero el huerto me ha dado algo más que verduras. Allí conocí a familias de Guatemala, El Salvador, Corea y Etiopía. Como no todos hablamos bien inglés, a veces nos comunicamos con señas y nos regalamos semillas. Ahora el dueño del terreno quiere venderlo para construir oficinas. Los vecinos estamos juntando firmas para pedirle a la ciudad que lo compre y lo convierta en un parque permanente.', qs: [
      { q: '¿Cómo supo el autor del huerto comunitario?', opts: ['Una vecina le habló de él', 'Lo vio desde la fábrica', 'Su papá se lo recomendó', 'Leyó un anuncio en el periódico'], a: 0 },
      { q: 'Según el texto, ¿qué le ha dado el huerto además de verduras?', opts: ['Un trabajo mejor pagado', 'Clases de inglés gratis', 'Amistad con personas de otros países', 'Un apartamento con patio'], a: 2 },
      { q: '¿Qué quieren lograr los vecinos?', opts: ['Construir oficinas en el terreno', 'Comprar el terreno entre todos', 'Mudarse a otro huerto más grande', 'Que la ciudad conserve el terreno como parque'], a: 3 }
    ] },
    { lvl: 'B1', title: 'Noches con tortugas en Tortuguero', text: 'Este año pasé dos semanas como voluntaria en una playa de Tortuguero, en el Caribe de Costa Rica, ayudando a proteger tortugas marinas. Antes de ir, imaginaba que sería como unas vacaciones en la playa, pero el trabajo era bastante duro. Hacíamos patrullas de noche, entre las diez y las dos de la madrugada, buscando tortugas que salían del mar para poner sus huevos. No podíamos usar linternas normales, solo luces rojas, porque la luz blanca confunde a las tortugas. Cuando encontrábamos un nido, contábamos los huevos y lo marcábamos para protegerlo de los cazadores ilegales. De día dormíamos poco por el calor y los mosquitos. Aun así, fue una de las mejores experiencias de mi vida. La noche que vi salir del nido a ochenta tortuguitas y correr hacia el mar, me puse a llorar de la emoción. Si alguien está pensando en hacer un voluntariado así, le recomiendo llevar mucho repelente y paciencia.', qs: [
      { q: '¿Qué esperaba la autora antes del viaje?', opts: ['Que el trabajo sería muy duro', 'Que no vería ninguna tortuga', 'Que trabajaría solo de día', 'Que sería parecido a unas vacaciones'], a: 3 },
      { q: '¿Por qué usaban luces rojas?', opts: ['Porque eran más baratas', 'Para no confundir a las tortugas', 'Para ver mejor a los cazadores', 'Porque en la playa no había electricidad'], a: 1 },
      { q: '¿Qué recomienda la autora?', opts: ['Ir solo una semana', 'Dormir durante la noche', 'Llevar repelente y tener paciencia', 'Buscar un voluntariado en otra playa'], a: 2 }
    ] },
    { lvl: 'B1', title: 'Molas que cuentan historias', text: 'Me llamo Itzel y hace un año perdí mi trabajo en una agencia de viajes de Ciudad de Panamá. Durante semanas me sentí perdida, hasta que mi mamá me recordó que de niña me encantaba coser. Mi abuela es guna y me enseñó a hacer molas, esas telas de colores con figuras de animales y plantas. Se me ocurrió usar pedazos de molas para decorar bolsos y estuches para celulares. Empecé vendiéndolos a mis amigas, y luego abrí una cuenta en redes sociales. Al principio casi nadie compraba, pero todo cambió cuando una bloguera de viajes publicó una foto con uno de mis bolsos. ¡En dos días recibí más de cien pedidos! Tuve que pedirle ayuda a mi prima para poder terminarlos a tiempo. Ahora trabajo con cuatro mujeres de mi comunidad y les pago un precio justo por cada mola. Mi consejo para quien quiera empezar un negocio: no tengas miedo de empezar pequeño.', qs: [
      { q: '¿Qué le pasó a Itzel antes de empezar su negocio?', opts: ['Se mudó a Ciudad de Panamá', 'Abrió una agencia de viajes', 'Perdió su trabajo', 'Su abuela se enfermó'], a: 2 },
      { q: '¿Qué hizo que las ventas aumentaran de repente?', opts: ['Sus amigas compraron muchos bolsos', 'Abrió una cuenta en redes sociales', 'Bajó los precios de los bolsos', 'Una bloguera publicó una foto con uno de sus bolsos'], a: 3 },
      { q: '¿Qué se puede deducir sobre Itzel?', opts: ['Prefiere trabajar sola', 'Le importa apoyar a otras mujeres de su comunidad', 'Quiere volver a trabajar en turismo', 'No sabe coser muy bien'], a: 1 }
    ] }
  );
  (B.listening = B.listening || []).push(
    { lvl: 'B1', title: 'Cambio de planes para la cascada', lines: [
      { v: 'f', t: 'Diego, ¿sigue en pie lo del domingo? Ya les avisé a todos que salimos a las siete para la cascada.' },
      { v: 'm', t: 'Fíjate que tengo un problema. Ayer el carro empezó a hacer un ruido raro y lo llevé al taller.' },
      { v: 'f', t: '¡Ay, no! ¿Y cuándo te lo entregan?' },
      { v: 'm', t: 'El mecánico dice que hasta el martes, porque tiene que pedir una pieza.' },
      { v: 'f', t: 'Bueno, podemos ir en la camioneta de mi hermano. Cabemos seis, pero él va a querer que le paguemos la gasolina.' },
      { v: 'm', t: 'Me parece justo. Yo pongo la mitad, para compensar.' },
      { v: 'f', t: 'Perfecto. Entonces nos vemos a las siete en mi casa, no en la tuya.' }
    ], qs: [
      { q: '¿Cuál es el problema de Diego?', opts: ['No puede salir el domingo', 'Perdió el dinero de la gasolina', 'Su carro está en el taller', 'Su hermano no le presta la camioneta'], a: 2 },
      { q: '¿Cómo van a resolver el problema?', opts: ['Van a cambiar el día del paseo', 'Van a ir en la camioneta del hermano de ella', 'Van a tomar un autobús', 'Van a esperar hasta el martes'], a: 1 },
      { q: '¿Qué ofrece Diego?', opts: ['Manejar la camioneta', 'Llevar la comida', 'Recoger a todos en su casa', 'Pagar la mitad de la gasolina'], a: 3 }
    ] },
    { lvl: 'B1', title: 'Noche de Museos en Lima', lines: [
      { v: 'm', t: 'Buenas tardes, amigos de Radio Pacífico. Les traemos una buena noticia para este fin de semana aquí en Lima.' },
      { v: 'm', t: 'El próximo sábado es la Noche de Museos: más de treinta museos de la ciudad abrirán gratis desde las seis de la tarde hasta la medianoche.' },
      { v: 'f', t: 'Así es. Este año participan también museos de Barranco y del Callao, y habrá buses gratuitos entre los distritos cada veinte minutos.' },
      { v: 'f', t: 'Un consejo: los museos más visitados, como el de Arte, suelen tener colas muy largas después de las ocho. Es mejor llegar temprano.' },
      { v: 'm', t: 'Y atención, papás: en varios museos habrá talleres de pintura para niños, pero hay que inscribirse antes por internet.' },
      { v: 'f', t: 'Toda la información está en la página web de la municipalidad. ¡No se lo pierdan!' }
    ], qs: [
      { q: '¿De qué trata principalmente el segmento?', opts: ['De la apertura de un museo nuevo', 'De un evento en que los museos abren gratis de noche', 'De un concurso de pintura para niños', 'De cambios en el transporte público de Lima'], a: 1 },
      { q: '¿Qué recomiendan los locutores?', opts: ['Ir en taxi', 'Llegar temprano a los museos más visitados', 'Visitar solo los museos de Barranco', 'Comprar las entradas por internet'], a: 1 },
      { q: '¿Qué deben hacer los padres para los talleres infantiles?', opts: ['Pagar una pequeña cuota', 'Llegar después de las ocho', 'Inscribir a sus hijos por internet', 'Llamar a la radio'], a: 2 }
    ] },
    { lvl: 'B1', title: 'Una fuga en el departamento 504', lines: [
      { v: 'f', t: 'Buenos días, habla Javiera Soto, del departamento 504. Lo llamo porque tengo un problema con el baño.' },
      { v: 'm', t: 'Buenos días, señora Soto. Cuénteme, ¿qué pasó?' },
      { v: 'f', t: 'Desde anoche sale agua por debajo de la tina y el piso del baño está mojado. Además, la vecina de abajo dice que tiene una mancha en el techo.' },
      { v: 'm', t: 'Entiendo. Mañana viene el gásfiter al edificio por otro trabajo. ¿Le parece bien si pasa por su departamento a las diez?' },
      { v: 'f', t: 'A esa hora estoy en la oficina. ¿No puede venir más tarde, después de las seis?' },
      { v: 'm', t: 'Después de las seis no trabaja. Pero si usted deja la llave en conserjería, él puede entrar sin problema.' },
      { v: 'f', t: 'Ya, perfecto. Le dejo la llave al conserje esta noche. Muchas gracias.' }
    ], qs: [
      { q: '¿Por qué llama la mujer?', opts: ['Porque hay una fuga de agua en su baño', 'Porque su vecina hace mucho ruido', 'Porque perdió la llave de su departamento', 'Porque quiere cambiarse de departamento'], a: 0 },
      { q: '¿Por qué no puede estar en casa a las diez?', opts: ['Porque va al médico', 'Porque está en la oficina', 'Porque tiene que visitar a su vecina', 'Porque sale de viaje'], a: 1 },
      { q: '¿Qué va a hacer la mujer para resolver la situación?', opts: ['Llamar a otro gásfiter', 'Esperar al gásfiter después de las seis', 'Pedirle ayuda a su vecina', 'Dejar la llave en conserjería'], a: 3 }
    ] },
    { lvl: 'B1', title: 'De vuelta de Galápagos', lines: [
      { v: 'f', t: 'Andrés, ¡qué bronceado estás! ¿Qué tal el viaje a Galápagos?' },
      { v: 'm', t: 'Increíble, Paola. Buceamos con lobos marinos y vimos tortugas gigantes en Santa Cruz. Pero el primer día fue terrible.' },
      { v: 'f', t: '¿Por qué? ¿Qué pasó?' },
      { v: 'm', t: 'El vuelo desde Quito se atrasó cuatro horas y perdimos el barco a la isla Isabela. Tuvimos que pagar otra noche de hotel.' },
      { v: 'f', t: '¡Qué mala suerte! ¿Y la aerolínea no les devolvió nada?' },
      { v: 'm', t: 'Todavía estoy esperando una respuesta. Pero bueno, el resto fue tan bonito que ya casi ni me acuerdo.' },
      { v: 'f', t: 'Me alegro. Yo quiero ir en abril con mi mamá, así que después me das todos los consejos.' }
    ], qs: [
      { q: '¿Qué le pasó a Andrés el primer día?', opts: ['Su vuelo se atrasó y perdió el barco', 'Se enfermó en el barco', 'Perdió su equipaje', 'No encontró hotel'], a: 0 },
      { q: '¿Cómo se siente Andrés sobre el viaje en general?', opts: ['Enojado con todo', 'Arrepentido de haber ido', 'Muy contento a pesar del problema', 'Aburrido'], a: 2 },
      { q: '¿Qué planea hacer Paola?', opts: ['Quejarse con la aerolínea', 'Trabajar en un barco turístico', 'Bucear en Santa Cruz la próxima semana', 'Viajar a Galápagos con su mamá en abril'], a: 3 }
    ] },
    { lvl: 'B1', title: 'Un trabajo de verano en Miami', lines: [
      { v: 'm', t: 'Mami, me ofrecieron trabajo este verano en la marina de Key Biscayne, limpiando barcos.' },
      { v: 'f', t: '¿Y el curso de computación que íbamos a pagar? Ya hablamos de eso, Mateo.' },
      { v: 'm', t: 'Ya sé, pero el curso es por la mañana y el trabajo es de la una a las seis. Puedo hacer las dos cosas.' },
      { v: 'f', t: '¿Y cómo vas a llegar hasta allá? Yo trabajo todo el día y no te puedo llevar.' },
      { v: 'm', t: 'Mi amigo Luis también va a trabajar ahí, y su hermano nos lleva en su carro.' },
      { v: 'f', t: 'Bueno, te dejo. Pero la mitad de lo que ganes va para tus ahorros de la universidad.' },
      { v: 'm', t: '¡Trato hecho! Gracias, mami.' }
    ], qs: [
      { q: '¿Qué le preocupa primero a la madre?', opts: ['Que el trabajo sea peligroso', 'Que Mateo no tenga tiempo para el curso de computación', 'Que Mateo gane poco dinero', 'Que Luis sea una mala influencia'], a: 1 },
      { q: '¿Cómo va a llegar Mateo al trabajo?', opts: ['En autobús', 'Con su madre', 'Con el hermano de su amigo', 'En bicicleta'], a: 2 },
      { q: '¿Qué condición pone la madre?', opts: ['Que ahorre la mitad del dinero para la universidad', 'Que trabaje solo los fines de semana', 'Que deje el curso de computación', 'Que busque otro trabajo más cerca'], a: 0 }
    ] },
    { lvl: 'B1', title: 'Una cita en la clínica', lines: [
      { v: 'f', t: 'Clínica Santa Lucía, buenas tardes. ¿En qué le puedo ayudar?' },
      { v: 'm', t: 'Buenas tardes. Tengo cita con la doctora Mejía el jueves a las nueve, pero necesito cambiarla.' },
      { v: 'f', t: 'Con gusto. ¿Me da su nombre, por favor?' },
      { v: 'm', t: 'Ramón Flores. Es que el jueves me toca viajar a San Pedro Sula por trabajo.' },
      { v: 'f', t: 'A ver... La doctora tiene espacio el viernes a las tres de la tarde o el lunes a las ocho de la mañana.' },
      { v: 'm', t: 'El lunes, mejor. Así llego temprano al trabajo después.' },
      { v: 'f', t: 'Listo. Recuerde venir en ayunas, porque le van a hacer un examen de sangre.' },
      { v: 'm', t: 'Entendido. Entonces ese día no desayuno. Muchas gracias.' }
    ], qs: [
      { q: '¿Por qué llama el señor Flores?', opts: ['Para cancelar su examen de sangre', 'Para cambiar la fecha de su cita', 'Para pedir cita con otro médico', 'Para preguntar por unos resultados'], a: 1 },
      { q: '¿Qué día será la nueva cita?', opts: ['El jueves', 'El viernes', 'El lunes', 'El martes'], a: 2 },
      { q: '¿Qué tiene que hacer el señor antes de la cita?', opts: ['Traer sus exámenes anteriores', 'Llegar media hora antes', 'Pagar la consulta por adelantado', 'No comer nada esa mañana'], a: 3 }
    ] },
    { lvl: 'B1', title: 'Concierto bajo la lluvia', lines: [
      { v: 'f', t: 'Joel, ¿fuiste anoche al concierto en el Viejo San Juan?' },
      { v: 'm', t: 'Sí, pero no fue como esperaba. Empezó a llover fuerte a mitad del concierto y lo suspendieron.' },
      { v: 'f', t: '¡Qué pena! ¿Y les van a devolver el dinero?' },
      { v: 'm', t: 'No, pero dicen que lo van a repetir el sábado que viene y que las mismas entradas sirven.' },
      { v: 'f', t: 'Bueno, menos mal. ¿Y valió la pena lo que escuchaste?' },
      { v: 'm', t: '¡Claro! Tocaron bomba y plena, y la gente bailaba en la calle a pesar de la lluvia. ¿Por qué no vienes el sábado?' },
      { v: 'f', t: 'Me encantaría, pero ya no hay entradas. Las busqué esta mañana y estaban agotadas.' }
    ], qs: [
      { q: '¿Qué pasó en el concierto?', opts: ['Los músicos llegaron tarde', 'No fue casi nadie', 'Lo suspendieron por la lluvia', 'Se fue la luz'], a: 2 },
      { q: '¿Qué van a hacer los organizadores?', opts: ['Repetir el concierto el sábado siguiente', 'Devolver el dinero de las entradas', 'Cambiar el lugar del concierto', 'Regalar entradas nuevas'], a: 0 },
      { q: '¿Por qué la mujer probablemente no irá el sábado?', opts: ['Porque tiene que trabajar', 'Porque las entradas se agotaron', 'Porque no le gusta la bomba', 'Porque va a llover otra vez'], a: 1 }
    ] },
    { lvl: 'B1', title: 'Limpieza en la playa El Tunco', lines: [
      { v: 'f', t: 'Y ahora, las noticias de la costa. Este fin de semana, más de doscientos voluntarios limpiaron la playa El Tunco, en La Libertad.' },
      { v: 'f', t: 'Recogieron casi una tonelada de basura, sobre todo botellas de plástico y redes de pesca viejas.' },
      { v: 'm', t: 'La actividad la organizó un grupo de surfistas locales, preocupados porque cada vez llega más basura con las olas.' },
      { v: 'm', t: 'Según los organizadores, gran parte de la basura viene de los ríos, que la arrastran hasta el mar en la temporada de lluvias.' },
      { v: 'f', t: 'La próxima limpieza será el primer domingo de marzo. Piden a los voluntarios llevar guantes, gorra y su propia botella de agua.' },
      { v: 'm', t: 'Y para quienes no puedan ir, recomiendan algo sencillo: usar menos plástico en casa.' }
    ], qs: [
      { q: '¿Quiénes organizaron la limpieza?', opts: ['Un grupo de pescadores', 'Un grupo de surfistas locales', 'La alcaldía de La Libertad', 'Una escuela de la zona'], a: 1 },
      { q: 'Según los organizadores, ¿de dónde viene gran parte de la basura?', opts: ['De los ríos, en la temporada de lluvias', 'De los turistas que visitan la playa', 'De otros países', 'De los restaurantes de la costa'], a: 0 },
      { q: '¿Qué deben llevar los voluntarios?', opts: ['Bolsas de basura', 'Su tabla de surf', 'Comida para compartir', 'Guantes, gorra y botella de agua'], a: 3 }
    ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  const B = root.TestBank = root.TestBank || {};
  (B.reading = B.reading || []).push(
    { lvl: "B2", title: "Las ciclovías no le roban espacio a nadie",
      text: "Cada vez que la alcaldía anuncia una nueva ciclovía, aparecen las mismas quejas: que se pierden carriles, que los comercios venderán menos, que nadie la va a usar. Después de diez años de escuchar estos argumentos en la Ciudad de México, creo que es hora de revisarlos con datos y no con corazonadas.\n\nEmpecemos por los comercios. Cuando se instaló la ciclovía de una de las principales avenidas del centro, varios restauranteros advirtieron que perderían clientes porque ya no habría dónde estacionarse. Un estudio de una universidad local encontró lo contrario: las ventas de los negocios cercanos subieron un 12 % en el primer año. Quien llega en bicicleta o a pie gasta menos por visita, pero vuelve con más frecuencia.\n\nEl argumento de que «nadie la usa» también merece matices. Es cierto que algunas ciclovías están casi vacías, pero casi siempre se trata de tramos aislados que no conectan con nada. Una ciclovía que termina de golpe en medio de una avenida es como un puente que llega solo hasta la mitad del río: nadie lo cruza, y luego se usa su abandono como prueba de que el proyecto fracasó.\n\nNo pretendo que todos dejen el carro mañana. Muchas personas viven lejos y no tienen alternativas razonables. Lo que pido es que dejemos de tratar la bicicleta como un capricho de jóvenes de clase media y empecemos a verla como lo que es: una pieza más del transporte público. Eso implica construir redes completas, no adornos para la foto.",
      qs: [
        { q: "¿Cuál es la idea principal del autor?", opts: ["Que la bicicleta debe reemplazar por completo al carro en la ciudad", "Que las críticas a las ciclovías deben revisarse con datos y que hacen falta redes conectadas", "Que los restaurantes del centro necesitan más lugares de estacionamiento", "Que las ciclovías están pensadas sobre todo para jóvenes de clase media"], a: 1 },
        { q: "Según el texto, ¿por qué subieron las ventas de los negocios cercanos?", opts: ["Porque quienes llegan en bicicleta gastan más en cada visita", "Porque la alcaldía les dio apoyos económicos", "Porque se abrieron nuevos estacionamientos en la zona", "Porque los clientes que llegan a pie o en bicicleta regresan más seguido"], a: 3 },
        { q: "¿Qué quiere ilustrar el autor con la comparación del puente?", opts: ["Que una ciclovía desconectada fracasa por su diseño, no por falta de interés", "Que las ciclovías cuestan tanto como un puente", "Que hacen falta puentes especiales para ciclistas", "Que los ríos de la ciudad complican el transporte"], a: 0 }
      ] },
    { lvl: "B2", title: "El café sube la montaña",
      text: "En los municipios cafeteros del Huila, al sur de Colombia, los productores están notando algo que los científicos predijeron hace años: las parcelas más bajas ya no rinden como antes. Las temperaturas más altas favorecen a la broca, un pequeño insecto que perfora el grano, y las lluvias llegan en momentos en que la planta no las necesita.\n\nLa respuesta de muchas familias ha sido sembrar cada vez más arriba, en terrenos que hace dos décadas se consideraban demasiado fríos para el café. Don Ernesto Calderón, que cultiva en una finca cerca de Pitalito, cuenta que su padre nunca habría plantado por encima de los 1.900 metros; él ya tiene cafetos a 2.100. «Allá arriba el grano madura más despacio y sale con mejor sabor», explica, «pero el trabajo es más duro y el camino para sacar la cosecha es peor».\n\nSin embargo, esta migración hacia las alturas tiene límites. Los terrenos más altos suelen estar junto a bosques y páramos que protegen las fuentes de agua de toda la región. Varios biólogos advierten que, si la frontera cafetera sigue subiendo sin control, el remedio podría resultar peor que la enfermedad.\n\nPor eso algunas cooperativas están apostando por otra estrategia: variedades más resistentes al calor y sombra de árboles nativos que bajen la temperatura de los cultivos. Los resultados son prometedores, aunque todavía es pronto para saber si bastarán.",
      qs: [
        { q: "¿Qué problemas afectan a las parcelas más bajas?", opts: ["El frío excesivo y las heladas", "La broca y las lluvias en momentos inadecuados", "La falta de caminos para sacar la cosecha", "La competencia de otras regiones cafeteras"], a: 1 },
        { q: "¿Qué quieren decir los biólogos con «el remedio podría resultar peor que la enfermedad»?", opts: ["Que los productos contra la broca son peligrosos para la salud", "Que el café sembrado en altura tiene peor calidad", "Que sembrar cada vez más arriba podría dañar bosques y páramos que protegen el agua", "Que las cooperativas cobran demasiado por sus servicios"], a: 2 },
        { q: "¿Qué actitud muestra el texto hacia la estrategia de las cooperativas?", opts: ["Total seguridad en su éxito", "Escepticismo absoluto", "Indiferencia", "Esperanza, pero con cautela"], a: 3 }
      ] },
    { lvl: "B2", title: "Reseña: «Sal en las ventanas»",
      text: "La segunda novela de la chilena Catalina Fuenzalida transcurre en Antofagasta, en una casa frente al mar donde tres hermanas se reúnen para vender la propiedad de su madre recién fallecida. El planteamiento no es nuevo —la familia que se reencuentra y desentierra viejos rencores es casi un género en sí mismo—, pero Fuenzalida consigue darle una vuelta interesante: cada capítulo está narrado por un objeto de la casa, desde una máquina de coser hasta una ventana corroída por la sal.\n\nEl recurso podría haber resultado artificial, y durante las primeras páginas temí que así fuera. Sin embargo, la autora lo maneja con tanta precisión que pronto deja de notarse. Los objetos saben cosas que las hermanas ignoran, y el lector va armando el rompecabezas familiar antes que ellas. Esa distancia produce una tensión que sostiene la novela hasta el final.\n\nDonde el libro flaquea es en el desenlace. Después de trescientas páginas de silencios y medias verdades, todo se resuelve en una conversación de cocina demasiado ordenada, en la que cada personaje dice exactamente lo que necesitaba decir. Se entiende la intención de cerrar las heridas, pero la escena tiene algo de telenovela que desentona con la sutileza del resto.\n\nAun así, «Sal en las ventanas» confirma a Fuenzalida como una de las voces más originales de su generación. Es un libro para leer despacio, prestando atención a lo que los objetos callan tanto como a lo que cuentan.",
      qs: [
        { q: "¿Qué aspecto de la novela considera original el reseñista?", opts: ["Que la historia transcurre en Antofagasta", "Que trata de una familia que se reencuentra", "Que cada capítulo lo narra un objeto de la casa", "Que las hermanas quieren vender la casa"], a: 2 },
        { q: "¿Qué critica el reseñista del desenlace?", opts: ["Que resulta demasiado ordenado y melodramático frente a la sutileza del resto", "Que deja la historia abierta y sin resolver", "Que los objetos dejan de narrar en los últimos capítulos", "Que es la parte más lenta y larga del libro"], a: 0 },
        { q: "¿Cuál es la valoración final del reseñista?", opts: ["No recomienda el libro por su mal final", "Considera que la novela imita a otras del mismo género", "Prefiere la primera novela de la autora", "Lo recomienda a pesar de sus defectos"], a: 3 }
      ] },
    { lvl: "B2", title: "Hablar español en casa, estudiarlo en la escuela",
      text: "En muchas preparatorias de San Antonio, Texas, los estudiantes que crecieron hablando español con sus abuelos se sientan en la misma clase que compañeros que nunca lo han escuchado en casa. Durante años, esto se consideró lo normal. Hoy, cada vez más distritos escolares ofrecen cursos específicos para hablantes de herencia, es decir, jóvenes que entienden y hablan el idioma pero que rara vez lo han estudiado de manera formal.\n\nLa diferencia no es menor. Un hablante de herencia puede conversar con fluidez sobre su vida diaria y, al mismo tiempo, tener dificultades para escribir un ensayo o leer un artículo de prensa. En una clase tradicional, suele aburrirse con los ejercicios de vocabulario básico y, paradójicamente, sacar malas notas en gramática escrita. Muchos terminan convencidos de que «hablan mal» el español.\n\nLa profesora Lorena Garza, que coordina uno de estos programas, insiste en que el objetivo no es corregir la forma en que hablan las familias. «No venimos a decirles que el español de su abuela está equivocado», explica. «Queremos ampliar lo que ya saben, para que puedan usarlo también en la universidad o en el trabajo».\n\nLos primeros resultados son alentadores: más estudiantes se inscriben en cursos avanzados y aprueban exámenes de nivel universitario. Pero el reto principal es otro: encontrar suficientes maestros preparados. Formar a un docente para este tipo de clase lleva tiempo, y la demanda crece más rápido que la oferta.",
      qs: [
        { q: "Según el texto, ¿qué les suele pasar a los hablantes de herencia en una clase tradicional?", opts: ["No entienden lo que dice el maestro", "Se aburren con lo básico y sacan malas notas en gramática escrita", "Se niegan a hablar español en clase", "Obtienen las mejores notas sin esfuerzo"], a: 1 },
        { q: "¿Qué busca transmitir la profesora Garza con su comentario?", opts: ["Que hay que corregir el español que se habla en casa", "Que los abuelos también deberían tomar clases", "Que el programa amplía lo que ya saben sin desvalorizar el español familiar", "Que los estudiantes deberían estudiar en universidades de México"], a: 2 },
        { q: "¿Cuál es el principal desafío de estos programas?", opts: ["La escasez de maestros preparados", "La falta de interés de los estudiantes", "Los malos resultados en los exámenes", "El alto costo de los materiales"], a: 0 }
      ] },
    { lvl: "B2", title: "Bienvenidos, pero no a cualquier precio",
      text: "Hace unos años, Costa Rica aprobó una visa especial para atraer a trabajadores remotos extranjeros. La idea parecía impecable: personas con ingresos del exterior que viven aquí unos meses, gastan en comercios locales y no le quitan empleos a nadie. En parte, así ha sido. Los cafés de Santa Teresa y Puerto Viejo están llenos de computadoras portátiles, y muchos pequeños negocios han encontrado clientes nuevos.\n\nPero basta hablar con cualquier maestra o enfermera de esos pueblos para ver la otra cara. Los alquileres se han disparado porque a los propietarios les conviene más rentar por semanas a extranjeros que por años a familias locales. Conozco a un policía que ahora vive a cuarenta minutos de la comunidad donde trabaja, porque ya no encuentra dónde vivir cerca.\n\nNo escribo esto para culpar a los visitantes. La mayoría llega con buenas intenciones y no tiene por qué conocer el mercado inmobiliario de un pueblo costero. El problema es que se diseñó una política para atraer gente sin pensar dónde iba a vivir esa gente ni qué pasaría con quienes ya estaban.\n\nHay soluciones conocidas: limitar los alquileres de corto plazo en ciertas zonas, cobrar un impuesto que financie vivienda para trabajadores locales, exigir que los nuevos proyectos incluyan departamentos accesibles. Ninguna es perfecta, pero todas son mejores que seguir celebrando cifras de visitantes mientras los pueblos se vacían de sus propios habitantes.",
      qs: [
        { q: "¿A qué atribuye el autor principalmente el problema?", opts: ["A los trabajadores remotos extranjeros", "A los dueños de los pequeños negocios", "A las maestras y enfermeras de los pueblos", "A una política que no previó el problema de la vivienda"], a: 3 },
        { q: "¿Para qué menciona el autor el caso del policía?", opts: ["Para mostrar que la seguridad ha empeorado en la costa", "Para ilustrar que los trabajadores locales deben vivir lejos de donde trabajan", "Para criticar el trabajo de la policía local", "Para mostrar que hay más empleos gracias al turismo"], a: 1 },
        { q: "¿Cómo presenta el autor las soluciones que propone?", opts: ["Como imperfectas, pero preferibles a no hacer nada", "Como la única forma de prohibir la visa", "Como innecesarias, porque el problema se resolverá solo", "Como medidas para expulsar a los extranjeros"], a: 0 }
      ] },
    { lvl: "B2", title: "Jardineros bajo el mar en Bayahíbe",
      text: "Frente a la costa de Bayahíbe, en el sureste de la República Dominicana, un grupo de buzos pasa las mañanas colgando pequeños fragmentos de coral en estructuras que parecen tendederos submarinos. Allí los fragmentos crecen protegidos durante varios meses, hasta que alcanzan un tamaño suficiente para ser trasplantados al arrecife.\n\nEl proyecto comenzó hace una década, cuando los pescadores de la zona notaron que cada año sacaban menos peces. Los arrecifes, que sirven de refugio y criadero para muchas especies, estaban muriendo por el aumento de la temperatura del agua, la contaminación y el daño causado por las anclas de embarcaciones turísticas.\n\nHoy el vivero cuenta con miles de fragmentos, y algunos sectores restaurados muestran una recuperación visible. Sin embargo, los responsables del programa son los primeros en moderar el entusiasmo. «Sembrar coral es como trapear con la llave abierta», dice la bióloga marina Yaritza Peña. «Si no reducimos lo que lo está matando, solo estamos ganando tiempo».\n\nPor esa razón, una parte importante del trabajo ocurre fuera del agua. El equipo capacita a guías turísticos para que sus clientes no toquen ni pisen los corales, y ha convencido a varias empresas de instalar boyas de amarre para que los barcos no tengan que echar el ancla sobre el arrecife. Algunos antiguos pescadores trabajan ahora como buzos del proyecto, lo que les da un ingreso alternativo y, a la vez, los convierte en defensores del mar.",
      qs: [
        { q: "¿Qué motivó el inicio del proyecto?", opts: ["Una petición de las empresas turísticas", "Una nueva ley ambiental del gobierno", "La disminución de peces que notaron los pescadores", "Un huracán que destruyó el arrecife"], a: 2 },
        { q: "¿Qué quiere decir Yaritza Peña con su comparación?", opts: ["Que el agua del mar está demasiado contaminada para bucear", "Que el proyecto necesita más recursos y voluntarios", "Que el trabajo de los buzos es repetitivo y cansado", "Que sembrar coral sirve de poco si no se atacan las causas del daño"], a: 3 },
        { q: "¿Por qué es valioso que antiguos pescadores trabajen como buzos?", opts: ["Porque tienen otro ingreso y se convierten en defensores del mar", "Porque saben instalar anclas mejor que nadie", "Porque el gobierno obliga a contratarlos", "Porque ya no queda ningún pez que pescar"], a: 0 }
      ] },
    { lvl: "B2", title: "Una radio que habla k'iche'",
      text: "En un pueblo del altiplano guatemalteco, una pequeña emisora comunitaria transmite desde un cuarto con paredes forradas de cartones de huevo para mejorar el sonido. Su programación mezcla marimba, noticias locales y avisos: una vaca perdida, una reunión de padres de familia, el horario de vacunación del centro de salud. Lo que la distingue es que casi todo se dice en k'iche', el idioma que habla la mayoría de sus oyentes.\n\nPara muchas personas mayores, esta radio es la única fuente de información que entienden por completo. Durante la pandemia, los locutores tradujeron las recomendaciones sanitarias oficiales, que en un primer momento solo circulaban en español. «La gente confiaba más cuando escuchaba la información en su propio idioma y con voces que conocía», recuerda Tomás Ixcoy, uno de los fundadores.\n\nA pesar de su importancia, la emisora vive en una situación frágil. Durante años funcionó sin licencia porque el sistema para obtener frecuencias favorece a quienes pueden pagar grandes sumas en subastas, algo imposible para una organización que se sostiene con donaciones y trabajo voluntario. Los fundadores han enfrentado multas y, en una ocasión, el decomiso de su equipo.\n\nLos defensores de estas radios sostienen que no se trata de un capricho, sino de un derecho: el acceso a la información en la propia lengua. Sus críticos argumentan que todas las emisoras deben cumplir las mismas reglas. El debate sigue abierto, mientras la radio continúa al aire, un día a la vez.",
      qs: [
        { q: "¿Por qué fue importante la radio durante la pandemia?", opts: ["Porque organizó las jornadas de vacunación", "Porque tradujo al k'iche' las recomendaciones sanitarias", "Porque transmitió música para animar a la gente", "Porque donó equipo al centro de salud"], a: 1 },
        { q: "¿Por qué funcionó la emisora sin licencia durante años?", opts: ["Porque sus fundadores no sabían que era obligatoria", "Porque el gobierno les dio un permiso especial", "Porque solo transmitía música y avisos", "Porque obtener una frecuencia exige pagar sumas que no puede cubrir"], a: 3 },
        { q: "¿Cómo trata el texto el debate sobre estas radios?", opts: ["Afirma que la emisora debe cerrarse", "Da toda la razón a los críticos", "Presenta los argumentos de ambos lados y señala que no está resuelto", "Informa que la emisora ya obtuvo su licencia"], a: 2 }
      ] },
    { lvl: "B2", title: "Después del apagón: la apuesta solar de Puerto Rico",
      text: "Tras el paso del huracán María en 2017, miles de hogares en Puerto Rico pasaron meses sin electricidad. Aquella experiencia cambió la manera en que muchos puertorriqueños piensan en la energía. Hoy es común ver techos cubiertos de placas solares en urbanizaciones de Caguas o Mayagüez, muchas acompañadas de baterías que permiten mantener la nevera y algunos abanicos encendidos cuando falla la red.\n\nPara quienes pueden costearlo, la inversión ha resultado atractiva: las facturas bajan y los apagones, que siguen siendo frecuentes, dejan de ser una emergencia. Pero aquí aparece el primer problema. Un sistema con batería puede costar tanto como un carro nuevo y, aunque existen planes de financiamiento, no todos califican. El resultado es una isla en la que la seguridad energética depende cada vez más del ingreso de cada familia.\n\nAlgunos economistas advierten además de un efecto menos visible. Cuando los clientes con más recursos consumen menos de la red, los costos de mantenerla se reparten entre menos personas, y la tarifa puede subir justamente para quienes no pudieron instalar paneles.\n\nAnte esta situación, varias organizaciones comunitarias han impulsado microrredes solares que abastecen a un barrio entero, una escuela o un centro de salud. En el pueblo montañoso de Adjuntas, por ejemplo, un grupo de comercios del centro comparte un sistema que les permite seguir abiertos durante los cortes. No es una solución para todo el país, pero muestra que la energía solar no tiene por qué ser un privilegio individual.",
      qs: [
        { q: "Según los economistas, ¿cuál es el efecto menos visible de los paneles en casas con más recursos?", opts: ["Que los apagones se vuelven más frecuentes", "Que la tarifa puede subir para quienes siguen dependiendo de la red", "Que se produce más energía de la que la isla necesita", "Que los techos de las casas se dañan"], a: 1 },
        { q: "¿Cuál es el primer problema que señala el texto sobre los sistemas solares en los hogares?", opts: ["Que funcionan mal en las zonas montañosas", "Que las baterías son peligrosas durante los huracanes", "Que el gobierno limita su instalación", "Que su alto costo hace que la seguridad energética dependa del ingreso"], a: 3 },
        { q: "¿Qué pretende mostrar el ejemplo de Adjuntas?", opts: ["Que toda la isla ya funciona con microrredes", "Que los comercios deben cerrar durante los cortes", "Que la energía solar puede compartirse de forma comunitaria", "Que en las montañas hay más horas de sol"], a: 2 }
      ] }
  );
  (B.listening = B.listening || []).push(
    { lvl: "B2", title: "Entrevista: la quinoa después del auge",
      lines: [
        { v: "f", t: "Buenas tardes. Hoy conversamos con Rubén Mamani, presidente de una cooperativa de quinoa del altiplano boliviano. Rubén, ¿cómo les afectó el auge internacional de la quinoa?" },
        { v: "m", t: "Al principio fue una bendición. Los precios se triplicaron y muchas familias que se habían ido a la ciudad regresaron al campo para sembrar." },
        { v: "f", t: "¿Y después?" },
        { v: "m", t: "Después vino la caída. Otros países empezaron a producir quinoa y el precio bajó casi a la mitad. Quien se había endeudado para comprar un tractor quedó en una situación muy difícil." },
        { v: "f", t: "También se habló de problemas ambientales, ¿verdad?" },
        { v: "m", t: "Sí. Para sembrar más, algunos dejaron de criar llamas y de descansar la tierra. El suelo se empobreció y el viento se llevó la capa fértil." },
        { v: "f", t: "¿Y qué están haciendo ahora en la cooperativa?" },
        { v: "m", t: "Volvimos a las prácticas de nuestros abuelos: descanso de la tierra y abono de llama. Y en lugar de vender solo grano, hacemos harina y galletas, que se pagan mejor." },
        { v: "f", t: "¿Es usted optimista?" },
        { v: "m", t: "Con cautela. Aprendimos que depender de un solo precio internacional es peligroso. Lo importante es que el valor se quede aquí, en la comunidad." }
      ],
      qs: [
        { q: "¿Qué problema económico surgió después del auge?", opts: ["Faltaron trabajadores en el campo", "El gobierno prohibió exportar quinoa", "El precio bajó y algunos productores quedaron endeudados", "Las llamas dejaron de producir abono"], a: 2 },
        { q: "¿Qué estrategia sigue ahora la cooperativa?", opts: ["Volver a prácticas tradicionales y vender productos elaborados", "Comprar más tractores para sembrar más", "Dejar de sembrar quinoa", "Vender solo grano a más países"], a: 0 },
        { q: "¿Cuál es la lección principal según Rubén?", opts: ["Que la quinoa ya no tiene futuro", "Que es mejor vivir en la ciudad", "Que sus abuelos estaban equivocados", "Que es peligroso depender de un solo precio internacional"], a: 3 }
      ] },
    { lvl: "B2", title: "Opinión Panamá: el uniforme escolar",
      lines: [
        { v: "m", t: "Bienvenidos a Opinión Panamá. Hoy hablamos del uniforme escolar con la psicóloga Marisol Quintero. Marisol, usted ha criticado que sea obligatorio. ¿Por qué?" },
        { v: "f", t: "No estoy en contra del uniforme en sí. Lo que cuestiono es que se imponga sin escuchar a las familias, que a veces deben comprar tres o cuatro juegos distintos cada año." },
        { v: "m", t: "Muchos oyentes dicen que el uniforme evita las burlas, porque todos visten igual." },
        { v: "f", t: "Eso es cierto en parte. Pero las diferencias no desaparecen: se notan en los zapatos, en las mochilas, en el celular. El uniforme no elimina la desigualdad, solo la esconde un poco." },
        { v: "m", t: "Entonces, ¿qué propone?" },
        { v: "f", t: "Un uniforme sencillo, una camiseta y un pantalón que se consigan en cualquier tienda, en vez de modelos exclusivos que solo vende un proveedor autorizado." },
        { v: "m", t: "Algunas escuelas dicen que ese proveedor garantiza la calidad." },
        { v: "f", t: "Puede ser, pero también garantiza un negocio. Cuando una familia tiene tres hijos, la diferencia de precio se nota mucho en el presupuesto." },
        { v: "m", t: "Gracias, Marisol. Después de la pausa escucharemos a una directora que opina lo contrario." }
      ],
      qs: [
        { q: "¿Cuál es la postura de Marisol?", opts: ["Quiere eliminar el uniforme por completo", "Acepta el uniforme, pero critica que sea caro y se imponga sin consultar", "Cree que el uniforme acaba con la desigualdad", "Defiende a los proveedores autorizados"], a: 1 },
        { q: "Según Marisol, ¿qué pasa con las diferencias sociales cuando hay uniforme?", opts: ["Desaparecen por completo", "Aumentan de manera notable", "Solo afectan a las familias con tres hijos", "Siguen notándose en objetos como zapatos y mochilas"], a: 3 },
        { q: "¿Qué da a entender Marisol sobre el proveedor autorizado?", opts: ["Que detrás de la exclusividad hay un interés comercial", "Que ofrece la mejor calidad posible", "Que es la única opción razonable", "Que debería vender también celulares"], a: 0 }
      ] },
    { lvl: "B2", title: "Reunión de equipo: la semana de cuatro días",
      lines: [
        { v: "f", t: "Bueno, equipo, ya tenemos los resultados de la prueba piloto de la semana laboral de cuatro días aquí en Monterrey. Ricardo, ¿nos das el resumen?" },
        { v: "m", t: "Claro. En los tres meses de prueba, la productividad del área de desarrollo se mantuvo igual y las ausencias por enfermedad bajaron casi un treinta por ciento." },
        { v: "f", t: "Eso suena muy bien. ¿Y en atención al cliente?" },
        { v: "m", t: "Ahí está el problema. Los clientes esperan respuesta los cinco días, así que el equipo tuvo que hacer turnos, y varios dicen que terminaron más cansados que antes." },
        { v: "f", t: "O sea que el modelo funciona para unos y no para otros." },
        { v: "m", t: "Exacto. Mi propuesta es mantenerlo en desarrollo y, en atención al cliente, probar horarios escalonados con más personal antes de decidir." },
        { v: "f", t: "Contratar más gente tiene un costo que la dirección va a cuestionar." },
        { v: "m", t: "Lo sé, pero si perdemos a los buenos agentes por agotamiento, reemplazarlos nos saldría todavía más caro." },
        { v: "f", t: "Está bien. Prepara los números para la junta del jueves y lo presentamos juntos." }
      ],
      qs: [
        { q: "¿Qué resultado tuvo la prueba en el área de desarrollo?", opts: ["La productividad aumentó mucho", "Los clientes recibieron respuestas más rápidas", "La productividad se mantuvo y bajaron las ausencias por enfermedad", "Los empleados terminaron más cansados"], a: 2 },
        { q: "¿Qué argumento usa Ricardo para justificar contratar más personal?", opts: ["Que los clientes lo exigen por contrato", "Que perder empleados por agotamiento saldría más caro", "Que la dirección ya lo aprobó", "Que el área de desarrollo tiene poco trabajo"], a: 1 },
        { q: "¿Qué deciden al final de la reunión?", opts: ["Eliminar la semana de cuatro días", "Aplicar el modelo en toda la empresa de inmediato", "Contratar personal esa misma semana", "Presentar juntos los números en la junta del jueves"], a: 3 }
      ] },
    { lvl: "B2", title: "Reportaje: las combis de Lima",
      lines: [
        { v: "f", t: "Buenos días desde Lima. Son las seis y media y en el paradero de Ate ya hay decenas de personas esperando una combi para llegar al centro." },
        { v: "f", t: "Las combis, pequeñas camionetas privadas, mueven a millones de limeños cada día. Son rápidas y pasan a toda hora, pero también causan muchos accidentes." },
        { v: "m", t: "Yo trabajo de cobrador hace doce años. El chofer tiene que hacer muchas vueltas para pagar el alquiler del vehículo, por eso se corre. No es que queramos manejar mal." },
        { v: "f", t: "Con la nueva línea del metro, la municipalidad quiere retirar varias rutas de combis que repiten el mismo recorrido." },
        { v: "m", t: "Si nos quitan la ruta, ¿de qué vamos a vivir? Nadie nos ha ofrecido otra cosa." },
        { v: "f", t: "Los urbanistas consultados coinciden en que el sistema actual no es sostenible, pero advierten que cualquier reforma fracasará si no incluye a los trabajadores del transporte informal." },
        { v: "f", t: "Algunos proponen que los choferes se integren como empleados formales en rutas alimentadoras que lleven pasajeros hasta las estaciones del metro." },
        { v: "m", t: "Eso sí me interesaría. Con sueldo fijo ya no tendríamos que correr tanto." },
        { v: "f", t: "Desde Ate, para Radio Ciudad, informó Milagros Huamán." }
      ],
      qs: [
        { q: "Según el cobrador, ¿por qué los choferes manejan tan rápido?", opts: ["Porque deben hacer muchas vueltas para pagar el alquiler del vehículo", "Porque los pasajeros se lo piden", "Porque compiten con el metro", "Porque no conocen las reglas de tránsito"], a: 0 },
        { q: "¿Qué advierten los urbanistas?", opts: ["Que el metro no es necesario", "Que las combis son el sistema ideal", "Que hay que subir las tarifas", "Que la reforma fracasará si no incluye a los trabajadores informales"], a: 3 },
        { q: "¿Cómo reacciona el cobrador a la propuesta de las rutas alimentadoras?", opts: ["La rechaza porque perdería su ruta", "Dice que ya trabaja de esa manera", "Le interesa porque tendría un sueldo fijo", "Prefiere no opinar"], a: 2 }
      ] },
    { lvl: "B2", title: "Cocina cubana en Miami: memoria y cambio",
      lines: [
        { v: "m", t: "Estamos en la Pequeña Habana con la chef Daymara Rodríguez, cuyo restaurante cumple diez años. Daymara, algunos dicen que su cocina no es cubana de verdad. ¿Qué les responde?" },
        { v: "f", t: "Que la cocina cubana nunca fue una sola. Mi abuela cocinaba distinto en Camagüey que su hermana en La Habana. Yo crecí aquí, y mi cocina también refleja Miami." },
        { v: "m", t: "¿Por ejemplo?" },
        { v: "f", t: "Hago un picadillo con chile chipotle, porque mi cocinero principal es de Puebla y me enseñó a usarlo. Al principio algunos clientes mayores se molestaron." },
        { v: "m", t: "¿Y ahora?" },
        { v: "f", t: "Ahora es el plato que más piden. Pero ojo: no cambio por cambiar. La base sigue siendo el sofrito de mi abuela, y eso no lo toco." },
        { v: "m", t: "¿Qué opina de los restaurantes que venden una Cuba de postal, con fotos de carros antiguos y todo eso?" },
        { v: "f", t: "No los critico, cada uno tiene su público. Pero a mí me interesa más la Cuba que se cocina en las casas que la de los anuncios turísticos." },
        { v: "m", t: "Muchas gracias, Daymara, y felicidades por el aniversario." }
      ],
      qs: [
        { q: "¿Cómo responde Daymara a quienes dicen que su cocina no es auténtica?", opts: ["Reconoce que su cocina no es cubana", "Dice que solo cocina recetas de La Habana", "Afirma que la cocina cubana siempre ha sido diversa y que la suya refleja Miami", "Promete volver a las recetas originales"], a: 2 },
        { q: "¿Qué elemento de su cocina no cambia?", opts: ["El chile chipotle", "El sofrito de su abuela", "El menú del primer año", "La decoración del restaurante"], a: 1 }
      ] },
    { lvl: "B2", title: "Consejo de redacción en Bogotá",
      lines: [
        { v: "f", t: "Tenemos espacio para un solo tema principal en la portada de mañana. Andrés, tú propones lo del alcalde, ¿cierto?" },
        { v: "m", t: "Sí. El alcalde anunció que se retrasa otra vez la obra del puente de la calle 80. Es la tercera vez este año y afecta a miles de conductores." },
        { v: "f", t: "Yo prefiero el reportaje de Juliana sobre los comedores comunitarios de Ciudad Bolívar. Lleva dos meses de trabajo y tiene datos que nadie más tiene." },
        { v: "m", t: "Es un gran trabajo, pero el retraso del puente es la noticia del día. Si no la ponemos arriba, parecerá que no nos enteramos." },
        { v: "f", t: "Todos los medios van a tener lo del puente. Lo que nos diferencia es la información propia." },
        { v: "m", t: "Entiendo. ¿Y si ponemos el puente arriba y el reportaje abajo, con una foto grande?" },
        { v: "f", t: "Preferiría al revés: el reportaje como tema principal y el puente en un recuadro, con enlace a la cobertura en vivo de la web." },
        { v: "m", t: "Está bien, me convenciste. Pero entonces asegurémonos de que la web tenga lo del puente desde temprano." },
        { v: "f", t: "De acuerdo. Yo hablo con el equipo digital." }
      ],
      qs: [
        { q: "¿Por qué la editora prefiere el reportaje de Juliana?", opts: ["Porque tiene más fotos que la nota del puente", "Porque el alcalde pidió no hablar del puente", "Porque es más corto y fácil de editar", "Porque es información propia que los diferencia de otros medios"], a: 3 },
        { q: "¿Qué deciden finalmente?", opts: ["Poner el reportaje como tema principal y el puente en un recuadro", "Poner el puente arriba y el reportaje abajo con una foto grande", "Publicar solo la noticia del puente", "Dejar ambos temas para otro día"], a: 0 },
        { q: "¿Qué condición pone Andrés al aceptar?", opts: ["Que Juliana acorte su reportaje", "Que la web publique lo del puente desde temprano", "Que se entreviste al alcalde", "Que se cambie la foto de portada"], a: 1 }
      ] },
    { lvl: "B2", title: "Podcast: la ropa que nadie quiere",
      lines: [
        { v: "f", t: "Bienvenidos a Consumo Consciente. Hoy hablamos de la ropa usada que llega al norte de Chile. Me acompaña el periodista Felipe Araya, que estuvo en Alto Hospicio." },
        { v: "m", t: "Hola. Lo que vi allí es impresionante. Por el puerto de Iquique entran cada año miles de toneladas de ropa usada de Estados Unidos, Europa y Asia." },
        { v: "f", t: "Mucha gente piensa que comprar ropa de segunda mano es una buena opción ecológica." },
        { v: "m", t: "Y puede serlo. El problema es el volumen. Una parte se vende en ferias, pero la que no sirve termina tirada en el desierto, porque sacarla del país o reciclarla cuesta más." },
        { v: "f", t: "¿Quién es responsable, entonces?" },
        { v: "m", t: "Es una cadena. Las marcas producen demasiado, los consumidores compran sin pensar, y las leyes permiten importar sin controlar qué pasa con lo que sobra." },
        { v: "f", t: "Hay quienes proponen simplemente prohibir la importación." },
        { v: "m", t: "No creo que esa sea la solución. Miles de familias viven de vender ropa usada en las ferias. Sería mejor obligar a los importadores a hacerse cargo de lo que no se vende." },
        { v: "f", t: "Gracias, Felipe. Un tema para pensar antes de la próxima compra." }
      ],
      qs: [
        { q: "Según Felipe, ¿por qué gran parte de la ropa termina en el desierto?", opts: ["Porque está prohibido venderla en Chile", "Porque las ferias no aceptan ropa extranjera", "Porque sacarla del país o reciclarla cuesta más", "Porque los consumidores chilenos la tiran"], a: 2 },
        { q: "¿Qué opina Felipe sobre prohibir la importación?", opts: ["Que es la mejor solución posible", "Que ya se intentó sin éxito", "Que solo debería prohibirse la ropa de Asia", "Que no es la solución, porque muchas familias viven de esa venta"], a: 3 },
        { q: "¿Qué propone Felipe?", opts: ["Que los importadores se hagan cargo de la ropa que no se vende", "Que la gente deje de comprar ropa", "Que se cierre el puerto de Iquique", "Que las marcas vendan solo en ferias"], a: 0 }
      ] },
    { lvl: "B2", title: "El Tunco y el precio de las olas",
      lines: [
        { v: "m", t: "En los últimos años, las playas de El Salvador se han vuelto un destino famoso para el surf. Conversamos con Karla Menjívar, dueña de una escuela de surf en El Tunco." },
        { v: "f", t: "Cuando empecé, hace quince años, venían unos pocos surfistas extranjeros. Ahora llegan miles, y eso ha dado trabajo a mucha gente joven de aquí." },
        { v: "m", t: "¿Todo ha sido positivo?" },
        { v: "f", t: "No. Se están construyendo hoteles muy cerca de la playa, y algunos bloquean el paso que los pescadores usaban de toda la vida." },
        { v: "m", t: "¿Y qué pasa con el precio de los terrenos?" },
        { v: "f", t: "Ese es otro tema. Hay familias que venden su terreno porque les ofrecen mucho dinero, pero después no pueden comprar nada en la zona y terminan alquilando lejos." },
        { v: "m", t: "¿Qué cree que se debería hacer?" },
        { v: "f", t: "Que el turismo siga, pero con reglas. Que se respete el acceso público a la playa y que parte de lo que se gana vuelva a la comunidad, por ejemplo a la escuela o al centro de salud." },
        { v: "m", t: "¿Y usted cómo lo aplica en su negocio?" },
        { v: "f", t: "Todas mis instructoras son de la zona, y una vez por semana damos clases gratis a los niños del pueblo." }
      ],
      qs: [
        { q: "¿Qué efecto negativo del turismo menciona Karla?", opts: ["Que ya casi no llegan surfistas extranjeros", "Que algunos hoteles bloquean el paso de los pescadores a la playa", "Que los jóvenes del lugar no encuentran trabajo", "Que la escuela del pueblo cerró"], a: 1 },
        { q: "¿Cuál es la posición de Karla sobre el turismo?", opts: ["Quiere que se detenga por completo", "Cree que no necesita ninguna regulación", "Quiere que siga, pero con reglas y beneficios para la comunidad", "Prefiere que solo lleguen grandes hoteles"], a: 2 },
        { q: "¿Cómo aplica Karla sus ideas en su negocio?", opts: ["Vendió su terreno para construir un hotel", "Solo acepta clientes extranjeros", "Cobra precios más bajos a los surfistas locales", "Contrata instructoras locales y da clases gratis a niños"], a: 3 }
      ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  const B = root.TestBank = root.TestBank || {};
  (B.reading = B.reading || []).push(
    { lvl: 'C1', title: 'Una ciudad que bebe de su propio suelo',
      text: 'Cada vez que un funcionario anuncia una nueva obra hidráulica para la Ciudad de México, la noticia se recibe con una mezcla de alivio y escepticismo. Alivio, porque millones de habitantes de Iztapalapa siguen dependiendo de las pipas para llenar sus tinacos; escepticismo, porque la experiencia enseña que las soluciones de gran escala suelen llegar tarde, costar el doble y resolver solo una parte del problema. La capital extrae de su acuífero mucha más agua de la que se recarga de manera natural, y el resultado es visible para cualquiera que sepa mirar: edificios inclinados, banquetas quebradas, tuberías que se fracturan con el simple asentamiento del terreno. En algunas zonas el suelo desciende varios centímetros al año. Sería injusto afirmar que nada se ha hecho. Se han construido pozos de absorción, se han rehabilitado plantas de tratamiento y existen programas de captación de agua de lluvia que han beneficiado a miles de hogares. Sin embargo, estas iniciativas comparten un defecto: se presentan como logros aislados y no como piezas de una estrategia coherente. Mientras tanto, cerca de una tercera parte del agua que circula por la red se pierde en fugas antes de llegar a una llave. Reparar tuberías no genera inauguraciones vistosas ni fotografías con listón rojo, pero probablemente sea la inversión más rentable que puede hacer la ciudad. Lo que falta, en suma, no son ideas ni tecnología, sino la disposición política a apostar por obras discretas cuyos beneficios no se verán en un solo sexenio. Hasta que esa disposición exista, seguiremos celebrando cada nuevo acueducto como si fuera la salvación definitiva, mientras el suelo, literalmente, se nos sigue yendo de los pies.',
      qs: [
        { q: '¿Cuál es la postura del autor respecto a las iniciativas que ya existen?', opts: ['Las considera inútiles y mal planeadas', 'Reconoce su valor, pero critica que no formen parte de un plan integral', 'Cree que bastarían para resolver el problema si se ampliaran', 'Piensa que deberían sustituirse por un gran acueducto'], a: 1 },
        { q: 'Según el texto, ¿por qué no se prioriza la reparación de fugas?', opts: ['Porque requiere tecnología que la ciudad no tiene', 'Porque cuesta más que construir obras nuevas', 'Porque no produce actos públicos llamativos para los políticos', 'Porque los vecinos de Iztapalapa se oponen'], a: 2 },
        { q: '¿Qué sugiere la frase final sobre el suelo que «se nos sigue yendo de los pies»?', opts: ['Que el hundimiento físico de la ciudad continúa mientras se postergan las soluciones de fondo', 'Que los habitantes han perdido toda confianza en el gobierno', 'Que el nuevo acueducto provocará más hundimientos', 'Que el problema ya es completamente irreversible'], a: 0 }
      ] },
    { lvl: 'C1', title: 'El taller de los relojes detenidos',
      text: 'Cuando Julián abrió la persiana metálica del taller, el olor a aceite fino y a polvo le devolvió de golpe veinte años. Su padre había reparado relojes en esa esquina de Barranquilla desde antes de que él naciera, y ahora, tres semanas después del entierro, le tocaba decidir qué hacer con todo aquello. Sobre el mostrador esperaban una docena de sobres con nombres escritos a lápiz: relojes que los clientes habían dejado y que nunca volverían a buscar, o que quizá volverían precisamente ahora, enterados de la noticia. Julián se había ido a Bogotá a los dieciocho, convencido de que la paciencia de su padre era una forma de resignación. Le irritaba verlo inclinado durante horas sobre piezas diminutas mientras la ciudad cambiaba afuera. «Un día vas a entender que arreglar algo pequeño también es cambiar el mundo», le dijo una vez, y él respondió con una risa que todavía le pesaba. Abrió uno de los sobres al azar. Adentro había un reloj de bolsillo y una nota con la letra apretada del viejo: «Este se lo guardo a Julián, por si algún día vuelve a preguntar por el oficio». Se quedó inmóvil. Nunca le había preguntado nada; ni una sola vez, en dos décadas. Y sin embargo su padre había seguido contando con esa posibilidad, con la obstinación de quien sabe que los mecanismos, aun detenidos, no están necesariamente rotos. Esa tarde no llamó al comprador que le había ofrecido un buen precio por el local. Se sentó en el banco alto, encendió la lámpara de brazo y, con torpeza, empezó a desarmar el reloj de bolsillo, sin saber muy bien qué buscaba.',
      qs: [
        { q: '¿Qué pensaba Julián de su padre cuando era joven?', opts: ['Que era un artesano admirable pero mal pagado', 'Que su paciencia era en realidad una manera de conformarse', 'Que debía mudarse a Bogotá para conseguir más clientes', 'Que descuidaba a su familia por el trabajo'], a: 1 },
        { q: '¿Qué revela la nota encontrada en el sobre?', opts: ['Que el padre había dejado instrucciones para vender el local', 'Que el reloj había sido de Julián cuando era niño', 'Que el padre le reprochaba a Julián no haberlo visitado', 'Que el padre conservaba la esperanza de que su hijo se interesara por el oficio'], a: 3 },
        { q: '¿Qué sugiere el final del relato?', opts: ['Que Julián ya domina el oficio de su padre', 'Que Julián ha decidido definitivamente quedarse con el taller', 'Que Julián empieza, con dudas, a reconsiderar su relación con el oficio', 'Que Julián rechazó la oferta porque el precio era bajo'], a: 2 }
      ] },
    { lvl: 'C1', title: 'Cuando el glaciar da más agua de la que debería',
      text: 'Para muchos agricultores del valle del río Santa, en Áncash, los últimos años han traído una paradoja difícil de explicar: los ríos que bajan de la Cordillera Blanca llevan, en ciertas temporadas, más agua que antes. A primera vista, la noticia parecería buena. Los hidrólogos, sin embargo, la interpretan como una señal de alarma. El caudal adicional proviene del deshielo acelerado de los glaciares, que están liberando en pocas décadas reservas acumuladas durante siglos. Los investigadores hablan de un «pico de agua»: un punto a partir del cual, al reducirse la masa de hielo, el aporte de los glaciares empezará a disminuir de manera sostenida. Según varios estudios, algunas cuencas de la cordillera ya habrían superado ese punto. Para las comunidades, el problema no es solo la cantidad total de agua, sino su distribución a lo largo del año. Durante la estación seca, entre mayo y septiembre, los glaciares funcionaban como un depósito natural que garantizaba un flujo mínimo cuando las lluvias cesaban. Sin ese colchón, los cultivos que dependen del riego en los meses secos serán los primeros en resentirse. Algunas comunidades han comenzado a recuperar técnicas prehispánicas, como las amunas, canales que desvían el agua de lluvia hacia zonas donde se infiltra en el subsuelo para reaparecer meses después en manantiales. Los especialistas advierten, no obstante, que estas prácticas son un complemento valioso y no una sustitución del glaciar. También insisten en que la planificación debe incluir a las ciudades de la costa, que consumen agua de los mismos ríos y cuya demanda no deja de crecer. La paradoja, en definitiva, es que la abundancia actual podría estar encubriendo la escasez futura.',
      qs: [
        { q: '¿Por qué los hidrólogos ven con preocupación el aumento del caudal?', opts: ['Porque provoca inundaciones durante la estación seca', 'Porque indica que los glaciares se están agotando rápidamente', 'Porque el agua llega contaminada a la costa', 'Porque los agricultores la desperdician'], a: 1 },
        { q: 'Según el texto, ¿cuál era la función principal de los glaciares para las comunidades?', opts: ['Asegurar un flujo de agua durante los meses sin lluvia', 'Atraer turismo a la región', 'Aumentar las lluvias en la temporada húmeda', 'Alimentar los manantiales de las ciudades costeras'], a: 0 },
        { q: '¿Qué actitud tienen los especialistas frente a las amunas?', opts: ['Las consideran una técnica obsoleta', 'Creen que pueden reemplazar por completo el aporte de los glaciares', 'Las valoran, pero advierten que no bastan por sí solas', 'Opinan que solo deberían usarse en las ciudades de la costa'], a: 2 }
      ] },
    { lvl: 'C1', title: 'Elogio incómodo del pituto',
      text: 'En Chile, pocas palabras condensan tanta ambivalencia como «pituto». Designa ese contacto que permite conseguir una entrevista, acelerar un trámite o enterarse de una vacante antes de que se publique. Casi todos lo critican en público y casi todos, llegado el momento, lo aprovechan. Quisiera proponer una lectura menos indignada, aunque no por eso complaciente. El pituto existe porque la información circula de manera desigual. Cuando una empresa necesita contratar con rapidez, confiar en la recomendación de alguien conocido reduce la incertidumbre: el empleador sabe algo del candidato que ningún currículum le diría. En ese sentido, el pituto no es una anomalía moral, sino una respuesta racional a un mercado opaco. El problema aparece cuando se observa quién tiene acceso a esas redes. Un egresado cuyos padres trabajan en el mundo profesional hereda, junto con el apellido, una agenda de contactos; una joven que es la primera de su familia en llegar a la universidad parte con la agenda vacía. Así, un mecanismo que funciona con eficiencia en lo individual termina reproduciendo desigualdades en lo colectivo. Prohibirlo sería ingenuo y, además, imposible: nadie puede impedir que una persona recomiende a otra. Lo sensato es reducir la ventaja que otorga. Publicar todas las vacantes, usar pautas de evaluación comunes y crear programas de mentoría que presten redes a quien no las tiene son medidas modestas, pero apuntan en la dirección correcta. Condenar el pituto desde la superioridad moral resulta cómodo; entender por qué funciona es más incómodo, pero también más útil. Solo así podremos dejar de tratarlo como un vicio privado y empezar a verlo como lo que es: un síntoma.',
      qs: [
        { q: '¿Cuál es la tesis central del autor?', opts: ['El pituto debe prohibirse por ley porque es inmoral', 'El pituto es racional para cada individuo, pero reproduce la desigualdad social', 'El pituto ha desaparecido gracias a la publicación de vacantes', 'El pituto solo beneficia a las empresas, no a los candidatos'], a: 1 },
        { q: '¿Qué opina el autor de condenar el pituto desde la moral?', opts: ['Que es la única respuesta coherente', 'Que es un paso necesario antes de aplicar cualquier medida', 'Que las empresas deberían hacerlo públicamente', 'Que resulta fácil, pero poco útil'], a: 3 },
        { q: '¿Qué quiere decir el autor al llamar al pituto «un síntoma»?', opts: ['Que refleja un problema más profundo de acceso desigual a la información y a las redes', 'Que es una enfermedad social que debe erradicarse mediante prohibiciones', 'Que es una etapa pasajera del mercado laboral', 'Que perjudica sobre todo a los empleadores'], a: 0 }
      ] },
    { lvl: 'C1', title: 'Intérpretes en la sala de espera',
      text: 'En el hospital regional de Quetzaltenango, la escena solía repetirse: una mujer llegaba con su hijo enfermo, respondía con monosílabos a las preguntas del médico y salía con una receta que no terminaba de entender. El personal atribuía su silencio a la timidez o a la desconfianza. Pocas veces se consideraba la explicación más sencilla: la paciente hablaba quiché y el médico, solo español. Desde hace unos años, un programa piloto incorporó a intérpretes comunitarios en varios servicios del hospital. Los primeros resultados, según el equipo que lo coordina, son alentadores: las consultas se alargan unos minutos, pero disminuyen los regresos por complicaciones que podrían haberse evitado con una explicación clara. Aun así, sería prematuro hablar de éxito. Los intérpretes trabajan con contratos temporales, no siempre dominan la terminología médica y, en ocasiones, deben traducir conceptos que no tienen equivalente directo en el idioma del paciente. Una de ellas, Rosa Tzul, cuenta que al principio traducía palabra por palabra, hasta que comprendió que su tarea era otra: «No basta con cambiar de idioma; hay que cambiar de manera de explicar. Si digo "presión alta", nadie sabe qué es. Si explico qué le pasa a la sangre y por qué importa la sal, entonces sí». Algunos médicos reconocen que la presencia de intérpretes los ha obligado a revisar su propio lenguaje, incluso cuando atienden a pacientes hispanohablantes, porque descubrieron cuánto de lo que decían era jerga incomprensible para cualquiera. Guatemala reconoce oficialmente más de veinte idiomas mayas. Garantizar atención en todos ellos exige una inversión que el sistema de salud no ha asumido. El programa de Quetzaltenango demuestra que es posible; falta saber si habrá voluntad para que deje de ser una excepción.',
      qs: [
        { q: '¿Cómo interpretaba antes el personal el silencio de algunas pacientes?', opts: ['Como falta de comprensión del idioma', 'Como desinterés por el tratamiento', 'Como timidez o desconfianza', 'Como una costumbre cultural que debía respetarse'], a: 2 },
        { q: '¿Qué aprendió Rosa Tzul con la experiencia?', opts: ['Que interpretar implica adaptar la explicación, no solo traducir palabras', 'Que debe evitar los términos médicos en quiché', 'Que los pacientes prefieren hablar directamente con el médico', 'Que la traducción literal es la más precisa'], a: 0 },
        { q: '¿Cuál es la actitud del texto hacia el programa?', opts: ['Entusiasta: lo presenta como un éxito consolidado', 'Escéptica: duda de que haya tenido algún efecto', 'Neutral: se limita a describirlo sin valorarlo', 'Cautelosamente optimista: reconoce avances, pero señala límites y dudas sobre su continuidad'], a: 3 }
      ] },
    { lvl: 'C1', title: 'De la cantina al patrimonio',
      text: 'Durante buena parte del siglo pasado, la bachata fue en la República Dominicana una música de la que convenía no hablar en ciertos salones. Se la asociaba con los barrios pobres, con las migraciones del campo a la ciudad y con cantinas de mala fama; las emisoras más prestigiosas se negaban a programarla y la prensa la llamaba, con desdén, «música de amargue». Sus intérpretes grababan en estudios improvisados, con guitarras prestadas, y vendían sus discos en colmados, mercados y estaciones de autobús. Resulta irónico, entonces, que hoy la bachata figure en los discursos oficiales como emblema de la identidad nacional y que la UNESCO la haya reconocido como patrimonio cultural inmaterial. ¿Qué cambió? La respuesta habitual apunta a la llegada, en los años noventa, de músicos con formación académica que «pulieron» el género e incorporaron arreglos más sofisticados. Esa explicación no es falsa, pero resulta incompleta y, en cierto modo, injusta: sugiere que la bachata solo mereció respeto cuando dejó de sonar como la hacían sus creadores. Otros factores pesaron tanto o más: la diáspora dominicana en Nueva York, que la convirtió en un vínculo sentimental con la isla, y el éxito comercial en mercados extranjeros, que obligó a las élites locales a mirar con otros ojos lo que antes despreciaban. La consagración tiene, además, un costo. Al convertirse en símbolo, el género corre el riesgo de fijarse en una versión oficial y pulcra, limpia de las letras crudas y del dolor social que le dieron origen. Celebrar la bachata sin recordar por qué fue marginada es, quizá, otra forma de marginarla.',
      qs: [
        { q: '¿Qué crítica hace el autor a la explicación habitual del cambio?', opts: ['Que exagera el papel de la UNESCO', 'Que ignora el aporte de los músicos con formación académica', 'Que da a entender que el género solo fue valorado tras alejarse de sus orígenes populares', 'Que atribuye demasiada importancia a la diáspora'], a: 2 },
        { q: 'Según el texto, ¿qué papel tuvo la comunidad dominicana en Nueva York?', opts: ['Convirtió la bachata en un lazo afectivo con la isla', 'Financió los primeros estudios de grabación', 'Rechazó el género por considerarlo vulgar', 'Promovió su candidatura ante la UNESCO'], a: 0 },
        { q: '¿Qué sugiere la última oración del texto?', opts: ['Que la bachata debería volver a excluirse de la radio', 'Que una celebración que borra la historia de exclusión del género también lo empobrece', 'Que las élites siguen despreciando la bachata en privado', 'Que los bachateros actuales rechazan el reconocimiento oficial'], a: 1 }
      ] },
    { lvl: 'C1', title: 'Con quién hablas cuando hablas así',
      text: 'Durante años me avergonzó mi español. Lo aprendí en la cocina de mi abuela, en San Antonio, entre recetas, chismes del barrio y telenovelas, y por eso nunca sonó como el de los libros. Cuando viajé por primera vez a Monterrey, un primo se rió de mi «troca» y de mi «parquear», y desde entonces empecé a hablar menos, como quien esconde una cicatriz. En la escuela, por su parte, los maestros de inglés me corregían el acento con la misma insistencia. Tardé mucho en comprender que el problema no estaba en mi forma de hablar, sino en la idea de que solo existe una manera legítima de hacerlo. Hoy enseño español a adolescentes que, como yo, crecieron escuchándolo en casa. Muchos llegan convencidos de que hablan «mal» y de que lo correcto sería empezar de cero, como si fueran extranjeros. Mi primera tarea no es corregirlos, sino demostrarles que ya saben muchísimo: que distinguen registros, que entienden ironías, que cambian de idioma a mitad de frase con una precisión que cualquier lingüista admiraría. No se trata de renunciar a la norma culta. Mis estudiantes necesitan escribir una carta formal o una solicitud de beca, y sería una irresponsabilidad no enseñarles a hacerlo. Pero una cosa es ampliar su repertorio y otra muy distinta exigirles que desprecien la lengua de su familia para poder entrar en la nueva. La diferencia parece sutil, y sin embargo decide si un muchacho sigue hablando español a los treinta años o si lo abandona a los quince. Cuando un alumno me pregunta si su español «cuenta», le respondo con otra pregunta: ¿con quién hablas cuando hablas así? Casi siempre contesta lo mismo: con mi abuela. Y entonces ya no hace falta decir nada más.',
      qs: [
        { q: '¿Por qué quien escribe empezó a hablar menos español durante un tiempo?', opts: ['Porque su abuela le pidió que practicara inglés', 'Porque sus maestros le prohibieron usarlo en la escuela', 'Porque se mudó a Monterrey', 'Porque sintió que se burlaban de su manera de hablar'], a: 3 },
        { q: '¿Cuál es su postura respecto a la norma culta?', opts: ['Debe enseñarse como una ampliación, sin exigir que se rechace el español familiar', 'Es innecesaria para quienes ya hablan español en casa', 'Debe reemplazar por completo las variantes familiares', 'Es una imposición que conviene evitar en clase'], a: 0 },
        { q: '¿Qué da a entender la respuesta «con mi abuela»?', opts: ['Que los alumnos solo usan el español en situaciones poco importantes', 'Que deberían practicar más con personas jóvenes', 'Que su español tiene un valor afectivo y comunicativo real que no necesita justificación', 'Que la abuela habla un español más correcto que el de ellos'], a: 2 }
      ] },
    { lvl: 'C1', title: 'Los bosques que volvieron solos',
      text: 'Pocas historias ambientales latinoamericanas se citan tanto como la de Costa Rica. A finales de la década de 1980, el país había perdido buena parte de su cobertura forestal a causa de la expansión ganadera; hoy los bosques cubren más de la mitad de su territorio. El relato más difundido atribuye esa recuperación a una decisión visionaria: el programa de pago por servicios ambientales, que desde 1997 compensa a los propietarios que conservan o restauran bosque en sus fincas. La historia es cierta, pero, como toda historia ejemplar, simplifica. Diversos investigadores señalan que la recuperación ya había comenzado antes del programa, impulsada en parte por la caída de los precios internacionales de la carne, que volvió poco rentable mantener potreros en terrenos de ladera. Muchos campesinos no decidieron reforestar: simplemente dejaron de cortar, y el bosque regresó por sí solo. El programa, en ese sentido, habría consolidado una tendencia más que creado un cambio. Tampoco está claro a quién ha beneficiado más. Los estudios indican que una proporción importante de los pagos se ha concentrado en propietarios medianos y grandes, con títulos de propiedad en regla, mientras que pequeños productores e indígenas enfrentaron durante años obstáculos burocráticos para participar. Nada de esto invalida el mérito costarricense. Sostener una política ambiental durante casi tres décadas, financiada en parte con un impuesto a los combustibles, es algo que pocos países de la región han logrado. Pero quienes pretenden copiar el modelo harían bien en estudiar sus condiciones concretas antes de adoptar la versión de folleto turístico. Un programa exitoso en un contexto puede fracasar en otro si se ignoran las fuerzas económicas que, sin que nadie las planeara, hicieron buena parte del trabajo.',
      qs: [
        { q: 'Según el texto, ¿qué papel tuvo probablemente el programa de pagos?', opts: ['Fue la causa única de la recuperación forestal', 'Frenó la recuperación al favorecer la ganadería', 'No tuvo ningún efecto medible', 'Reforzó una recuperación que ya estaba en marcha'], a: 3 },
        { q: '¿Qué se critica sobre la distribución de los pagos?', opts: ['Que se destinaron sobre todo a empresas extranjeras', 'Que a los pequeños productores e indígenas les costó más acceder a ellos', 'Que se financiaron con fondos de la ganadería', 'Que favorecieron a quienes seguían cortando bosque'], a: 1 },
        { q: '¿Qué actitud adopta el autor hacia el modelo costarricense?', opts: ['Lo reconoce como un logro, pero advierte contra imitarlo sin entender su contexto', 'Lo considera un simple fraude publicitario', 'Recomienda copiarlo tal cual en otros países', 'Cree que debería eliminarse el impuesto a los combustibles'], a: 0 }
      ] }
  );
  (B.listening = B.listening || []).push(
    { lvl: 'C1', title: 'Mesa de debate: menos horas, ¿más productividad?',
      lines: [
        { v: 'f', t: 'Buenas tardes desde Guadalajara. Hoy debatimos la reducción de la jornada laboral con el economista Andrés Ochoa y con Lucía Ibarra, dueña de una imprenta con quince empleados.' },
        { v: 'm', t: 'Gracias por la invitación. La evidencia internacional indica que, cuando se reducen las horas, la productividad por hora suele subir. El agotamiento también tiene un costo.' },
        { v: 'f', t: 'Yo no discuto los estudios, Andrés. Pero casi todos se hicieron en empresas grandes, de oficinas. En una imprenta, si la máquina se detiene, no hay productividad por hora que valga.' },
        { v: 'm', t: 'Es justo lo que señala Lucía. Por eso propongo una transición gradual, de varios años, con apoyos fiscales para las empresas pequeñas.' },
        { v: 'f', t: 'Los apoyos suenan muy bien en el papel. En la práctica, los trámites son tan complicados que muchos ni siquiera los solicitamos. Perdemos más tiempo del que ganamos.' },
        { v: 'm', t: 'Entonces el problema no es la reforma en sí, sino cómo se administra. Y eso tiene solución.' },
        { v: 'f', t: 'Puede ser. Y conste que no estoy en contra: mis trabajadores merecen descansar. Lo que pido es que quienes diseñan la ley pasen una semana en un taller como el mío.' },
        { v: 'm', t: 'Acepto la invitación, si me la hace formalmente. Aunque le advierto que con la guillotina de papel no soy de fiar.' },
        { v: 'f', t: 'Trato hecho. Lo pongo a doblar folletos, que es más seguro.' }
      ],
      qs: [
        { q: '¿Cuál es la postura de Lucía Ibarra sobre la reducción de la jornada?', opts: ['Se opone totalmente porque arruinaría su negocio', 'La apoya en principio, pero duda de que se haya pensado en las empresas pequeñas', 'Cree que solo debería aplicarse a las oficinas', 'La apoya sin reservas gracias a los apoyos fiscales'], a: 1 },
        { q: '¿Qué critica Lucía de los apoyos fiscales?', opts: ['Que son demasiado pequeños', 'Que solo benefician a las empresas grandes', 'Que los trámites para obtenerlos son excesivamente complicados', 'Que llegarán demasiado tarde'], a: 2 },
        { q: '¿Cómo termina la conversación?', opts: ['Con un intercambio cordial y con humor', 'Con un tono tenso y sin ningún acuerdo', 'Con el economista retirando su propuesta', 'Con la empresaria exigiendo que se cancele la reforma'], a: 0 }
      ] },
    { lvl: 'C1', title: 'Clase abierta: el verdadero origen de El Dorado',
      lines: [
        { v: 'm', t: 'Buenos días. Hoy quiero desmontar una idea que casi todos traemos del colegio: que El Dorado era una ciudad de oro escondida en la selva.' },
        { v: 'm', t: 'En su origen, la expresión no se refería a un lugar, sino a una persona: el cacique muisca que, según las crónicas, se cubría de polvo de oro en una ceremonia en la laguna de Guatavita.' },
        { v: 'm', t: 'Ojo, digo «según las crónicas» porque esos relatos los escribieron españoles décadas después, y muchos se basaban en testimonios de segunda o tercera mano.' },
        { v: 'm', t: 'Lo interesante es cómo un ritual religioso se transformó en un mito geográfico. Cada expedición que fracasaba desplazaba la ciudad imaginaria un poco más lejos.' },
        { v: 'm', t: 'Es decir, el fracaso no desmentía el mito; al contrario, lo alimentaba. Si no estaba aquí, tenía que estar más allá.' },
        { v: 'f', t: 'Profesor, ¿entonces la ceremonia de Guatavita nunca existió?' },
        { v: 'm', t: 'Buena pregunta. Yo no diría eso. La balsa muisca de oro hallada en 1969 muestra una escena muy parecida. Lo que pongo en duda son los detalles y, sobre todo, las exageraciones.' },
        { v: 'm', t: 'Para los muiscas, el oro no era riqueza en el sentido europeo. Era un material sagrado, una ofrenda. El malentendido empieza justamente ahí.' },
        { v: 'm', t: 'Para la próxima clase, lean el capítulo sobre orfebrería y piensen en otros mitos que hayan sobrevivido gracias a sus propios fracasos.' }
      ],
      qs: [
        { q: 'Según el profesor, ¿a qué se refería originalmente «El Dorado»?', opts: ['A una ciudad escondida en la selva', 'A un cacique que se cubría de oro en un ritual', 'A una mina descubierta por los españoles', 'A la laguna de Guatavita'], a: 1 },
        { q: '¿Qué actitud tiene el profesor hacia las crónicas españolas?', opts: ['Las considera totalmente falsas', 'Las acepta como una fuente exacta', 'Las usa con cautela porque muchas se basaron en testimonios indirectos', 'Cree que fueron escritas por los propios muiscas'], a: 2 },
        { q: '¿Qué quiere decir el profesor con que el fracaso «alimentaba» el mito?', opts: ['Que cada expedición fallida hacía pensar que la ciudad estaba más lejos, no que no existía', 'Que los fracasos enriquecían a los exploradores', 'Que los muiscas engañaban deliberadamente a los españoles', 'Que las expediciones encontraban cada vez más oro'], a: 0 }
      ] },
    { lvl: 'C1', title: 'Entrevista: la cocina peruana más allá de la fama',
      lines: [
        { v: 'f', t: 'Chef Huamán, la cocina peruana vive un momento de enorme prestigio internacional. ¿Usted lo celebra sin reservas?' },
        { v: 'm', t: 'Lo celebro, claro. Sería absurdo quejarme; gracias a ese prestigio tengo el restaurante lleno. Pero «sin reservas» es mucho decir.' },
        { v: 'f', t: '¿Qué reservas tiene?' },
        { v: 'm', t: 'Que a veces celebramos el plato y olvidamos a quien cultiva los ingredientes. Un turista paga por un menú lo que un productor de papa nativa gana en un mes.' },
        { v: 'f', t: 'Algunos dirían que los restaurantes han creado demanda para productos que antes nadie compraba.' },
        { v: 'm', t: 'Es cierto, y no lo niego. Pero la demanda sin precios justos solo cambia la forma de la desigualdad. El agricultor vende más, pero sigue decidiendo muy poco.' },
        { v: 'f', t: '¿Y qué hace usted en su propio restaurante?' },
        { v: 'm', t: 'Compramos directamente a cuatro comunidades de Huancavelica, con precios pactados por un año. No es heroico; es lo mínimo. Y todavía me equivoco bastante.' },
        { v: 'f', t: 'Suena muy modesto para alguien con tantos premios.' },
        { v: 'm', t: 'Los premios se los dan a un cocinero. La comida la hace mucha gente que nunca sube al escenario. Si olvido eso, dejo de ser buen cocinero.' }
      ],
      qs: [
        { q: '¿Cuál es la actitud del chef ante el prestigio de la cocina peruana?', opts: ['Lo rechaza porque solo beneficia a los turistas', 'Le resulta indiferente', 'Lo considera inmerecido', 'Lo celebra, pero con reservas sobre la situación de los productores'], a: 3 },
        { q: '¿Qué reconoce el chef cuando la entrevistadora menciona la demanda?', opts: ['Que los restaurantes no han cambiado nada', 'Que la demanda ya resolvió la desigualdad', 'Que es verdad que la demanda aumentó, aunque eso no basta', 'Que los agricultores prefieren vender en los mercados'], a: 2 },
        { q: '¿Qué transmite su última respuesta?', opts: ['Que el mérito de su comida es compartido con muchas personas', 'Que los premios ya no le interesan porque tiene demasiados', 'Que planea retirarse pronto de la cocina', 'Que los jurados suelen equivocarse'], a: 0 }
      ] },
    { lvl: 'C1', title: 'Podcast: vivir sobre la falla',
      lines: [
        { v: 'm', t: 'En este episodio conversamos con la sismóloga Carolina Vergara, de Valparaíso. Carolina, ¿está Chile preparado para el próximo gran terremoto?' },
        { v: 'f', t: 'Depende de qué entendamos por preparado. Nuestras normas de construcción están entre las más exigentes del mundo, y eso ha salvado miles de vidas.' },
        { v: 'f', t: 'Pero un terremoto no es solo la sacudida. Después vienen los cortes de luz, de agua, de comunicaciones. Ahí nuestra preparación es mucho más desigual.' },
        { v: 'm', t: '¿Desigual en qué sentido?' },
        { v: 'f', t: 'Un edificio nuevo en el centro puede resistir perfectamente, mientras una población en los cerros queda aislada dos o tres días porque se cortó el único camino.' },
        { v: 'm', t: 'Hay quienes dicen que los chilenos, de tanto vivir temblores, nos hemos vuelto demasiado confiados.' },
        { v: 'f', t: 'Algo de eso hay. La experiencia ayuda, pero también genera una falsa seguridad. Mucha gente cree que si su casa aguantó el último, aguantará cualquiera.' },
        { v: 'f', t: 'Y no todos los terremotos son iguales. Uno con epicentro en el mar puede generar un tsunami, y ahí los minutos cuentan más que la resistencia del edificio.' },
        { v: 'm', t: 'Si tuviera que darle un solo consejo a quienes nos escuchan, ¿cuál sería?' },
        { v: 'f', t: 'Que conozcan su ruta de evacuación y la practiquen con su familia. Suena básico, pero le aseguro que la mayoría nunca lo ha hecho.' }
      ],
      qs: [
        { q: 'Según la sismóloga, ¿en qué aspecto está Chile mejor preparado?', opts: ['En la resistencia de sus construcciones', 'En la respuesta a los cortes de servicios', 'En la conexión de los cerros con el centro', 'En la educación sobre tsunamis'], a: 0 },
        { q: '¿Qué opina de la experiencia acumulada de los chilenos con los sismos?', opts: ['Que es la principal garantía de seguridad', 'Que es útil, pero puede hacer que la gente subestime el riesgo', 'Que no sirve absolutamente para nada', 'Que hace innecesarios los simulacros'], a: 1 },
        { q: '¿Qué da a entender con «la mayoría nunca lo ha hecho»?', opts: ['Que las rutas de evacuación no existen', 'Que el consejo es demasiado complicado de seguir', 'Que incluso las medidas más simples se descuidan', 'Que la gente ya no cree en los tsunamis'], a: 2 }
      ] },
    { lvl: 'C1', title: 'La casa de Cayey',
      lines: [
        { v: 'f', t: 'Javier, el corredor llamó otra vez. Dice que la oferta por la casa de Cayey sigue en pie, pero solo hasta el viernes.' },
        { v: 'm', t: 'Ya sé. Y con el techo como quedó después del huracán, no creo que aparezca otra mejor. Racionalmente, hay que vender.' },
        { v: 'f', t: 'Dijiste «racionalmente». Eso quiere decir que hay otra parte de ti que no está de acuerdo.' },
        { v: 'm', t: 'Bueno, sí. Pero esa parte no paga las reparaciones. Yo vivo en Orlando, tú en San Juan. ¿Quién la va a cuidar?' },
        { v: 'f', t: 'Nadie te pide que la cuides tú. He pensado en alquilarla a alguien del pueblo e irla arreglando poco a poco con la renta.' },
        { v: 'm', t: 'Marisol, eso suena lindo, pero la última vez que intentamos algo así terminaste pagando tú casi todo y luego no me hablaste en tres meses.' },
        { v: 'f', t: 'Eso fue distinto. Y además, tenías razón: debí decírtelo antes en vez de guardármelo.' },
        { v: 'm', t: 'Mira, hagamos algo. Le pido al corredor una semana más. Si en ese tiempo me muestras números reales, no ilusiones, lo consideramos en serio.' },
        { v: 'f', t: '¿Números reales? Está bien. Pero si los números cuadran, no quiero volver a escuchar la palabra «racionalmente».' },
        { v: 'm', t: 'Trato. Aunque sospecho que la vas a escuchar igual.' }
      ],
      qs: [
        { q: '¿Qué revela Javier al decir que «racionalmente» hay que vender?', opts: ['Que está completamente seguro de la decisión', 'Que siente apego por la casa, aunque piense que vender es lo sensato', 'Que quiere quedarse con todo el dinero', 'Que ya firmó la venta'], a: 1 },
        { q: '¿Por qué desconfía Javier del plan de su hermana?', opts: ['Porque un proyecto compartido anterior les causó problemas económicos y personales', 'Porque la casa no tiene compradores', 'Porque no conoce a nadie del pueblo', 'Porque él prefiere mudarse a Cayey'], a: 0 },
        { q: '¿Qué acuerdan finalmente?', opts: ['Vender la casa el viernes', 'Alquilar la casa de inmediato', 'Pedir más tiempo y evaluar un plan con cifras concretas', 'Que Marisol le compre su parte a Javier'], a: 2 }
      ] },
    { lvl: 'C1', title: 'Charla: el turismo y las especies que llegan a Galápagos',
      lines: [
        { v: 'f', t: 'Cuando me preguntan si el turismo daña Galápagos, respondo que la pregunta está mal planteada. El turismo también financia buena parte de la conservación.' },
        { v: 'f', t: 'El problema no es la presencia de visitantes, sino el modelo. En los últimos años ha crecido mucho el turismo en tierra, con hoteles en los pueblos y excursiones diarias.' },
        { v: 'f', t: 'Eso significa más construcción, más consumo de agua, más vuelos y más carga que llega del continente. Y con la carga llegan especies invasoras.' },
        { v: 'f', t: 'Los insectos y las semillas que viajan en un contenedor de frutas pueden causar más daño que mil turistas caminando por un sendero bien controlado.' },
        { v: 'm', t: 'Doctora, yo tengo un pequeño hotel en Puerto Ayora. ¿Me está diciendo que debería cerrar para que vuelvan solo los cruceros de lujo?' },
        { v: 'f', t: 'No, y le agradezco la pregunta porque me permite aclarar. Los cruceros tienen sus propios impactos y, además, concentran las ganancias en pocas empresas.' },
        { v: 'f', t: 'El turismo en tierra reparte mejor el ingreso entre la población local. Lo que digo es que su crecimiento necesita límites y controles más estrictos sobre lo que entra.' },
        { v: 'm', t: 'Entonces, ¿su propuesta es limitar el número de visitantes?' },
        { v: 'f', t: 'Es parte, pero no basta. Hay que controlar la bioseguridad de la carga, y eso nos involucra a todos, también a los residentes que traemos cosas del continente.' }
      ],
      qs: [
        { q: 'Según la bióloga, ¿cuál es uno de los mayores riesgos para las islas?', opts: ['Los turistas que caminan por los senderos', 'La desaparición de los cruceros de lujo', 'La disminución del número de visitantes', 'La llegada de especies invasoras con la carga del continente'], a: 3 },
        { q: '¿Qué aclara la bióloga ante la pregunta del hotelero?', opts: ['Que los hoteles pequeños deben cerrar', 'Que prefiere el modelo de los cruceros', 'Que no propone eliminar el turismo en tierra, sino regularlo mejor', 'Que el turismo no tiene ningún impacto'], a: 2 },
        { q: '¿Qué implica su última intervención?', opts: ['Que la responsabilidad recae solo en los turistas', 'Que los residentes, incluida ella, también forman parte del problema', 'Que el gobierno ya controla bien la carga', 'Que limitar los visitantes es innecesario'], a: 1 }
      ] },
    { lvl: 'C1', title: 'Radio comunitaria: las tandas de Houston',
      lines: [
        { v: 'm', t: 'Hoy hablamos de las tandas, esos círculos de ahorro tan comunes en nuestras comunidades. Nos acompaña la investigadora Patricia Salgado, de Houston.' },
        { v: 'f', t: 'Gracias. Para quien no las conozca: un grupo de personas aporta cada semana una cantidad fija y, por turnos, cada una recibe el total.' },
        { v: 'm', t: 'Muchos asesores financieros dicen que es una práctica arriesgada, que lo sensato es usar un banco.' },
        { v: 'f', t: 'Tienen algo de razón: si alguien deja de pagar, no hay seguro que responda. Pero esa crítica suele olvidar por qué la gente recurre a las tandas.' },
        { v: 'f', t: 'Para alguien sin historial de crédito, o que desconfía de los bancos por malas experiencias, la tanda es un préstamo sin intereses basado en la confianza.' },
        { v: 'm', t: '¿Y la confianza no falla?' },
        { v: 'f', t: 'A veces sí. Pero en mi estudio encontré muy pocos incumplimientos. La presión social funciona: nadie quiere quedar mal con su comadre ni con su iglesia.' },
        { v: 'f', t: 'Lo que me parece más interesante es que algunas organizaciones ya registran los pagos de las tandas para que cuenten en el historial de crédito.' },
        { v: 'm', t: 'O sea, en lugar de reemplazar la tanda, la aprovechan.' },
        { v: 'f', t: 'Exacto. Es reconocer que la comunidad ya había inventado una solución y darle el respaldo que le faltaba.' }
      ],
      qs: [
        { q: '¿Qué actitud tiene la investigadora ante la crítica de los asesores financieros?', opts: ['La rechaza por completo', 'Le concede algo de razón, pero cree que ignora las necesidades de los participantes', 'La acepta sin matices', 'Dice que los asesores nunca han estudiado las tandas'], a: 1 },
        { q: 'Según su estudio, ¿por qué hay pocos incumplimientos?', opts: ['Porque un seguro cubre las pérdidas', 'Porque los bancos supervisan los pagos', 'Porque la presión social del grupo motiva a cumplir', 'Porque las cantidades son muy pequeñas'], a: 2 },
        { q: '¿Qué valora la investigadora de las nuevas iniciativas?', opts: ['Que aprovechan una práctica comunitaria en lugar de sustituirla', 'Que eliminan la necesidad de confiar en los demás', 'Que convencen a la gente de abandonar las tandas', 'Que cobran intereses más bajos que los bancos'], a: 0 }
      ] },
    { lvl: 'C1', title: 'Café de altura, relevo incierto',
      lines: [
        { v: 'm', t: 'Estamos en Santa Ana, El Salvador, con Daniela Menjívar, que a los veintiséis años decidió hacerse cargo de la finca cafetalera de su familia.' },
        { v: 'm', t: 'Daniela, la mayoría de los jóvenes de la zona se va a la ciudad o al extranjero. ¿Por qué usted se quedó?' },
        { v: 'f', t: 'Le confieso que no fue una decisión romántica. Estudié administración y me fui a trabajar a San Salvador. Volví cuando mi papá se enfermó, pensando que sería por unos meses.' },
        { v: 'f', t: 'Lo que me hizo quedarme fue descubrir que la finca no era rentable por cómo se vendía el café, no por el café en sí.' },
        { v: 'm', t: '¿A qué se refiere?' },
        { v: 'f', t: 'Mi papá vendía todo el grano a un intermediario, al precio que le ofrecieran. Ahora separamos los mejores lotes y los vendemos directamente a tostadores en el extranjero.' },
        { v: 'm', t: '¿Y eso ha cambiado los números?' },
        { v: 'f', t: 'Bastante, aunque no tanto como dicen las revistas. El precio mejora, pero también suben los costos: certificaciones, análisis de calidad, envíos. No es magia.' },
        { v: 'm', t: '¿Qué les diría a otros jóvenes que están pensando en irse?' },
        { v: 'f', t: 'No les diría que se queden; cada quien conoce su situación. Les diría que, antes de dar por perdida la finca de su familia, revisen cómo se está vendiendo lo que producen.' }
      ],
      qs: [
        { q: '¿Por qué regresó Daniela a la finca?', opts: ['Porque siempre soñó con cultivar café', 'Porque perdió su trabajo en San Salvador', 'Porque la enfermedad de su padre la hizo volver, en principio por poco tiempo', 'Porque un tostador extranjero le ofreció un contrato'], a: 2 },
        { q: '¿Qué opina Daniela de lo que dicen las revistas sobre la venta directa?', opts: ['Que exageran sus beneficios', 'Que son totalmente exactas', 'Que subestiman sus ventajas', 'Que no conocen el café salvadoreño'], a: 0 },
        { q: '¿Cuál es su mensaje para otros jóvenes?', opts: ['Que deben quedarse en el campo a toda costa', 'Que irse al extranjero es siempre un error', 'Que estudien administración como ella', 'Que antes de abandonar la finca analicen cómo se comercializa su producción'], a: 3 }
      ] }
  );
})(typeof window !== 'undefined' ? window : globalThis);

