/**
 * Base de Datos Institucional - Agustinos Bolivia (Vicariato de Bolivia - O.S.A.)
 */
const AGUSTINOS_DATA = {
  quotes: [
    {
      text: "Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.",
      source: "San Agustín — Confesiones, I, 1"
    },
    {
      text: "La medida del amor es amar sin medida.",
      source: "San Agustín"
    },
    {
      text: "Vuelve a ti mismo; en el hombre interior habita la verdad.",
      source: "San Agustín — De vera religione, 39, 72"
    },
    {
      text: "Ante todo, vivid unánimes en la casa, teniendo una sola alma y un solo corazón orientados hacia Dios.",
      source: "Regla de San Agustín, I, 2"
    },
    {
      text: "Canta y camina: no te desvíes, no retrocedas, no te detengas.",
      source: "San Agustín — Sermón 256"
    }
  ],

  communities: [
    {
      id: "cbba-colegio",
      name: "Comunidad y Colegio San Agustín",
      shortName: "Colegio San Agustín (Cochabamba)",
      city: "Cochabamba",
      dept: "cochabamba",
      role: "Educación y Vida Comunitaria",
      address: "Av. Ramón Rivero y Pantaleón Dalence, Cochabamba",
      phone: "+591 63432620",
      email: "info@sanagustin.edu.bo",
      schedule: "Misas: Domingos 8:30 y 19:00",
      description: "Fundado en 1954 por los frailes agustinos. Referente educativo nacional de excelencia integral y formación en valores cristianos agustinianos.",
      image: "comunidad-colegio-cochabamba.jpg"
    },
    {
      id: "cbba-teologado",
      name: "Teologado Latinoamericano Fray Antonio de la Calancha",
      shortName: "Teologado Fray Antonio (Cochabamba)",
      city: "Cochabamba (Tupuraya)",
      dept: "cochabamba",
      role: "Casa de Formación Superior y Teología",
      address: "Zona Tupuraya, Cochabamba",
      phone: "+591 63432620",
      email: "teologado@agustinosbolivia.org",
      schedule: "Oración comunitaria y Laudes diarias: 06:45",
      description: "Centro de formación teológica y discernimiento para jóvenes frailes agustinos de Bolivia y países del Cono Sur.",
      image: "comunidad-teologado-tupuraya.jpg"
    },
    {
      id: "lpz-san-nicolas",
      name: "Convento San Nicolás de Tolentino",
      shortName: "Convento San Nicolás (La Paz)",
      city: "La Paz",
      dept: "la-paz",
      role: "Sede del Vicariato y Casa de Acogida",
      address: "Calle Mercado y Ayacucho, Casco Urbano Central, La Paz",
      phone: "+591 63432620",
      email: "vicariato@agustinosbolivia.org",
      schedule: "Misas: Martes a Sábados 12:00, Domingos 10:00 y 18:30",
      description: "Sede central de animación pastoral agustiniana en La Paz, vinculada a la histórica devoción a San Nicolás de Tolentino.",
      image: "comunidad-san-nicolas-la-paz.jpg"
    },
    {
      id: "lpz-vander-vloodt",
      name: "Casa de Formación P. Tomás Van der Vloodt",
      shortName: "Casa Tomás Van der Vloodt (La Paz)",
      city: "La Paz",
      dept: "la-paz",
      role: "Pastoral Vocacional y Pre-noviciado",
      address: "Zona Sur, La Paz",
      phone: "+591 63432620",
      email: "vocaciones@agustinosbolivia.org",
      schedule: "Encuentros de discernimiento primer fin de semana de cada mes",
      description: "Espacio fraterno para jóvenes bolivianos en etapa de discernimiento vocacional para la vida consagrada agustiniana.",
      image: "comunidad-casa-formacion-la-paz.jpg"
    },
    {
      id: "yungas-chirca",
      name: "Misión Histórica de Chirca y Sud Yungas",
      shortName: "Misión de Yungas (Chirca)",
      city: "Chirca / Chulumani (Yungas)",
      dept: "yungas",
      role: "Pastoral Misionera Rural y Comunitaria",
      address: "Parroquia Nuestra Señora de la Asunción, Chirca",
      phone: "+591 63432620",
      email: "misiones@agustinosbolivia.org",
      schedule: "Celebraciones dominicales en comunidades rurales",
      description: "Cuna de la presencia contemporánea agustiniana en Bolivia desde hace más de 90 años, atendiendo comunidades campesinas e interculturales.",
      image: "comunidad-chirca-yungas.jpg"
    },
    {
      id: "scz-pastoral",
      name: "Pastoral Agustiniana del Oriente",
      shortName: "Pastoral Santa Cruz",
      city: "Santa Cruz de la Sierra",
      dept: "santa-cruz",
      role: "Pastoral Juvenil y Universitaria",
      address: "Zona Norte, Santa Cruz",
      phone: "+591 63432620",
      email: "santacruz@agustinosbolivia.org",
      schedule: "Grupos juveniles: Sábados 16:30",
      description: "Acompañamiento a jóvenes universitarios y familias inspirados en la búsqueda de la verdad y el carisma de San Agustín.",
      image: "comunidad-santa-cruz.jpg"
    }
  ],

  saints: [
    {
      id: "san-agustin",
      name: "San Agustín de Hipona",
      title: "Padre y Doctor de la Iglesia, Fundador espiritual",
      feast: "28 de agosto",
      bio: "Nacido en Tagaste (África) en 354. Tras una intensa búsqueda de la verdad, se convirtió y fue obispo de Hipona. Su carisma de interioridad, amistad y comunión sigue inspirando al mundo entero.",
      page: "pages/san-agustin.html",
      quote: "Tarde te amé, hermosura tan antigua y tan nueva, tarde te amé."
    },
    {
      id: "santa-monica",
      name: "Santa Mónica",
      title: "Madre de San Agustín, Modelo de perseverancia",
      feast: "27 de agosto",
      bio: "Madre ejemplar cuya incansable oración y lágrimas consiguieron la conversión de su hijo Agustín. Es protectora de las madres cristianas y patrona de la paciencia orante.",
      quote: "Una sola cosa os pido: que dondequiera que estéis os acordéis de mí ante el altar del Señor."
    },
    {
      id: "san-nicolas-tolentino",
      name: "San Nicolás de Tolentino",
      title: "Primer santo de la Orden de San Agustín canonizado",
      feast: "10 de septiembre",
      bio: "Fraile agustino distinguido por su cercanía a los enfermos, los pobres y las almas del purgatorio. Su pan bendito es signo de caridad viva en las comunidades bolivianas.",
      quote: "Quien da al necesitado con alegría, siembra para la vida eterna."
    },
    {
      id: "santa-rita",
      name: "Santa Rita de Casia",
      title: "Abogada de las causas imposibles",
      feast: "22 de mayo",
      bio: "Monja agustina italiana que vivió el perdón heroico y la caridad profunda. Portó en su frente una espina de la Pasión de Cristo durante 15 años.",
      quote: "Nada hay imposible para quien cree y ama a Cristo crucificado."
    },
    {
      id: "fray-antonio-calancha",
      name: "Fray Antonio de la Calancha",
      title: "Cronista insigne de Charcas y Bolivia",
      feast: "Memoria Histórica",
      bio: "Nacido en Chuquisaca (Sucre) en 1584, tomó el hábito agustino a los 14 años. Doctor en Teología, predicador y prior, escribió la «Corónica moralizada», obra clave para conocer la historia de los Andes. Murió en Lima en 1654. El Teologado de Cochabamba honra su nombre.",
      quote: "La historia y la verdad son el testimonio sagrado de las obras de Dios en estas tierras."
    },
    {
      id: "san-ezequiel-moreno",
      name: "San Ezequiel Moreno",
      title: "Obispo misionero y patrono de los enfermos de cáncer",
      feast: "19 de agosto",
      bio: "Religioso agustino que entregó su vida a las misiones en América con ardiente ardor apostólico y entrañable amor al Sagrado Corazón de Jesús.",
      quote: "Solo Dios basta; cumplir su voluntad es nuestro único descanso."
    },
    {
      id: "san-fulgencio",
      name: "San Fulgencio de Ruspe",
      title: "Obispo y discípulo del pensamiento de San Agustín",
      feast: "3 de enero",
      bio: "Nacido en el norte de África hacia el año 468, dejó una carrera acomodada para hacerse monje. Fue obispo de Ruspe, en la actual Túnez, y sufrió destierro en Cerdeña por defender la fe católica ante los reyes arrianos. Murió en 533."
    },
    {
      id: "beato-esteban-bellesini",
      name: "Beato Esteban Bellesini",
      title: "Párroco y educador",
      feast: "3 de febrero",
      bio: "Nació en Trento en 1774 y profesó como agustino en 1794. Se dedicó a la educación de los niños y, después, a la parroquia de Genazzano, junto al santuario de la Madre del Buen Consejo. Murió en 1840 tras accidentarse cuando acudía a atender a un enfermo."
    },
    {
      id: "beato-anselmo-polanco",
      name: "Beato Anselmo Polanco",
      title: "Obispo de Teruel y mártir",
      feast: "7 de febrero",
      bio: "Agustino nacido en Palencia, España, en 1881. Fue provincial y, desde 1935, obispo de Teruel. Durante la guerra civil no quiso abandonar a su pueblo. Fue apresado en 1938 y fusilado el 7 de febrero de 1939. Juan Pablo II lo beatificó en 1995."
    },
    {
      id: "beata-elena-udine",
      name: "Beata Elena Valentini de Údine",
      title: "Madre de familia y agustina seglar",
      feast: "23 de abril",
      bio: "Vivió en Údine, Italia, en el siglo XV. Al enviudar ingresó en la rama seglar agustiniana y dedicó el resto de su vida a la oración, la penitencia y el servicio a los pobres. Murió en 1458."
    },
    {
      id: "santos-alipio-posidio",
      name: "Santos Alipio y Posidio",
      title: "Amigos de San Agustín y obispos",
      feast: "16 de mayo",
      bio: "Alipio, amigo de juventud de Agustín, se bautizó con él en 387 y fue obispo de Tagaste. Posidio vivió en el monasterio de Hipona, fue obispo de Calama, acompañó a Agustín en su muerte y escribió su primera biografía."
    },
    {
      id: "beato-santiago-viterbo",
      name: "Beato Santiago de Viterbo",
      title: "Teólogo y arzobispo de Nápoles",
      feast: "4 de junio",
      bio: "Agustino italiano del siglo XIII. Enseñó Teología en la Universidad de París y escribió sobre la Iglesia y su gobierno. Fue arzobispo de Benevento y de Nápoles, donde murió a comienzos del siglo XIV."
    },
    {
      id: "san-juan-sahagun",
      name: "San Juan de Sahagún",
      title: "Predicador y pacificador de Salamanca",
      feast: "12 de junio",
      bio: "Nació en Sahagún, España, hacia 1430. Tomó el hábito agustino en Salamanca en 1463 y se hizo querer por su predicación valiente y por reconciliar a los bandos enfrentados de la ciudad. Murió allí el 11 de junio de 1479."
    },
    {
      id: "santa-clara-montefalco",
      name: "Santa Clara de Montefalco",
      title: "Contemplativa de la cruz",
      feast: "17 de agosto",
      bio: "Nació en Montefalco, Italia, en 1268 y tomó el nombre de Clara de la Cruz. Vivió en el monasterio una intensa oración centrada en la Pasión de Cristo. Murió el 17 de agosto de 1308."
    },
    {
      id: "san-alonso-orozco",
      name: "San Alonso de Orozco",
      title: "Predicador y escritor espiritual",
      feast: "19 de septiembre",
      bio: "Nació en Oropesa, España, en 1500. Profesó como agustino en 1523 en manos de santo Tomás de Villanueva. Fue predicador real desde 1554 y, aun así, vivió con sencillez y cercanía a los pobres de Madrid, donde murió en 1591. Juan Pablo II lo canonizó en 2002."
    },
    {
      id: "santo-tomas-villanueva",
      name: "Santo Tomás de Villanueva",
      title: "Arzobispo de Valencia y titular de nuestro Vicariato",
      feast: "10 de octubre",
      bio: "Nació en Fuenllana, España, en 1486 y profesó como agustino en Salamanca en 1517. Fue prior, provincial y, desde 1544, arzobispo de Valencia. Reformó la vida de su diócesis, fundó un colegio para formar sacerdotes y repartió sus bienes entre los pobres. Murió en 1555."
    },
    {
      id: "santa-magdalena-nagasaki",
      name: "Santa Magdalena de Nagasaki",
      title: "Laica agustina y mártir",
      feast: "20 de octubre",
      bio: "Joven japonesa, hija de mártires cristianos. En 1625 ingresó en la Tercera Orden agustiniana y ayudó a los misioneros como catequista e intérprete. Murió mártir en 1634. Juan Pablo II la canonizó en 1987."
    },
    {
      id: "san-juan-stone",
      name: "San Juan Stone",
      title: "Mártir de la fidelidad a la Iglesia",
      feast: "25 de octubre",
      bio: "Fraile agustino del convento de Canterbury, en Inglaterra. En 1538 se negó a firmar el juramento que reconocía a Enrique VIII como cabeza de la Iglesia. Fue ejecutado en 1539 y canonizado en 1970 con otros mártires ingleses."
    },
    {
      id: "beato-mariano-mata",
      name: "Beato Mariano de la Mata",
      title: "Misionero y educador en Brasil",
      feast: "5 de noviembre",
      bio: "Agustino español nacido en Palencia en 1905. Pasó la mayor parte de su vida en Brasil, como profesor, párroco y amigo de los enfermos y los niños de São Paulo, donde murió en 1983. Fue beatificado en 2006."
    },
    {
      id: "beato-federico-ratisbona",
      name: "Beato Federico de Ratisbona",
      title: "Hermano carpintero",
      feast: "29 de noviembre",
      bio: "Hermano agustino del convento de San Nicolás de Ratisbona, en Alemania. Sirvió a su comunidad con trabajos sencillos, como carpintero y leñador, y fue conocido por su humildad y su amor a la Eucaristía. Murió en 1329."
    }
  ],

  news: [
    {
      id: 1,
      title: "Celebración por más de 90 años del Vicariato Agustino en Bolivia",
      category: "vicariato",
      categoryLabel: "Vicariato",
      date: "18 Oct 2026",
      readTime: "4 min de lectura",
      thumb: "noticia-90-anios.jpg",
      excerpt: "Con una solemne Eucaristía de acción de gracias en La Paz y Cochabamba, la comunidad agustiniana rememoró la llegada de los primeros frailes a los valles y Yungas bolivianos.",
      content: `Con profunda alegría y gratitud, el Vicariato de Bolivia de la Orden de San Agustín conmemoró más de nueve décadas de presencia activa ininterrumpida. La jornada comenzó con la celebración litúrgica presidida por el Vicario Regional, acompañado por la fraternidad de frailes, docentes del Colegio San Agustín, estudiantes del Teologado Latinoamericano y representantes de las pastorales de La Paz, Cochabamba y Yungas.

Durante la homilía se recordó con especial cariño a los primeros misioneros que llegaron a la localidad de Chirca, superando caminos difíciles para llevar el Evangelio y fundar escuelas rurales. 'Hoy renovamos nuestro compromiso de seguir siendo una sola alma y un solo corazón orientados hacia el Señor, sirviendo al pueblo boliviano en la educación, la parroquia y la promoción social', destacó el prior.`
    },
    {
      id: 2,
      title: "Colegio San Agustín de Cochabamba inaugura su nueva aula de innovación y ciencias",
      category: "educacion",
      categoryLabel: "Educación",
      date: "12 Oct 2026",
      readTime: "3 min de lectura",
      thumb: "noticia-aula-ciencias.jpg",
      excerpt: "El emblemático colegio cochabambino refuerza su proyecto pedagógico integrando robótica, ciencias experimentales y formación ética con sello agustiniano.",
      content: `El Colegio San Agustín de Cochabamba, reconocido como uno de los centros educativos más destacados de Bolivia, dio un paso clave en su propuesta formativa con la bendición y apertura de sus nuevos laboratorios de Ciencias y Tecnología Agustiniana.

El proyecto busca que los estudiantes no solo alcancen la vanguardia académica en ciencias exactas y humanidades, sino que comprendan la ciencia como una búsqueda sincera de la verdad ('Veritas') orientada al servicio del bien común y de las comunidades más necesitadas de Bolivia.`
    },
    {
      id: 3,
      title: "Jornada Vocacional 2026: 'Cor Inquietum' convoca a jóvenes en La Paz",
      category: "vocaciones",
      categoryLabel: "Vocaciones",
      date: "04 Oct 2026",
      readTime: "5 min de lectura",
      thumb: "noticia-jornada-vocacional.jpg",
      excerpt: "Jóvenes de diferentes ciudades de Bolivia se reunieron en la Casa de Formación P. Tomás Van der Vloodt para reflexionar sobre el llamado a la vida consagrada.",
      content: `Bajo el lema 'Cor Inquietum: Escucha la voz de tu corazón', la Pastoral Vocacional Agustiniana recibió a más de 35 jóvenes de La Paz, Oruro, Cochabamba y Santa Cruz. El encuentro combinó momentos de silencio y adoración eucarística con talleres de vida fraterna, deporte y diálogo con frailes de diversas edades.

Los participantes profundizaron en el itinerario de San Agustín, reflexionando sobre cómo responder con valentía a las inquietudes profundas del corazón en el mundo contemporáneo.`
    },
    {
      id: 4,
      title: "Misiones Agustinianas en los Yungas: apoyo alimentario y escolar para familias",
      category: "pastoral",
      categoryLabel: "Pastoral Social",
      date: "28 Sep 2026",
      readTime: "4 min de lectura",
      thumb: "noticia-yungas-apoyo.jpg",
      excerpt: "Voluntarios y frailes entregaron kits escolares y brindaron atención en comunidades rurales de Chirca y Sud Yungas.",
      content: `En fidelidad al espíritu de caridad de San Nicolás de Tolentino y San Juan de Sahagún, la delegación de Pastoral Social del Vicariato recorrió varias comunidades campesinas de Sud Yungas.

Además del apoyo material con material didáctico para niños de escuelas rurales, se realizaron jornadas de salud comunitaria y catequesis familiar, fortaleciendo el tejido comunitario con los habitantes de la región.`
    },
    {
      id: 5,
      title: "Teologado Fray Antonio de la Calancha inicia ciclo de conferencias sobre Interioridad",
      category: "educacion",
      categoryLabel: "Cultura y Fe",
      date: "19 Sep 2026",
      readTime: "3 min de lectura",
      thumb: "noticia-conferencias-interioridad.jpg",
      excerpt: "Destacados teólogos abordan la relevancia del pensamiento agustiniano ante la sobreestimulación digital y la búsqueda de paz interior.",
      content: `El Teologado Agustino de Tupuraya (Cochabamba) abrió sus puertas para el seminario abierto 'Vuelve a tu interior: San Agustín para el siglo XXI'. 

Durante las ponencias se analizó cómo la práctica de la interioridad agustiniana permite a las personas cultivar el discernimiento crítico, la salud espiritual y la empatía en una sociedad acelerada.`
    },
    {
      id: 6,
      title: "Red de Juventudes Agustinianas prepara campamento nacional en Cochabamba",
      category: "pastoral",
      categoryLabel: "Juventud",
      date: "08 Sep 2026",
      readTime: "3 min de lectura",
      thumb: "noticia-campamento-juvenil.jpg",
      excerpt: "Grupos juveniles de parroquias y colegios agustinianos compartirán 3 días de fraternidad, oración y servicio solidario.",
      content: `Con entusiasmo se iniciaron las inscripciones para el Campamento Agustiniano Juvenil 2026. Frailes y animadores laicos preparan una experiencia vivencial de comunidad cristiana donde la música, el servicio a los más necesitados y el encuentro con Cristo serán los ejes centrales.`
    }
  ],

  faqs: [
    {
      q: "¿Quiénes son los Agustinos y cuál es su misión en Bolivia?",
      a: "Los Agustinos (Orden de San Agustín - O.S.A.) somos una orden religiosa de la Iglesia Católica fundada bajo la regla y espiritualidad de San Agustín de Hipona. En Bolivia, el Vicariato desarrolla su misión evangelizadora desde hace más de 90 años a través de la educación de excelencia (como el Colegio San Agustín de Cochabamba), la animación de parroquias, casas de formación teológica y obras misioneras y sociales en La Paz, Cochabamba y los Yungas."
    },
    {
      q: "¿Cuáles son los pilares fundamentales del carisma agustiniano?",
      a: "El carisma agustiniano se sostiene en tres columnas inseparables: 1) La Interioridad: el camino hacia el interior del corazón donde habita la Verdad; 2) La Vida en Comunidad: vivir con 'un solo corazón y una sola alma orientados hacia Dios' compartiendo la fraternidad; y 3) El Apostolado y Servicio: poner los dones comunitarios al servicio desinteresado de la Iglesia y de los más vulnerables."
    },
    {
      q: "¿Cómo es el proceso o itinerario para ser fraile agustino en Bolivia?",
      a: "El itinerario consta de: Acompañamiento y Discernimiento Vocacional (encuentros periódicos), Pre-noviciado (en la Casa P. Tomás Van der Vloodt en La Paz), Noviciado (año de profunda vida de oración y consagración), Profesión de Votos Simples, y los estudios filosóficos y teológicos en el Teologado Latinoamericano Fray Antonio de la Calancha en Cochabamba."
    },
    {
      q: "¿Cómo puedo colaborar o ser voluntario en las obras sociales y misiones agustinianas?",
      a: "Puedes sumarte como voluntario en nuestras campañas pastorales en los Yungas, participar en las actividades juveniles o colaborar con donaciones y apoyo para proyectos educativos y sociales comunicándote a través de nuestro formulario de contacto o en las sedes de La Paz y Cochabamba. Los datos de la cuenta para donaciones están en la página de Contacto, en «Colabora con nuestras obras»."
    }
  ]
};
