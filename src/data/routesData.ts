import type { RouteOption } from '../types/trip';

export const ROUTES_DATA: RouteOption[] = [
  {
    id: 'cuetzalan-puebla',
    number: 1,
    title: 'Cuetzalan del Progreso, Puebla',
    subtitle: 'Bosque de niebla, pozas turquesa, grutas kársticas y café de altura',
    destination: 'Cuetzalan del Progreso',
    state: 'Puebla',
    tagline: 'Lo más cercano sensorialmente a la Huasteca Potosina, pero a la mitad de distancia.',
    heroImage: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1600&q=80', // lush waterfall / turquoise pool
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pozas naturales de agua cristalina y cañones kársticos de Cuetzalan'
      },
      {
        url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
        caption: 'Calles empedradas blancas y techos de teja cubiertos por la niebla matutina'
      },
      {
        url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Senderos entre helechos arborescentes gigantes y fincas cafetaleras'
      },
      {
        url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80',
        caption: 'Taza de café de altura recién tostado y tlayoyos poblanos de alberjón'
      }
    ],
    vibe: 'Místico, fresco y acuático. Pozas turquesa protegidas en cañones y calles blancas de arquitectura serrana con neblina nocturna.',
    weatherSummary: {
      dayTemp: '18°C – 22°C',
      nightTemp: '12°C – 14°C',
      condition: 'Templado húmedo con bancos de niebla y chipi-chipi vespertino',
      altitude: '1,000 m.s.n.m.'
    },
    logistics: {
      patricioOrigin: {
        location: 'Hacienda Cocoyoc, Morelos',
        distanceKm: 305,
        drivingTime: '3h 45m – 4h 00m',
        routeSummary: 'Cocoyoc → Cuautla → Autopista Siglo XXI → Periférico Ecológico de Puebla → Autopista Puebla–Teziutlán (salida Zaragoza) → Carretera libre estatal a Cuetzalan.'
      },
      michDiegoOrigin: {
        location: 'Interlomas, CDMX',
        distanceKm: 325,
        drivingTime: '4h 15m – 4h 30m',
        routeSummary: 'Chamapa–Lechería → Circuito Exterior Mexiquense → Autopista México–Puebla → Autopista Puebla–Teziutlán (salida Zaragoza) → Carretera libre estatal a Cuetzalan.'
      },
      meetingPoint: {
        name: 'Caseta de Amozoc (Autopista Puebla–Orizaba / Teziutlán)',
        time: '08:00 AM (28 de Diciembre/Enero)',
        locationDesc: 'Sobre la autopista a Teziutlán, punto equidistante (~1h 45m de ambos orígenes) para cargar combustible juntos y tomar café.',
        coordinates: { lat: 19.0435, lng: -98.0512 },
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+de+Amozoc+Puebla'
      }
    },
    motoVsCar: {
      motoScore: 78,
      carScore: 92,
      recommendedMode: 'car',
      verdictSummary: 'Excelente en camioneta o coche por la protección de equipo de trabajo y ropa seca frente al chipi-chipi constante. En moto es una rodada divertida en el tramo de curvas Zaragoza-Cuetzalan, pero exige equipo impermeable 100% y llantas en excelente estado por asfalto resbaloso.',
      asphaltCondition: {
        score: 4,
        description: 'Autopistas de cuota impecables al 85%. Los últimos 42 km (Zaragoza a Cuetzalan) son carretera serrana de dos carriles con bacheo ocasional y pavimento húmedo.',
        gravelAlert: true,
        unpavedKm: 4
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Descenso serrano pronunciado con curvas ciegas, presencia de microbuses locales y bancos densos de niebla después de las 4:00 PM.',
        blindCurves: true,
        fogRisk: 'Alto'
      },
      weatherExposure: {
        dayTemp: '19°C',
        nightTemp: '12°C',
        rainRisk: 'Moderado a Alto (chipi-chipi de sierra)',
        motoGearNeeded: ['Traje impermeable de dos piezas', 'Guantes con membrana impermeable', 'Pinlock en visor de casco antiempañante', 'Cubrebotas']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En camioneta va protegida en cabina seca; en moto requiere dry-bag estanco impermeable IPX7.',
        campingGearCapacity: 'Fácil para 3 personas en batea/cajuela; en moto requiere alforjas dobles o top case.',
        passengerFatigueScore: 3
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 245,
        tollsCarMXN: 490,
        fuelMotoMXN: 720,
        fuelCarMXN: 1450,
        maxKmWithoutGasStation: 45
      },
      prosMoto: [
        'Curvas fluidas y muy panorámicas en el descenso de Zaragoza a Cuetzalan',
        'Fácil estacionamiento en el centro histórico de calles estrechas',
        'Sensación inmersiva del olor a café y bosque de niebla en la carretera'
      ],
      consMoto: [
        'El adoquín mojado de Cuetzalan es sumamente resbaladizo para dos ruedas',
        'Niebla densa que reduce visibilidad a menos de 15 metros al atardecer',
        'Riesgo de mojar mochilas con laptops para las sesiones de trabajo matutinas'
      ],
      prosCar: [
        'Transporte seguro y seco de computadoras, cámaras y sleeping bags',
        'Tracción confiable en las bajadas empedradas húmedas del pueblo',
        'Viaje compartido para los 3 platicando y compartiendo gastos de casetas'
      ],
      consCar: [
        'Estacionarse en el centro histórico durante temporada alta requiere paciencia',
        'Ritmo más lento al quedar detrás de camiones cañeros en la sierra'
      ]
    },
    budget: {
      tolls: { car: 490, moto: 245 },
      fuelEstimate: { car: 1450, moto: 720 },
      lodgingPerPerson2Nights: {
        camping: 400,
        hotel: 850,
        glamping: 1450
      },
      foodEstimatePerPerson: 750,
      activitiesPerPerson: 450,
      emergencyFundPerPerson: 300
    },
    lodgings: [
      {
        id: 'taselotzin',
        name: 'Hotel Ecológico Taselotzin',
        type: 'Ecolodge',
        pricePerNightTotal: 1250,
        pricePerPersonTotal: 833,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '35 Mbps simétricos (Fibra óptica en áreas comunes)',
        hasStarlink: false,
        workFriendlyRating: 5,
        description: 'Cooperativa indígena de mujeres nahuas en medio del bosque de niebla. Habitaciones con chimenea de leña, temazcal tradicional y restaurante de comida orgánica.',
        amenities: ['Chimenea', 'Wi-Fi en restaurante y lobby', 'Estacionamiento privado seguro', 'Senderos propios', 'Desayuno serrano'],
        bookingTip: 'Reservar con anticipación; pedir cabaña cerca de la recepción para mejor señal de Wi-Fi.'
      },
      {
        id: 'posada-molina',
        name: 'Posada Molina (Centro Histórico)',
        type: 'Hotel Boutique',
        pricePerNightTotal: 1450,
        pricePerPersonTotal: 966,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '50 Mbps (Conexión dedicada)',
        hasStarlink: false,
        workFriendlyRating: 5,
        description: 'Hotel céntrico en casona colonial a 2 cuadras del zócalo. Patios con arcos de piedra, mesas de trabajo amplias y excelente café de especialidad.',
        amenities: ['Wi-Fi de alta velocidad', 'Escritorios en habitación', 'Agua caliente presurizada', 'Cafetería de especialidad'],
        bookingTip: 'Ideal para Patricio si necesita juntas por Meet o videollamadas sin latencia.'
      },
      {
        id: 'campamento-la-cueva',
        name: 'Campamento Grutas La Cueva',
        type: 'Camping / Glamping',
        pricePerNightTotal: 450,
        pricePerPersonTotal: 300,
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '10 Mbps (Básica)',
        hasStarlink: false,
        workFriendlyRating: 2,
        description: 'Área empastada junto a río subterráneo. Palapas rústicas, fogateros y baños limpios con regaderas de agua caliente.',
        amenities: ['Zona de fogata', 'Baños con regaderas', 'Río a pie de tienda', 'Seguridad nocturna'],
        bookingTip: 'Llevar lona impermeable adicional para colocar sobre la casa de campaña por la humedad nocturna.'
      }
    ],
    itinerary: [
      {
        id: 'c-d1-1',
        day: 1,
        time: '07:00 AM – 11:30 AM',
        title: 'Ruta hacia la Sierra y Descenso Escénico',
        description: 'Salida de Cocoyoc e Interlomas. Encuentro en Caseta Amozoc 8:00 AM para cargar gasolina y rodar juntos por la autopista a Teziutlán. Descenso de Zaragoza a Cuetzalan entre curvas de montaña y cafetales.',
        location: 'Autopista Puebla-Teziutlán → Cuetzalan',
        coordinates: { lat: 19.8821, lng: -97.4883 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '4h 30m',
        distanceFromPrev: '315 km promedio',
        driveTimeFromPrev: '4h 15m',
        tags: ['Carretera', 'Paisaje', 'Curvas'],
        googleMapsUrl: 'https://maps.google.com/?q=Cuetzalan+del+Progreso+Puebla',
        tips: ['Comprar mandarinas y fruta fresca en los puestos al borde de la carretera en Zacapoaxtla.']
      },
      {
        id: 'c-d1-2',
        day: 1,
        time: '12:30 PM – 04:30 PM',
        title: 'Pozas Pata de Perro y Poza Verde',
        description: 'Caminata guiada de 20 minutos entre cafetales hasta las famosas 5 pozas kársticas conectadas subterráneamente con agua mineral turquesa. Tiempo para nadar, saltos desde roca caliza y fotos en el cañón.',
        location: 'Comunidad de Ayotzinapan, Cuetzalan',
        coordinates: { lat: 20.0125, lng: -97.5112 },
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        distanceFromPrev: '11 km de Cuetzalan',
        driveTimeFromPrev: '25 min',
        tags: ['Pozas Turquesa', 'Nado', 'Aventura'],
        googleMapsUrl: 'https://maps.google.com/?q=Poza+Pata+de+Perro+Cuetzalan',
        costEstimate: 120,
        tips: ['Llevar calzado para agua (aqua shoes) obligatorio para no resbalar en la roca caliza.']
      },
      {
        id: 'c-d1-3',
        day: 1,
        time: '06:30 PM – 10:00 PM',
        title: 'Centro Histórico, Zócalo y Cena de Tlayoyos',
        description: 'Paseo nocturno con neblina por la Parroquia de San Francisco y los portales empedrados. Cena de tlayoyos rellenos de alberjón recién hechos al comal con salsa verde, cecina ahumada y Yolixpa artesanal.',
        location: 'Plaza Principal de Cuetzalan',
        coordinates: { lat: 20.0183, lng: -97.5222 },
        image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Gastronomía', 'Cultura', 'Pueblo Mágico'],
        googleMapsUrl: 'https://maps.google.com/?q=Zocalo+Cuetzalan',
        costEstimate: 180
      },
      {
        id: 'c-d2-1',
        day: 2,
        time: '08:30 AM – 01:30 PM',
        title: 'Sesión de Chamba Remota (Patricio) + Tostador de Café',
        description: 'Patricio se instala en Café La Terraza o en el patio de Posada Molina con Wi-Fi estable de 50 Mbps para juntas y entregas. Mich y Diego exploran el mercado de artesanías y el Museo Etnográfico Calmahuistic.',
        location: 'Cafetería La Terraza / Posada Molina',
        coordinates: { lat: 20.0189, lng: -97.5218 },
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Coworking', 'Wi-Fi 50 Mbps', 'Café de Especialidad'],
        googleMapsUrl: 'https://maps.google.com/?q=Cafe+Cuetzalan',
        workFriendly: true,
        tips: ['El café de sombra variedad Typica tostado medio es espectacular.']
      },
      {
        id: 'c-d2-2',
        day: 2,
        time: '02:00 PM – 06:00 PM',
        title: 'Expedición a Grutas Chichicazapan y Cascada Las Brisas',
        description: 'Equipados con cascos y lámparas mineras, nos internamos en el río subterráneo de la Gruta Chichicazapan caminando con agua hasta la cintura. Luego visita a la Cascada Las Brisas (17m de caída) con fosa para nadar.',
        location: 'Grutas Chichicazapan y San Andrés Tzicuilan',
        coordinates: { lat: 20.0351, lng: -97.5402 },
        image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        distanceFromPrev: '6 km',
        driveTimeFromPrev: '15 min',
        tags: ['Espeleología', 'Río Subterráneo', 'Cascada'],
        googleMapsUrl: 'https://maps.google.com/?q=Gruta+Chichicazapan+Cuetzalan',
        costEstimate: 200,
        tips: ['Renta de chaleco y guía local incluida en el acceso de la cooperativa.']
      },
      {
        id: 'c-d3-1',
        day: 3,
        time: '09:00 AM – 12:30 PM',
        title: 'Finca Cafetalera Reserva Azul y Cata Sensorial',
        description: 'Recorrido por los cafetales bajo sombra de liquidámbares centenarios. Proceso de beneficio húmedo, secado al sol y cata guiada de 3 perfiles de café. Compra de café recién molido para llevar a casa.',
        location: 'Finca Reserva Azul, Cuetzalan',
        coordinates: { lat: 20.0245, lng: -97.5310 },
        image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Café de Altura', 'Ecoturismo', 'Cata'],
        googleMapsUrl: 'https://maps.google.com/?q=Finca+Reserva+Azul+Cuetzalan',
        costEstimate: 150
      },
      {
        id: 'c-d3-2',
        day: 3,
        time: '01:30 PM – 06:30 PM',
        title: 'Comida de Despedida y Regreso Seguro',
        description: 'Comida tradicional en Restaurante El Peña: mole de olla con epazote criollo, hongos de monte y atole de maracuyá. Regreso en convoy antes de que caiga la niebla densa de la sierra.',
        location: 'Ruta Cuetzalan → Zaragoza → Puebla → CDMX / Cocoyoc',
        coordinates: { lat: 19.0414, lng: -98.2063 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Retorno', 'Carretera', 'Fin de Viaje'],
        googleMapsUrl: 'https://maps.google.com/?q=Autopista+Puebla+Mexico'
      }
    ],
    gastronomyHighlights: [
      {
        name: 'Tlayoyos de Alberjón y Hojasanta',
        spot: 'Comal Doña Rosa (Portales del Zócalo)',
        description: 'Masa azul rellena de alberjón martajado con aguacate criollo, salsa verde cruda y queso de hebra fresco.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 80
      },
      {
        name: 'Cecina Ahumada con Hongos Silvestres',
        spot: 'Restaurante El Peña',
        description: 'Carne ahumada en leña de encino con hongos de pino guisados con chile chiltepín serrano.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 190
      },
      {
        name: 'Licor Ancestral Yolixpa',
        spot: 'Licorería La Pasadita',
        description: 'Bebida serrana elaborada con más de 20 hierbas aromáticas medicinales y aguardiente de caña puro.',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 110
      }
    ],
    workPlaces: [
      {
        name: 'Café La Terraza Cuetzalan',
        spotType: 'Cafetería Coworking',
        wifiDesc: '50 Mbps simétricos con tomas de corriente en cada mesa con vista al bosque',
        openHours: '08:00 AM – 10:00 PM',
        whyGood: 'Excelente café de especialidad, mesas de madera sólidas y ambiente tranquilo por las mañanas.'
      },
      {
        name: 'Lobby & Restaurante Hotel Taselotzin',
        spotType: 'Espacio Abierto Rodeado de Naturaleza',
        wifiDesc: '35 Mbps por fibra óptica, silencioso con chimenea prendida',
        openHours: '07:30 AM – 09:00 PM',
        whyGood: 'Cero ruido de autos, perfecto para redactar documentos o llamadas estratégicas.'
      }
    ],
    packingChecklist: [
      {
        category: 'Ropa & Aventura',
        items: ['Aqua shoes o tenis viejos para caminar dentro de ríos y grutas', '2 trajes de baño de secado rápido', 'Chamarra cortavientos o impermeable ligero', 'Sudadera abrigadora para las noches a 12°C']
      },
      {
        category: 'Trabajo Remoto',
        items: ['Laptop con cargador y cable USB-C largo', 'Power bank de 20,000 mAh', 'Audífonos con cancelación de ruido']
      },
      {
        category: 'Si van en Moto',
        items: ['Chamarra de cordura con protecciones y forro térmico', 'Traje impermeable exterior completo', 'Spray antivaho / pinlock para el visor', 'Kit de reparación de ponchaduras tubeless']
      }
    ]
  },

  {
    id: 'xicotepec-necaxa',
    number: 2,
    title: 'Xicotepec y Presas de Necaxa, Puebla',
    subtitle: 'Fiordos verdes, curvas de sierra de primer nivel, cascadas y café de altura',
    destination: 'Xicotepec de Juárez y Presa de Necaxa',
    state: 'Puebla',
    tagline: 'El circuito de curvas más placentero del centro del país con paisajes de lagos entre montañas que recuerdan a fiordos.',
    heroImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80', // green fjord / misty lake
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
        caption: 'Espejo de agua de la Presa Necaxa rodeado por murallas de pinos y niebla'
      },
      {
        url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80',
        caption: 'Curvas impecables de asfalto negro en la Autopista México-Tuxpan'
      },
      {
        url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
        caption: 'Cascada San Pedro de 30 metros de caída libre en medio de la vegetación'
      },
      {
        url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80',
        caption: 'Trucha fresca al ajillo y chiltepín preparada en cabañas junto al lago'
      }
    ],
    vibe: 'Deportivo, escénico y relajante. Presas imponentes tipo fiordos, curvas continuas de asfalto perfecto y pueblo cafetero con encanto.',
    weatherSummary: {
      dayTemp: '17°C – 21°C',
      nightTemp: '10°C – 13°C',
      condition: 'Fresco de montaña con sol matutino y neblina vespertina',
      altitude: '1,200 m.s.n.m.'
    },
    logistics: {
      patricioOrigin: {
        location: 'Hacienda Cocoyoc, Morelos',
        distanceKm: 255,
        drivingTime: '3h 15m – 3h 35m',
        routeSummary: 'Cocoyoc → Cuautla → Siglo XXI / Calpulalpan → Arco Norte (salida Tulancingo) → Autopista México–Tuxpan → Salida Huauchinango / Nuevo Necaxa / Xicotepec.'
      },
      michDiegoOrigin: {
        location: 'Interlomas, CDMX',
        distanceKm: 215,
        drivingTime: '2h 45m – 3h 10m',
        routeSummary: 'Chamapa–Lechería → Circuito Exterior Mexiquense → Autopista México–Tuxpan (vía Pirámides y Tulancingo) → Nuevo Necaxa / Xicotepec.'
      },
      meetingPoint: {
        name: 'Caseta de Ecatepec / Entronque Pirámides',
        time: '08:30 AM (28 de Diciembre/Enero)',
        locationDesc: 'Sobre la autopista México-Tuxpan, con gasolinera de servicio completo y OXXO para iniciar el tramo escénico juntos.',
        coordinates: { lat: 19.6892, lng: -98.8821 },
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Pirámides+México+Tuxpan'
      }
    },
    motoVsCar: {
      motoScore: 96,
      carScore: 90,
      recommendedMode: 'moto',
      verdictSummary: '¡LA MEJOR RUTA EN MOTO! La autopista México-Tuxpan entre Tulancingo y Nuevo Necaxa tiene túneles de alta tecnología, puentes colgantes monumentales (Puente San Marcos de 225m de altura) y curvas de asfalto impecable. Pocos tramos de terracería y excelente conectividad.',
      asphaltCondition: {
        score: 5,
        description: 'Pavimento de autopista moderna de concreto hidráulico y asfalto de cuota al 95%. Muy pocos baches, curvas con peralte perfecto.',
        gravelAlert: false,
        unpavedKm: 1
      },
      curvesAndTechnicality: {
        level: 'Pista de curvas premium',
        description: 'Curvas amplias, peraltadas y con visibilidad generosa. Un deleite absoluto para motos de media y alta cilindrada.',
        blindCurves: false,
        fogRisk: 'Moderado'
      },
      weatherExposure: {
        dayTemp: '18°C',
        nightTemp: '11°C',
        rainRisk: 'Bajo a Moderado',
        motoGearNeeded: ['Chamarra con forro térmico desmontable', 'Pantalones de rodada con protecciones', 'Guantes de media estación']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Muy fácil; no hay tramos agresivos ni sacudidas.',
        campingGearCapacity: 'Ideal para alforjas ligeras o cajuela.',
        passengerFatigueScore: 2
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 210,
        tollsCarMXN: 420,
        fuelMotoMXN: 540,
        fuelCarMXN: 1150,
        maxKmWithoutGasStation: 35
      },
      prosMoto: [
        'Puente San Marcos: el viaducto más alto de México con vista aérea descomunal',
        'Asfalto de cuota en estado de concurso; no hay pozos ni gravilla suelta',
        'Tiempo de llegada de menos de 3 horas desde CDMX y 3.5h desde Cocoyoc'
      ],
      consMoto: [
        'Vientos cruzados sobre los puentes elevados que exigen firmeza en el manillar',
        'Frescura marcada al pasar los túneles en descenso hacia la Huasteca poblana'
      ],
      prosCar: [
        'Viaje comodísimo, autopista rápida de cuota sin estrés',
        'Fácil acceso a los miradores de la presa para fotos con el coche'
      ],
      consCar: [
        'Pagas el doble de casetas que en moto sin aprovechar la emoción de las curvas'
      ]
    },
    budget: {
      tolls: { car: 420, moto: 210 },
      fuelEstimate: { car: 1150, moto: 540 },
      lodgingPerPerson2Nights: {
        camping: 350,
        hotel: 750,
        glamping: 1200
      },
      foodEstimatePerPerson: 650,
      activitiesPerPerson: 380,
      emergencyFundPerPerson: 250
    },
    lodgings: [
      {
        id: 'cabañas-las-truchas',
        name: 'Hotel Campestre y Cabañas Las Truchas (Necaxa)',
        type: 'Cabaña Alpina',
        pricePerNightTotal: 1100,
        pricePerPersonTotal: 733,
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '40 Mbps (Red satelital optimizada)',
        hasStarlink: true,
        workFriendlyRating: 5,
        description: 'Cabañas de madera frente a la presa con muelle privado. Asadores, fogateros y criadero de truchas propio donde cocinan el pescado al momento.',
        amenities: ['Muelle con kayaks', 'Starlink Wi-Fi', 'Fogata nocturna', 'Asadores', 'Estacionamiento seguro para motos'],
        bookingTip: 'Excelente seguridad para dejar las motos en el muelle privado.'
      },
      {
        id: 'mi-ranchito-xicotepec',
        name: 'Hotel Mi Ranchito (Xicotepec de Juárez)',
        type: 'Hotel Boutique',
        pricePerNightTotal: 1350,
        pricePerPersonTotal: 900,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '60 Mbps (Fibra óptica simétrica)',
        hasStarlink: false,
        workFriendlyRating: 5,
        description: 'Ícono de Xicotepec rodeado de orquídeas y jardines botánicos. Habitaciones rústicas con chimeneas, alberca templada y restaurante tradicional poblano.',
        amenities: ['Wi-Fi de 60 Mbps', 'Alberca templada', 'Jardín de orquídeas', 'Bar con café y licores'],
        bookingTip: 'La mejor opción si buscan máximo confort de cama y Wi-Fi blindado para trabajar.'
      }
    ],
    itinerary: [
      {
        id: 'x-d1-1',
        day: 1,
        time: '08:30 AM – 11:45 AM',
        title: 'Rodada por la Autopista México–Tuxpan y Puente San Marcos',
        description: 'Reunión en Caseta Pirámides y ascenso hacia Tulancingo. Rodada espectacular por el cañón de San Marcos sobre el viaducto de concreto más alto del país. Descenso con curvas panorámicas hasta la Presa Necaxa.',
        location: 'Autopista México-Tuxpan Km 140',
        coordinates: { lat: 20.2452, lng: -98.0125 },
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
        duration: '3h 15m',
        distanceFromPrev: '235 km',
        driveTimeFromPrev: '3h 00m',
        tags: ['Pista de Curvas', 'Ingeniería', 'Vistas Panorámicas'],
        googleMapsUrl: 'https://maps.google.com/?q=Puente+San+Marcos+Autopista+Mexico+Tuxpan'
      },
      {
        id: 'x-d1-2',
        day: 1,
        time: '12:30 PM – 04:30 PM',
        title: 'Kayak en Presa Necaxa y Almuerzo de Truchas',
        description: 'Llegada a las orillas de la Presa Necaxa (Tenango). Renta de kayaks dobles para navegar entre los fiordos arbolados rodeados de bruma. Almuerzo rústico en muelle: trucha empapelada a las fincas de café.',
        location: 'Presa Tenango / Nuevo Necaxa',
        coordinates: { lat: 20.2182, lng: -98.0018 },
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        tags: ['Kayak', 'Agua', 'Pescado Fresco'],
        googleMapsUrl: 'https://maps.google.com/?q=Presa+Necaxa+Puebla',
        costEstimate: 220
      },
      {
        id: 'x-d1-3',
        day: 1,
        time: '06:00 PM – 09:30 PM',
        title: 'Subida a la Monumental Virgen de Guadalupe y Cena en el Zócalo',
        description: 'Visita al mirador del Cerro del Tabacal para contemplar la Virgen monumental de 23 metros con vista a 360° del valle de Xicotepec. Cena de molotes poblanos y café con canela en los portales del pueblo.',
        location: 'Xicotepec de Juárez Centro',
        coordinates: { lat: 20.2783, lng: -97.9621 },
        image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Mirador', 'Pueblo Mágico', 'Cultura'],
        googleMapsUrl: 'https://maps.google.com/?q=Zocalo+Xicotepec+Puebla',
        costEstimate: 160
      },
      {
        id: 'x-d2-1',
        day: 2,
        time: '08:30 AM – 01:30 PM',
        title: 'Chamba Matutina frente a Jardines de Orquídeas',
        description: 'Sesión de trabajo de Patricio conectado con fibra de 60 Mbps desde Hotel Mi Ranchito o Café El Beneficio. Diego y Mich recorren los invernaderos botánicos con más de 120 especies de orquídeas.',
        location: 'Café El Beneficio, Xicotepec',
        coordinates: { lat: 20.2795, lng: -97.9605 },
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Coworking', 'Wi-Fi 60 Mbps', 'Orquídeas'],
        googleMapsUrl: 'https://maps.google.com/?q=Xicotepec+Cafe',
        workFriendly: true
      },
      {
        id: 'x-d2-2',
        day: 2,
        time: '02:00 PM – 06:00 PM',
        title: 'Cascada San Pedro y Poza del Charril',
        description: 'Caminata corta hasta la imponente Cascada de San Pedro. Descenso a pie de la fosa de agua rodeada de musgo y helechos para fotos épicas y sensación de bruma revitalizante.',
        location: 'Cascada San Pedro, Huauchinango / Xicotepec',
        coordinates: { lat: 20.2215, lng: -98.0412 },
        image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        tags: ['Cascada', 'Naturaleza', 'Fotografía'],
        googleMapsUrl: 'https://maps.google.com/?q=Cascada+San+Pedro+Puebla',
        costEstimate: 50
      },
      {
        id: 'x-d3-1',
        day: 3,
        time: '09:30 AM – 01:00 PM',
        title: 'Finca Cafetalera Don Lupe y Degustación de Miel de Café',
        description: 'Visita a finca cafetalera en ladera de sierra. Explicación del grano arábica lavado, proceso de apicultura en floración de cafeto y cata de miel gourmet infusionada.',
        location: 'Finca Cafetalera Xicotepec',
        coordinates: { lat: 20.2855, lng: -97.9510 },
        image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Café', 'Apicultura', 'Gastronomía'],
        googleMapsUrl: 'https://maps.google.com/?q=Fincas+Cafetaleras+Xicotepec',
        costEstimate: 120
      },
      {
        id: 'x-d3-2',
        day: 3,
        time: '01:30 PM – 05:30 PM',
        title: 'Rodada Rápida de Retorno a CDMX y Cocoyoc',
        description: 'Almuerzo ligero en Huauchinango y retorno en convoy sobre la autopista libre de tráfico pesado. Llegada a destino con luz de sol.',
        location: 'Autopista México-Tuxpan → CDMX / Morelos',
        coordinates: { lat: 19.6892, lng: -98.8821 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        tags: ['Retorno', 'Autopista', 'Convoy'],
        googleMapsUrl: 'https://maps.google.com/?q=Autopista+Mexico+Pachuca'
      }
    ],
    gastronomyHighlights: [
      {
        name: 'Trucha al Chiltepín en Molcajete',
        spot: 'El Mirador del Pescador (Presa Necaxa)',
        description: 'Pescada al momento en las aguas frías de la presa, asada a las brasas con ajo, limón y salsa de chiltepín seco.',
        image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 210
      },
      {
        name: 'Molotes Serranos con Tinga y Papa',
        spot: 'Portales de Xicotepec',
        description: 'Fritura tradicional alargada crujiente rellena de carne deshebrada, bañada en salsa verde asada y queso fresco.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 90
      }
    ],
    workPlaces: [
      {
        name: 'Café El Beneficio Xicotepec',
        spotType: 'Tostador & Coworking',
        wifiDesc: 'Fibra óptica de 60 Mbps con enchufes dedicados y mesas de madera',
        openHours: '08:00 AM – 09:30 PM',
        whyGood: 'El mejor aroma a café recién molido del estado de Puebla, luz natural y música jazz tenue.'
      }
    ],
    packingChecklist: [
      {
        category: 'Equipo Indispensable',
        items: ['Lentes de sol polarizados para los reflejos del agua en la presa', 'Chamarra ligera rompevientos', 'Calzado cómodo para caminatas en bosque']
      },
      {
        category: 'Si van en Moto',
        items: ['Mica transparente para el casco (los túneles son largos y oscuros)', 'Candado de disco para el pueblo', 'Guantes con grip para curvas continuas']
      }
    ]
  },

  {
    id: 'jalcomulco-apazapan',
    number: 3,
    title: 'Jalcomulco y Apazapan, Veracruz',
    subtitle: 'Río salvaje clase III/IV, cañón tropical, aguas termales y clima cálido garantizado',
    destination: 'Jalcomulco y Cañón del Río Pescados',
    state: 'Veracruz',
    tagline: 'La única opción con sol radiante de 28°C en pleno diciembre/enero, rafting de adrenalina pura y aguas termales azufradas.',
    heroImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80', // vibrant canyon river
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1000&q=80',
        caption: 'Balsa descendiendo los rápidos clase III/IV del Río Pescados entre cañones'
      },
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
        caption: 'Huertos de mango y palmas bajo clima cálido tropical de 26°C a 28°C'
      },
      {
        url: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pozas termales naturales al aire libre de Apazapan rodeadas de vegetación'
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Tlalocadas de camarón de río y mojarras veracruzanas con cerveza helada'
      }
    ],
    vibe: 'Cálido, enérgico y aventurero. Olvídate del frío polar de la meseta central; aquí se anda en shorts y playera junto a rápidos de agua esmeralda.',
    weatherSummary: {
      dayTemp: '24°C – 28°C',
      nightTemp: '16°C – 18°C',
      condition: 'Cálido tropical, sol brillante y noches templadas deliciosas',
      altitude: '380 m.s.n.m.'
    },
    logistics: {
      patricioOrigin: {
        location: 'Hacienda Cocoyoc, Morelos',
        distanceKm: 325,
        drivingTime: '3h 45m – 4h 10m',
        routeSummary: 'Cocoyoc → Cuautla → Autopista Siglo XXI → Periférico de Puebla → Autopista Puebla–Xalapa → Desviación Plan del Río / Jalcomulco (sin entrar al puerto).'
      },
      michDiegoOrigin: {
        location: 'Interlomas, CDMX',
        distanceKm: 345,
        drivingTime: '4h 15m – 4h 40m',
        routeSummary: 'Chamapa–Lechería → Circuito Exterior Mexiquense → Autopista México–Puebla → Autopista Puebla–Xalapa → Desviación Plan del Río / Jalcomulco.'
      },
      meetingPoint: {
        name: 'Caseta de Amozoc (Salida oriente de Puebla hacia Veracruz)',
        time: '08:00 AM (28 de Diciembre/Enero)',
        locationDesc: 'Punto estratégico sobre la autopista 140D con amplio parador para almorzar tamales poblanos y revisar llantas.',
        coordinates: { lat: 19.0435, lng: -98.0512 },
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+de+Amozoc+Puebla'
      }
    },
    motoVsCar: {
      motoScore: 88,
      carScore: 89,
      recommendedMode: 'car',
      verdictSummary: 'Empate técnico de altísimo nivel. En moto es espectacular porque el descenso de las Cumbres de Maltrata / Perote te regala un cambio térmico de 10°C a 26°C muy reconfortante. En camioneta es perfecta para transportar maletas con remos, mochilas mojadas y equipo de río.',
      asphaltCondition: {
        score: 4,
        description: 'Autopista de cuota en excelente estado. La bajada de Coatepec a Jalcomulco es carretera de dos carriles con algunas curvas cerradas y topes bien señalizados.',
        gravelAlert: false,
        unpavedKm: 0
      },
      curvesAndTechnicality: {
        level: 'Media',
        description: 'Curvas amplias en autopista y descenso serpenteante muy entretenido entre cafetales rumbo al cañón del río.',
        blindCurves: false,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '27°C',
        nightTemp: '17°C',
        rainRisk: 'Casi nulo en diciembre/enero',
        motoGearNeeded: ['Chamarra con buena ventilación / mesh', 'Lentes de sol UV400', 'Ropa interior térmica ligera solo para la salida']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Fácil resguardo en cabina o bolsas secas.',
        campingGearCapacity: 'Excelente para carpas ligeras; la noche es templada y no requiere sleeping pesado.',
        passengerFatigueScore: 2
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 290,
        tollsCarMXN: 580,
        fuelMotoMXN: 780,
        fuelCarMXN: 1550,
        maxKmWithoutGasStation: 40
      },
      prosMoto: [
        'Despedirte del frío de CDMX y rodar en clima templado-cálido con sol',
        'Carretera escénica Coatepec-Jalcomulco con olor a azahar y mangos',
        'Estacionar justo al pie de las tiendas safari de glamping'
      ],
      consMoto: [
        'El tramo de Cumbres de Acultzingo / Perote puede tener vientos fuertes matutinos',
        'Regresar cansado después de remar 2 horas en el río exige buena energía'
      ],
      prosCar: [
        'Llevar ropa mojada de neopreno y toallas en la cajuela sin problema',
        'Espacio de sobra para computadoras y cargadores'
      ],
      consCar: [
        'Mayor consumo de gasolina y casetas de cuota más altas'
      ]
    },
    budget: {
      tolls: { car: 580, moto: 290 },
      fuelEstimate: { car: 1550, moto: 780 },
      lodgingPerPerson2Nights: {
        camping: 450,
        hotel: 950,
        glamping: 1650
      },
      foodEstimatePerPerson: 850,
      activitiesPerPerson: 650,
      emergencyFundPerPerson: 300
    },
    lodgings: [
      {
        id: 'picocanoa-rodavento',
        name: 'Picocanoa Rodavento / Aldea Jalcomulco',
        type: 'Camping / Glamping',
        pricePerNightTotal: 1650,
        pricePerPersonTotal: 1100,
        image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '50 Mbps (Starlink dedicado para nómadas digitales)',
        hasStarlink: true,
        workFriendlyRating: 5,
        description: 'Glamping de clase mundial con safari tents de lujo frente al río, alberca rodeada de mangos, bar con coctelería y base de operaciones para el rafting.',
        amenities: ['Safari Tents', 'Starlink Wi-Fi', 'Alberca climatizada', 'Pared de escalada', 'Bar lounge'],
        bookingTip: 'La mejor experiencia de viaje de las cinco opciones si buscan celebrar y descansar cómodos.'
      },
      {
        id: 'posada-del-rio',
        name: 'Cabañas y Hotel Posada del Río Jalcomulco',
        type: 'Ecolodge',
        pricePerNightTotal: 950,
        pricePerPersonTotal: 633,
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '25 Mbps',
        hasStarlink: false,
        workFriendlyRating: 4,
        description: 'Cabañas rústicas con aire acondicionado y ventiladores a unos pasos del puente colgante de Jalcomulco. Jardines con hamacas y alberca.',
        amenities: ['Aire acondicionado', 'Alberca', 'Hamacas bajo ceibas', 'Estacionamiento cerrado'],
        bookingTip: 'Excelente relación costo-beneficio para grupos de 3 amigos.'
      }
    ],
    itinerary: [
      {
        id: 'j-d1-1',
        day: 1,
        time: '08:00 AM – 12:30 PM',
        title: 'Descenso al Trópico y Llegada al Campamento Base',
        description: 'Reunión en Caseta Amozoc y rodada por Perote hacia Xalapa. Desvío hacia Jalcomulco sintiendo el cambio gradual de temperatura. Llegada al campamento, asignación de carpas/cabañas y primer clavado en la alberca.',
        location: 'Jalcomulco, Veracruz',
        coordinates: { lat: 19.3325, lng: -96.7621 },
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        duration: '4h 30m',
        distanceFromPrev: '335 km',
        driveTimeFromPrev: '4h 15m',
        tags: ['Llegada', 'Trópico', 'Piscina'],
        googleMapsUrl: 'https://maps.google.com/?q=Jalcomulco+Veracruz'
      },
      {
        id: 'j-d1-2',
        day: 1,
        time: '02:00 PM – 05:30 PM',
        title: 'Rafting en Río Pescados (Sección Puente a Puente, Clase III)',
        description: 'Charla técnica de seguridad, chalecos certificados y cascos. Descenso en balsa de 12 km con rápidos continuos como "La Bruja", "El Remolino" y "El Zanjón". Adrenalina pura entre cañones selváticos.',
        location: 'Río Pescados / Antigua, Jalcomulco',
        coordinates: { lat: 19.3285, lng: -96.7582 },
        image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Rafting', 'Rápidos', 'Adrenalina'],
        googleMapsUrl: 'https://maps.google.com/?q=Rio+Pescados+Jalcomulco',
        costEstimate: 450,
        tips: ['Los guías toman fotos en los rápidos con cámaras GoPro y las venden al final.']
      },
      {
        id: 'j-d1-3',
        day: 1,
        time: '07:30 PM – 10:30 PM',
        title: 'Temazcal Nocturno y Asado Tropical con Cervezas',
        description: 'Sesión de temazcal con piedras volcánicas calientes y hierbas medicinales junto al río. Regaderazo de agua fresca, carne asada con plátanos machos fritos y fogata con estrellas.',
        location: 'Campamento Picocanoa, Jalcomulco',
        coordinates: { lat: 19.3312, lng: -96.7645 },
        image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
        duration: '3h 00m',
        tags: ['Temazcal', 'Fogata', 'Relax'],
        googleMapsUrl: 'https://maps.google.com/?q=Picocanoa+Rodavento',
        costEstimate: 250
      },
      {
        id: 'j-d2-1',
        day: 2,
        time: '08:30 AM – 01:30 PM',
        title: 'Chamba Remota frente al Río con Starlink (Patricio)',
        description: 'Patricio trabaja desde el deck de madera con vista directa al cauce del río con Starlink de 50 Mbps. Diego y Mich disfrutan de la tirolesa de 350 metros sobre el cañón o caminata al Cerro Acatepec.',
        location: 'Deck Río Pescados, Jalcomulco',
        coordinates: { lat: 19.3325, lng: -96.7621 },
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Coworking con Vista', 'Starlink', 'Café'],
        googleMapsUrl: 'https://maps.google.com/?q=Jalcomulco+Camp',
        workFriendly: true
      },
      {
        id: 'j-d2-2',
        day: 2,
        time: '02:30 PM – 06:30 PM',
        title: 'Aguas Termales de Apazapan y Pozas Sulfurosas',
        description: 'Traslado corto de 20 minutos al cañón vecino de Apazapan. Inmersión en las pozas naturales de agua termal templada rica en azufre y minerales, rodeadas de paredes de roca caliza y cascadas de manantial.',
        location: 'Baños Termales de Apazapan',
        coordinates: { lat: 19.3112, lng: -96.7115 },
        image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        distanceFromPrev: '18 km',
        driveTimeFromPrev: '25 min',
        tags: ['Aguas Termales', 'Minerales', 'Cañón'],
        googleMapsUrl: 'https://maps.google.com/?q=Aguas+Termales+Apazapan+Veracruz',
        costEstimate: 100
      },
      {
        id: 'j-d3-1',
        day: 3,
        time: '09:00 AM – 12:30 PM',
        title: 'Desayuno en Coatepec y Cascada de Texolo',
        description: 'Subida hacia el Pueblo Mágico de Coatepec para desayunar huevos tirados con frijoles negros y café de pluma en La Parroquia. Caminata al mirador de la monumental Cascada de Texolo (80 metros de caída).',
        location: 'Coatepec y Cascada de Texolo',
        coordinates: { lat: 19.4215, lng: -96.9582 },
        image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        distanceFromPrev: '28 km',
        driveTimeFromPrev: '35 min',
        tags: ['Cascada Gigante', 'Café Coatepec', 'Cultura'],
        googleMapsUrl: 'https://maps.google.com/?q=Cascada+Texolo+Coatepec',
        costEstimate: 140
      },
      {
        id: 'j-d3-2',
        day: 3,
        time: '01:30 PM – 06:30 PM',
        title: 'Retorno por Autopista Xalapa–Puebla',
        description: 'Retorno seguro por la autopista 140D con parada técnica en Perote para comprar quesos y carnes frías artesanales. Llegada antes de las 7 PM.',
        location: 'Autopista Perote → Puebla → CDMX',
        coordinates: { lat: 19.0435, lng: -98.0512 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Regreso', 'Autopista'],
        googleMapsUrl: 'https://maps.google.com/?q=Puebla+Mexico+Highway'
      }
    ],
    gastronomyHighlights: [
      {
        name: 'Tlalocada de Camarón de Río (Acamayas)',
        spot: 'Palapa Los Canoteros (Ribera de Jalcomulco)',
        description: 'Guiso caldoso de camarones gigantes de río con acuyo (hojasanta), epazote y chile chipotle seco.',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 240
      },
      {
        name: 'Mojarra al Mojo de Ajo con Tostones',
        spot: 'Restaurante El Pescador',
        description: 'Mojarra frita crujiente con ajo dorado, rodajas de naranja y plátanos macho fritos.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 180
      }
    ],
    workPlaces: [
      {
        name: 'Lounge Deck Picocanoa Rodavento',
        spotType: 'Open Air Coworking frente al Río',
        wifiDesc: 'Starlink satelital de 50 Mbps con tomas de corriente y servicio de barra',
        openHours: '07:30 AM – 10:00 PM',
        whyGood: 'El mejor lugar de todo el viaje para trabajar con sandalias escuchando el sonido del agua correr.'
      }
    ],
    packingChecklist: [
      {
        category: 'Esenciales de Río',
        items: ['Aqua shoes o tenis viejos que se puedan mojar y amarrar bien', 'Bloqueador solar biodegradable', 'Repelente de insectos ecológico', 'Licra de manga larga para protegerse del sol en la balsa']
      },
      {
        category: 'Para la Moto',
        items: ['Bolsa estanca (Dry Bag) impermeable para ropa y laptop', 'Lentes oscuros para carretera abierta']
      }
    ]
  },

  {
    id: 'san-joaquin-bucareli',
    number: 4,
    title: 'San Joaquín y Bucareli, Querétaro',
    subtitle: 'Sierra Gorda, cañones semidesérticos, bosques de pino, Ex Convento y tirolesas',
    destination: 'San Joaquín y Cañón de Bucareli',
    state: 'Querétaro',
    tagline: 'Uno de los contrastes más brutales: pasar de bosques de pino a 2,400m de altura al fondo árido y vertical del cañón de Bucareli.',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80', // dramatic canyon / mountains
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Paredes monumentales del Cañón del Río Extoraz en Bucareli'
      },
      {
        url: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1000&q=80',
        caption: 'Bosques espesos de pino y oyamel en Parque Nacional Campo Alegre'
      },
      {
        url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Misterioso Ex Convento de Bucareli fundado en 1897 aislado entre montañas'
      },
      {
        url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1000&q=80',
        caption: 'Gorditas de maíz quebrado con queso de rancho y cecina serrana en Bernal'
      }
    ],
    vibe: 'Épico, solitario y visualmente abrumador. Cielos despejados repletos de estrellas por la noche y cañones geológicos de película de día.',
    weatherSummary: {
      dayTemp: '16°C – 20°C',
      nightTemp: '3°C – 6°C',
      condition: 'Seco, soleado de día y frío intenso de montaña por la noche',
      altitude: '2,440 m.s.n.m. (Pueblo) / 1,200 m.s.n.m. (Cañón)'
    },
    logistics: {
      patricioOrigin: {
        location: 'Hacienda Cocoyoc, Morelos',
        distanceKm: 340,
        drivingTime: '4h 15m – 4h 40m',
        routeSummary: 'Cocoyoc → Tepoztlán / CDMX → Chamapa → Autopista México–Querétaro → Desviación San Juan del Río / Ezequiel Montes → Peña de Bernal → San Joaquín.'
      },
      michDiegoOrigin: {
        location: 'Interlomas, CDMX',
        distanceKm: 250,
        drivingTime: '3h 15m – 3h 40m',
        routeSummary: 'Chamapa–Lechería → Autopista México–Querétaro → Desviación San Juan del Río → Ezequiel Montes → Peña de Bernal → San Joaquín.'
      },
      meetingPoint: {
        name: 'Caseta de Tepotzotlán (Inicio Autopista México–Querétaro)',
        time: '07:30 AM (28 de Diciembre/Enero)',
        locationDesc: 'Salida norte de CDMX para librar el tráfico matutino y hacer escala juntos en Peña de Bernal a desayunar gorditas de maíz quebrado.',
        coordinates: { lat: 19.7212, lng: -99.2215 },
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Tepotzotlan+Mexico+Queretaro'
      }
    },
    motoVsCar: {
      motoScore: 82,
      carScore: 94,
      recommendedMode: 'car',
      verdictSummary: 'La camioneta es la reina de esta ruta. Bajar al fondo del Cañón de Bucareli implica terracería empinada con piedras sueltas y desniveles donde una camioneta 4x2 o 4x4 baja con total seguridad. En moto la subida a San Joaquín es asfalto de 10, pero la bajada al cañón requiere moto doble propósito (tipo BMW GS / Tenere) y buen manejo off-road.',
      asphaltCondition: {
        score: 3,
        description: 'Excelente autopista y carretera estatal pavimentada hasta San Joaquín. La bajada hacia Bucareli Extremo son 14 km de terracería compacta con piedra.',
        gravelAlert: true,
        unpavedKm: 14
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Ascenso a la Sierra Gorda con curvas cerradas de horquilla y pendiente pronunciada hacia el cañón del río Extoraz.',
        blindCurves: true,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '18°C',
        nightTemp: '4°C',
        rainRisk: 'Muy bajo (temporada seca)',
        motoGearNeeded: ['Ropa térmica completa nivel 2', 'Chamarra de invierno para moto', 'Pasamontañas cortavientos', 'Guantes térmicos con membrana']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En camioneta se transporta sin vibraciones severas; en moto la terracería sacude el equipaje.',
        campingGearCapacity: 'Vital llevar cobijas gruesas y sleeping bags de 0°C para la noche fría en Campo Alegre.',
        passengerFatigueScore: 3
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 220,
        tollsCarMXN: 440,
        fuelMotoMXN: 680,
        fuelCarMXN: 1350,
        maxKmWithoutGasStation: 55
      },
      prosMoto: [
        'La subida de Cadereyta a San Joaquín es una serpiente de asfalto perfecta',
        'Vistas panorámicas brutales desde el manillar hacia las peñas de la sierra'
      ],
      consMoto: [
        'Frío muy severo en la noche (3°C a 5°C) que cala si no se lleva equipo de invierno',
        'Los 14 km de terracería hacia Bucareli pueden ser desafiantes para motos de calle'
      ],
      prosCar: [
        'Tracción confiable para bajar y subir del cañón de Bucareli sin sustos',
        'Poder llevar leña seca, cobijas gruesas y tiendas de campaña de montaña'
      ],
      consCar: [
        'Tráfico en la México-Querétaro si no se sale temprano a las 7:30 AM'
      ]
    },
    budget: {
      tolls: { car: 440, moto: 220 },
      fuelEstimate: { car: 1350, moto: 680 },
      lodgingPerPerson2Nights: {
        camping: 250,
        hotel: 850,
        glamping: 1350
      },
      foodEstimatePerPerson: 700,
      activitiesPerPerson: 480,
      emergencyFundPerPerson: 250
    },
    lodgings: [
      {
        id: 'campamento-campo-alegre',
        name: 'Parque Nacional Campo Alegre (Cabañas y Camping)',
        type: 'Camping / Glamping',
        pricePerNightTotal: 650,
        pricePerPersonTotal: 433,
        image: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '20 Mbps en zona de administración',
        hasStarlink: false,
        workFriendlyRating: 3,
        description: 'Bosque protegido de oyamel y pino a 2,400 metros de altitud. Cabañas rústicas con chimeneas de piedra, mesas con asadores, baños limpios y vigilancia 24 hrs.',
        amenities: ['Chimenea en cabaña', 'Asadores', 'Área de fogata', 'Vigilancia 24/7', 'Cielo astronómico'],
        bookingTip: 'Llevar bolsas de dormir resistentes a 0°C si eligen acampar; la noche es muy fría.'
      },
      {
        id: 'hotel-san-joaquin-real',
        name: 'Hotel Boutique Real de San Joaquín',
        type: 'Hotel Boutique',
        pricePerNightTotal: 1250,
        pricePerPersonTotal: 833,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '45 Mbps (Fibra óptica)',
        hasStarlink: false,
        workFriendlyRating: 5,
        description: 'Hotel acogedor en el centro del Pueblo Mágico. Calefactores en habitación, camas con edredones de pluma, excelente Wi-Fi y restaurante con platillos serranos.',
        amenities: ['Calefacción', 'Wi-Fi 45 Mbps', 'Agua caliente al instante', 'Desayuno serrano incluido'],
        bookingTip: 'Excelente para asegurar sueño cálido y conexión sólida para trabajar.'
      }
    ],
    itinerary: [
      {
        id: 's-d1-1',
        day: 1,
        time: '07:30 AM – 11:30 AM',
        title: 'Escala en Peña de Bernal y Subida a San Joaquín',
        description: 'Encuentro en Tepotzotlán. Rodada ágil por la autopista 57 hacia San Juan del Río y desvío a Peña de Bernal. Parada de 45 min para desayunar gorditas de maíz quebrado con queso y café frente al monolito.',
        location: 'Peña de Bernal → San Joaquín, Qro.',
        coordinates: { lat: 20.7412, lng: -99.9412 },
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
        duration: '4h 00m',
        distanceFromPrev: '265 km',
        driveTimeFromPrev: '3h 30m',
        tags: ['Gorditas de Maíz', 'Monolito', 'Ruta Escénica'],
        googleMapsUrl: 'https://maps.google.com/?q=Peña+de+Bernal+Queretaro',
        costEstimate: 140
      },
      {
        id: 's-d1-2',
        day: 1,
        time: '12:30 PM – 04:00 PM',
        title: 'Montaje en Campo Alegre y Mirador La Crucita',
        description: 'Registro en cabaña o montaje en Campo Alegre bajo los pinos gigantes. Subida al Mirador La Crucita para admirar el mar de crestas de la Sierra Gorda tiñéndose de dorado con el atardecer.',
        location: 'Mirador La Crucita, San Joaquín',
        coordinates: { lat: 20.9182, lng: -99.5621 },
        image: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Bosque', 'Mirador', 'Puesta de Sol'],
        googleMapsUrl: 'https://maps.google.com/?q=Mirador+La+Crucita+San+Joaquin'
      },
      {
        id: 's-d1-3',
        day: 1,
        time: '07:30 PM – 10:30 PM',
        title: 'Fogata de Montaña y Observación Astronómica',
        description: 'Aire seco de diciembre/enero sin contaminación lumínica: uno de los cielos más poblados de estrellas de México. Fogata con malvaviscos, carne asada al carbón y plática entre amigos.',
        location: 'Parque Nacional Campo Alegre',
        coordinates: { lat: 20.9225, lng: -99.5582 },
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
        duration: '3h 00m',
        tags: ['Vía Láctea', 'Fogata', 'Estrellas'],
        googleMapsUrl: 'https://maps.google.com/?q=Campo+Alegre+San+Joaquin'
      },
      {
        id: 's-d2-1',
        day: 2,
        time: '08:30 AM – 01:00 PM',
        title: 'Chamba Matutina con Café Serrano (Patricio)',
        description: 'Patricio se conecta en Café La Casona de San Joaquín con Wi-Fi estable de 45 Mbps. Diego y Mich visitan la Zona Arqueológica de Ranas, antigua fortaleza chichimeca en la cima de la montaña.',
        location: 'San Joaquín Centro / Zona Arq. Ranas',
        coordinates: { lat: 20.9152, lng: -99.5652 },
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        duration: '4h 30m',
        tags: ['Coworking', 'Arqueología', 'Wi-Fi 45 Mbps'],
        googleMapsUrl: 'https://maps.google.com/?q=Zona+Arqueologica+Ranas+San+Joaquin',
        workFriendly: true
      },
      {
        id: 's-d2-2',
        day: 2,
        time: '01:30 PM – 06:30 PM',
        title: 'Descenso al Cañón de Bucareli y Circuito de Tirolesas',
        description: 'Descenso épico en camioneta al fondo del cañón del río Extoraz. Visita al solitario Ex Convento Franciscano de Bucareli (1897) y circuito de 8.5 km de tirolesas suspendidas a más de 150m sobre el cañón.',
        location: 'Bucareli Extremo y Ex Convento',
        coordinates: { lat: 21.0382, lng: -99.6212 },
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        distanceFromPrev: '22 km',
        driveTimeFromPrev: '50 min (terracería)',
        tags: ['Cañón Profundo', 'Tirolesas 8.5km', 'Ex Convento'],
        googleMapsUrl: 'https://maps.google.com/?q=Ex+Convento+de+Bucareli+Queretaro',
        costEstimate: 380,
        tips: ['Llevar calzado con suela de buen agarre para caminar en las rocas del cañón.']
      },
      {
        id: 's-d3-1',
        day: 3,
        time: '09:00 AM – 12:30 PM',
        title: 'Grutas de Los Herrera y Almuerzo de Barbacoa Serrana',
        description: 'Visita a las Grutas de Los Herrera con formaciones milenarias de estalagmitas y estalactitas iluminadas. Almuerzo de barbacoa de borrego en penca de maguey antes de enfilar el regreso.',
        location: 'Grutas de Los Herrera, San Joaquín',
        coordinates: { lat: 20.9252, lng: -99.5412 },
        image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        tags: ['Grutas', 'Barbacoa', 'Naturaleza'],
        googleMapsUrl: 'https://maps.google.com/?q=Grutas+de+los+Herrera+San+Joaquin',
        costEstimate: 160
      },
      {
        id: 's-d3-2',
        day: 3,
        time: '01:30 PM – 06:00 PM',
        title: 'Regreso por San Juan del Río y Autopista 57',
        description: 'Retorno en convoy librando las curvas serranas con luz de día y enlace fluido por la autopista México-Querétaro.',
        location: 'Autopista 57 → CDMX / Morelos',
        coordinates: { lat: 19.7212, lng: -99.2215 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '4h 30m',
        tags: ['Retorno', 'Convoy'],
        googleMapsUrl: 'https://maps.google.com/?q=Autopista+57+Mexico+Queretaro'
      }
    ],
    gastronomyHighlights: [
      {
        name: 'Gorditas de Maíz Quebrado con Chicharrón Prensado',
        spot: 'El Sabor de Bernal',
        description: 'Masa crujiente martajada rellena de chicharrón prensado guisado con guajillo y queso de cabra local.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 95
      },
      {
        name: 'Barbacoa Serrana en Penca de Maguey',
        spot: 'El Mirador de San Joaquín',
        description: 'Borrego cocinado 12 horas en pozo de tierra con pencas asadas, servido con consomé caliente bien especiado.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 220
      }
    ],
    workPlaces: [
      {
        name: 'Cafetería & Restaurante La Casona',
        spotType: 'Cafetería Colonial',
        wifiDesc: '45 Mbps de fibra con tomas de corriente y chimenea encendida',
        openHours: '08:00 AM – 09:00 PM',
        whyGood: 'Súper acogedor, personal amable que no presiona y café recién colado sin parar.'
      }
    ],
    packingChecklist: [
      {
        category: 'Para el Frío Nocturno',
        items: ['Chamarra de pluma o abrigo grueso de invierno', 'Gorro térmico y guantes para la noche a 3°C', 'Sleeping bag de 0°C si acampan en Campo Alegre']
      },
      {
        category: 'Para Bucareli',
        items: ['Tenis de senderismo con buen dibujo de suela', 'Gorra y bloqueador solar (el cañón es muy soleado de día)']
      }
    ]
  },

  {
    id: 'combo-hidalgo',
    number: 5,
    title: 'Combo Hidalgo (Kinjua + Mineral del Chico)',
    subtitle: 'Pozas termales azul turquesa en barranca semidesértica + bosque de oyameles',
    destination: 'Manantiales Kinjua y Parque Nacional El Chico',
    state: 'Hidalgo',
    tagline: 'La fusión más diplomática y económica: cumple el sueño de Diego (pozas azul eléctrico de Kinjua) y el de Mich (bosque de El Chico).',
    heroImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80', // dense misty pine forest
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pozas escalonadas de agua termal azul turquesa brillante en Manantiales Kinjua'
      },
      {
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Oyameles gigantes envueltos en niebla mística en el Parque Nacional El Chico'
      },
      {
        url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1000&q=80',
        caption: 'Cabañas alpinas de madera frente al espejo de agua de la Presa El Cedral'
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pastes tradicionales mineros calientes y barbacoa de horno de Actopan'
      }
    ],
    vibe: 'Contraste total y diplomacia. Pasas de nadar en agua tibia color turquesa dentro de un cañón seco a prender la chimenea en un bosque alpino.',
    weatherSummary: {
      dayTemp: '22°C (Kinjua) / 15°C (El Chico)',
      nightTemp: '2°C – 5°C (Noches en El Chico)',
      condition: 'Oasis cálido en barranca de día; frío de montaña alpina de noche',
      altitude: '1,400 m.s.n.m. (Kinjua) / 2,800 m.s.n.m. (El Chico)'
    },
    logistics: {
      patricioOrigin: {
        location: 'Hacienda Cocoyoc, Morelos',
        distanceKm: 220,
        drivingTime: '2h 45m – 3h 10m a Pachuca',
        routeSummary: 'Cocoyoc → Tepoztlán / CDMX → Circuito Exterior Mexiquense → Autopista México–Pachuca → Entrada Sur Pachuca.'
      },
      michDiegoOrigin: {
        location: 'Interlomas, CDMX',
        distanceKm: 135,
        drivingTime: '1h 50m – 2h 15m a Pachuca',
        routeSummary: 'Chamapa–Lechería → Circuito Exterior Mexiquense → Autopista México–Pachuca → Entrada Sur Pachuca.'
      },
      meetingPoint: {
        name: 'Entrada Sur de Pachuca (Blvd. Colosio / Zona Plateada)',
        time: '07:30 AM (28 de Diciembre/Enero)',
        locationDesc: 'Punto de reunión moderno con OXXO, Starbucks y gasolinera para salir juntos rumbo a Actopan y los manantiales.',
        coordinates: { lat: 20.0812, lng: -98.7712 },
        googleMapsUrl: 'https://maps.google.com/?q=Zona+Plateada+Pachuca'
      }
    },
    motoVsCar: {
      motoScore: 70,
      carScore: 98,
      recommendedMode: 'car',
      verdictSummary: '¡CAMIONETA RECOMENDADA AL 100%! El acceso a Manantiales Kinjua incluye casi 1 hora de terracería con piedra suelta, pendientes empinadas y vados donde un auto convencional o camioneta pasa sin problema, mientras que en moto de calle es un martirio. Además, en Kinjua no hay señal: la camioneta permite ir y regresar a dormir a El Chico con Wi-Fi Starlink garantizado para la chamba.',
      asphaltCondition: {
        score: 3,
        description: 'Autopistas excelentes hasta Actopan. De Cardonal hacia Kinjua son 18 km de terracería con polvo y piedra suelta. La carretera Pachuca-Mineral del Chico es asfalto de curvas cerradas en buen estado.',
        gravelAlert: true,
        unpavedKm: 18
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'La subida de Pachuca a Mineral del Chico tiene curvas de herradura pronunciadas en subida boscosa. Terracería pesada en Kinjua.',
        blindCurves: true,
        fogRisk: 'Alto'
      },
      weatherExposure: {
        dayTemp: '22°C (Kinjua) / 14°C (El Chico)',
        nightTemp: '2°C (El Chico)',
        rainRisk: 'Bajo, pero heladas nocturnas posibles',
        motoGearNeeded: ['Equipo de invierno extremo', 'Botas off-road para la terracería de Kinjua', 'Capas térmicas dobles']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Vital proteger de las vibraciones en la terracería de Kinjua.',
        campingGearCapacity: 'Ideal en cajuela para llevar leña, cobijas pesadas y bolsas térmicas.',
        passengerFatigueScore: 2
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 180,
        tollsCarMXN: 360,
        fuelMotoMXN: 480,
        fuelCarMXN: 980,
        maxKmWithoutGasStation: 45
      },
      prosMoto: [
        'Curvas espectaculares entre los peñascos de Mineral del Chico',
        'Costo de casetas bajísimo (menos de $200 MXN)'
      ],
      consMoto: [
        'La terracería de Kinjua con piedras sueltas es de alto riesgo para motos que no sean enduro/adventure',
        'Noche gélida a 2°C en El Chico que hace muy dura la rodada nocturna'
      ],
      prosCar: [
        'Tracción perfecta para la terracería de Kinjua sin arriesgar caídas',
        'Permite visitar Kinjua de día y dormir comodísimos en cabaña con chimenea en El Chico',
        'Transporte seguro de computadoras y equipo de abrigo pesado'
      ],
      consCar: [
        'Curvas estrechas al entrar al pueblo de Mineral del Chico'
      ]
    },
    budget: {
      tolls: { car: 360, moto: 180 },
      fuelEstimate: { car: 980, moto: 480 },
      lodgingPerPerson2Nights: {
        camping: 280,
        hotel: 750,
        glamping: 1250
      },
      foodEstimatePerPerson: 650,
      activitiesPerPerson: 380,
      emergencyFundPerPerson: 200
    },
    lodgings: [
      {
        id: 'posada-del-castillo',
        name: 'Hotel Posada del Castillo (Mineral del Chico)',
        type: 'Hotel Boutique',
        pricePerNightTotal: 1200,
        pricePerPersonTotal: 800,
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '50 Mbps (Starlink dedicado)',
        hasStarlink: true,
        workFriendlyRating: 5,
        description: 'Casona estilo alpino con chimeneas de leña en cada habitación, edredones térmicos, agua hirviendo y Starlink para videollamadas fluidas.',
        amenities: ['Starlink Wi-Fi', 'Chimenea en cuarto', 'Agua caliente presurizada', 'Restaurante de montaña'],
        bookingTip: 'La mejor base de operaciones para garantizar Wi-Fi matutino sin estrés.'
      },
      {
        id: 'cabañas-presa-el-cedral',
        name: 'Cabañas Presa El Cedral (Parque Nacional)',
        type: 'Cabaña Alpina',
        pricePerNightTotal: 900,
        pricePerPersonTotal: 600,
        image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
        wifiSpeed: '25 Mbps',
        hasStarlink: false,
        workFriendlyRating: 4,
        description: 'Cabañas de madera rústicas a orillas de la Presa El Cedral. Paseos en lancha, tirolesas sobre el lago y fogateros privados frente al agua.',
        amenities: ['Lago a unos pasos', 'Chimenea de leña', 'Asadores', 'Renta de lanchas'],
        bookingTip: 'Comprar leña seca adicional con los ejidatarios al llegar ($80 el tercio).'
      }
    ],
    itinerary: [
      {
        id: 'h-d1-1',
        day: 1,
        time: '07:30 AM – 10:00 AM',
        title: 'Encuentro en Pachuca y Desayuno de Barbacoa en Actopan',
        description: 'Reunión en Zona Plateada Pachuca y trayecto ágil hacia Actopan. Parada en el Mercado de Barbacoa tradicional: tacos de espaldilla recién salida del horno de tierra con consomé caliente y pulque curado.',
        location: 'Actopan, Hidalgo',
        coordinates: { lat: 20.2682, lng: -98.9412 },
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        duration: '2h 30m',
        distanceFromPrev: '145 km',
        driveTimeFromPrev: '2h 00m',
        tags: ['Barbacoa de Horno', 'Desayuno Hidalguense'],
        googleMapsUrl: 'https://maps.google.com/?q=Mercado+Actopan+Barbacoa',
        costEstimate: 160
      },
      {
        id: 'h-d1-2',
        day: 1,
        time: '10:30 AM – 03:30 PM',
        title: 'Expedición a Manantiales Kinjua (Pozas Turquesa)',
        description: 'Descenso por la barranca de Cardonal hasta el cañón semidesértico de Kinjua. Nado en las pozas escalonadas de agua termal tibia (28°C) azul turquesa brillante que nacen de las cuevas de roca caliza.',
        location: 'Manantiales Kinjua, Cardonal, Hgo.',
        coordinates: { lat: 20.6125, lng: -99.0412 },
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        distanceFromPrev: '48 km (incluye terracería)',
        driveTimeFromPrev: '1h 30m',
        tags: ['Pozas Azul Turquesa', 'Agua Termal', 'Oasis'],
        googleMapsUrl: 'https://maps.google.com/?q=Manantiales+Kinjua+Hidalgo',
        costEstimate: 120,
        tips: ['Llevar efectivo; no hay cajeros ni señal en el cañón.']
      },
      {
        id: 'h-d1-3',
        day: 1,
        time: '04:00 PM – 07:30 PM',
        title: 'Subida al Bosque de Mineral del Chico y Chimenea',
        description: 'Salida del cañón y ascenso a los bosques de oyamel del Parque Nacional El Chico. Llegada a la cabaña, encendido de la chimenea de leña y cena caliente de trucha al pastor en el pueblo.',
        location: 'Presa El Cedral / Mineral del Chico',
        coordinates: { lat: 20.1852, lng: -98.7112 },
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        distanceFromPrev: '68 km',
        driveTimeFromPrev: '1h 45m',
        tags: ['Bosque de Oyamel', 'Chimenea', 'Montaña'],
        googleMapsUrl: 'https://maps.google.com/?q=Mineral+del+Chico+Hidalgo',
        costEstimate: 180
      },
      {
        id: 'h-d2-1',
        day: 2,
        time: '08:30 AM – 01:30 PM',
        title: 'Chamba Matutina con Starlink (Patricio) + Mirador Peña del Cuervo',
        description: 'Patricio trabaja conectado con Starlink de 50 Mbps desde Hotel Posada del Castillo. Diego y Mich suben al Mirador Peña del Cuervo para ver el mar de niebla sobre los picos de roca.',
        location: 'Mineral del Chico Centro / Peña del Cuervo',
        coordinates: { lat: 20.2152, lng: -98.7282 },
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        duration: '5h 00m',
        tags: ['Coworking Starlink', 'Mirador 360', 'Niebla'],
        googleMapsUrl: 'https://maps.google.com/?q=Peña+del+Cuervo+Mineral+del+Chico',
        workFriendly: true
      },
      {
        id: 'h-d2-2',
        day: 2,
        time: '02:00 PM – 06:30 PM',
        title: 'Vía Ferrata en Peña La Tanda o Tirolesas en El Cedral',
        description: 'Actividad de aventura extrema escalando los peldaños de acero de la Vía Ferrata en la Peña La Tanda a más de 200m de altura, o paseo en lancha y tirolesa sobre la Presa El Cedral.',
        location: 'Parque Nacional El Chico',
        coordinates: { lat: 20.1982, lng: -98.7182 },
        image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
        duration: '4h 30m',
        tags: ['Vía Ferrata', 'Aventura', 'Presa El Cedral'],
        googleMapsUrl: 'https://maps.google.com/?q=Via+Ferrata+Mineral+del+Chico',
        costEstimate: 450
      },
      {
        id: 'h-d3-1',
        day: 3,
        time: '09:30 AM – 01:00 PM',
        title: 'Pastes Mineros en Real del Monte y Museo Mina de Acosta',
        description: 'Paseo por el Pueblo Mágico vecino de Real del Monte. Degustación de pastes calientes recién horneados (papa con carne y poro, frijol con chorizo, manzana) y recorrido en el socavón de la mina.',
        location: 'Real del Monte, Hidalgo',
        coordinates: { lat: 20.1412, lng: -98.6712 },
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        duration: '3h 30m',
        distanceFromPrev: '15 km',
        driveTimeFromPrev: '20 min',
        tags: ['Pastes Mineros', 'Mina Histórica', 'Pueblo Mágico'],
        googleMapsUrl: 'https://maps.google.com/?q=Real+del+Monte+Hidalgo',
        costEstimate: 140
      },
      {
        id: 'h-d3-2',
        day: 3,
        time: '01:30 PM – 04:30 PM',
        title: 'Retorno Express a CDMX e Interlomas / Cocoyoc',
        description: 'El regreso más corto de todas las rutas: solo 1.5 horas de autopista recta hasta CDMX y 2.5 horas a Cocoyoc sin peajes pesados.',
        location: 'Autopista Pachuca → CDMX / Morelos',
        coordinates: { lat: 19.6892, lng: -98.8821 },
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        duration: '3h 00m',
        tags: ['Retorno Rápido', 'Autopista'],
        googleMapsUrl: 'https://maps.google.com/?q=Autopista+Mexico+Pachuca'
      }
    ],
    gastronomyHighlights: [
      {
        name: 'Barbacoa de Hoyo con Consomé de Borrego',
        spot: 'El Carnero de Actopan',
        description: 'La cuna de la barbacoa en México: cocida 14 horas con leña de mezquite y penca de maguey.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 200
      },
      {
        name: 'Pastes Tradicionales de Papa con Carne y Poro',
        spot: 'Pastes El Billar (Real del Monte)',
        description: 'Receta traída por los mineros córnicos en 1824, masa hojaldrada crujiente con pimienta negra molida.',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        avgPriceMXN: 35
      }
    ],
    workPlaces: [
      {
        name: 'Hotel Posada del Castillo Lobby & Bar',
        spotType: 'Salón Rústico con Chimenea',
        wifiDesc: 'Starlink de 50 Mbps dedicado con tomas de corriente y café de olla de cortesía',
        openHours: '08:00 AM – 10:00 PM',
        whyGood: 'Wi-Fi rápido y confiable sin caídas para juntas remotas mientras contemplas el bosque de niebla.'
      }
    ],
    packingChecklist: [
      {
        category: 'Ropa Bipolar (Pozas + Nieve)',
        items: ['Traje de baño para las pozas termales de Kinjua', 'Toalla de microfibra de secado rápido', 'Chamarra térmica pesada para las noches en El Chico (2°C)', 'Gorro de lana y bufanda']
      },
      {
        category: 'Para la Terracería',
        items: ['Efectivo en billetes pequeños (en Kinjua no hay terminal ni señal)', 'Bolsas herméticas para polvo en la barranca']
      }
    ]
  }
];
