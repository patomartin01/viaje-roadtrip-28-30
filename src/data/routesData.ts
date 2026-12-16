import type { RouteOption } from '../types/trip';

export const ROUTES_DATA: RouteOption[] = [
  {
    id: 'ruta-1',
    number: 1,
    title: 'Ruta 1 · Cuetzalan del Progreso',
    subtitle: 'Sierra Mágica, Cavernas Subterráneas y Bosque de Niebla',
    destination: 'Cuetzalan del Progreso',
    state: 'Puebla',
    tagline: 'Niebla mística, cascadas selváticas y pozas cristalinas',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Centro_de_Cuetzalan_de_noche.jpg?width=1200',
    gallery: [
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Cuetzalan_-_Centro.jpg?width=1000',
        caption: 'Calles empedradas y arquitectura colonial envuelta en bruma'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cascada_coraz%C3%B3n_del_bosque,_Cuetzalan,_Puebla.jpg?width=1000',
        caption: 'Cascadas selváticas y pozas de agua cristalina'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Camino_a_la_Iglesia_de_los_jarritos.jpg?width=1000',
        caption: 'Camino empedrado hacia la Iglesia de los Jarritos'
      }
    ],
    vibe: 'Místico, cafetalero, cascadas exuberantes y gastronomía indígena nahua',
    weatherSummary: {
      dayTemp: '18°C – 22°C',
      nightTemp: '11°C – 14°C',
      condition: 'Templado húmedo con niebla vespertina y chipi-chipi',
      altitude: '1,000 msnm'
    },
    logistics: {
      interlomas: {
        distanceKm: 298,
        drivingTime: '4h 15m',
        routeSummary: 'Chamapa-Lechería → Arco Norte / México-Puebla → Amozoc-Perote → Teziutlán → Cuetzalan (MEX-575)',
        tollsOneWayCar: 490,
        tollsOneWayMoto: 245,
        fuelRoundtripCar: 1450,
        fuelRoundtripMoto: 720
      },
      cocoyoc: {
        distanceKm: 265,
        drivingTime: '3h 30m',
        routeSummary: 'Autopista Siglo XXI (Cuautla-Atlixco-Puebla) → Libramiento Perote → Zaragoza → Cuetzalan',
        tollsOneWayCar: 385,
        tollsOneWayMoto: 192,
        fuelRoundtripCar: 1300,
        fuelRoundtripMoto: 650
      },
      dualConvergencia: {
        meetingPointName: 'Caseta Amozoc / Oxxo Gasolinera',
        meetingPointDesc: 'Enlace de la autopista Puebla-Orizaba con Perote. Punto medio con baños, café y combustible.',
        kmPatricio: 128,
        kmMichDiego: 152,
        estimatedHour: '09:00 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Amozoc+Puebla'
      }
    },
    motoVsCar: {
      motoScore: 82,
      carScore: 88,
      recommendedMode: 'car',
      verdictSummary: 'Gran balance. La carretera de Zaragoza a Cuetzalan tiene curvas serranas adictivas, pero el adoquín mojado del centro histórico y el chipi-chipi repentino favorecen viajar en camioneta o coche con equipo protegido.',
      asphaltCondition: {
        score: 4,
        description: 'Autopista de cuota excelente al 85%. Los últimos 42 km son carretera serrana con pavimento húmedo y bacheo ocasional.',
        gravelAlert: false,
        unpavedKm: 2
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Trazos sinuosos con peralte cerrado y visibilidad reducida por niebla vespertina.',
        blindCurves: true,
        fogRisk: 'Alto'
      },
      weatherExposure: {
        dayTemp: '20°C',
        nightTemp: '12°C',
        rainRisk: 'Moderado (neblina húmeda)',
        motoGearNeeded: ['Chamarra impermeable', 'Pinlock en casco', 'Cubrebotas de lluvia']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En coche van seguras y secas en cajuela; en moto es indispensable dry-bag estanco.',
        campingGearCapacity: 'Sobrada para 3 personas en cajuela',
        passengerFatigueScore: 3
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 245,
        tollsCarMXN: 490,
        fuelMotoMXN: 720,
        fuelCarMXN: 1450,
        maxKmWithoutGasStation: 42
      },
      prosMoto: [
        'Curvas fluidas en el descenso de Zaragoza con paisajes de bosque',
        'Fácil maniobra en las calles angostas del centro'
      ],
      consMoto: [
        'Adoquín resbaladizo con lluvia ligera en el centro',
        'Bancos de niebla cierran visibilidad a partir de las 5:00 PM'
      ],
      prosCar: [
        'Protección total de computadoras y equipaje para trabajo remoto',
        'Comodidad para los 3 pasajeros platicando y compartiendo gastos'
      ],
      consCar: [
        'Estacionarse en el centro histórico requiere buscar pensión privada'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 850,
      camping2NightsAvgPerPerson: 400,
      food3DaysPerPerson: 750,
      activitiesAvgPerPerson: 450
    },
    options: {
      mustDoHighlights: [
        {
          id: 'c-1',
          title: 'Cascada El Salto y Gruta Chichicazapan',
          category: 'Naturaleza',
          description: 'Caída de agua de 35 metros con poza cristalina subterránea. Se nada dentro de la gruta con chaleco salvavidas y lámparas de carburo.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cascada_coraz%C3%B3n_del_bosque,_Cuetzalan,_Puebla.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cascada_coraz%C3%B3n_del_bosque,_Cuetzalan,_Puebla.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cuetzalan_y_sus_profundidades.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cuetzalan_Puebla_with_moon.jpg?width=1000'
          ],
          duration: '3h 30m',
          costEstimate: 180,
          highlightNote: 'Llevar escarpines o tenis que se puedan mojar; el agua está fresca pero limpia.',
          googleMapsUrl: 'https://maps.google.com/?q=Gruta+Chichicazapan+Cuetzalan',
          whatToExpect: 'Descenso por senderos de helechos gigantes hasta la bóveda caliza. Nadar en la poza subterránea con ecos y agua mineral.',
          bestTime: '11:00 AM – 2:30 PM (mayor filtración de luz en la caverna)',
          gearNeeded: 'Aquashoes o tenis con tracción, bolsa seca para celular y toalla de microfibra'
        },
        {
          id: 'c-2',
          title: 'Pozas de Las Hamacas y Cañón del Río',
          category: 'Aguas Termales',
          description: 'Serie de pozas naturales escalonadas de agua verde esmeralda rodeadas de roca caliza y vegetación de selva de niebla.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cuetzalan%2C_Puebla.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cuetzalan%2C_Puebla.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cuetzalan_y_sus_profundidades.jpg?width=1000'
          ],
          duration: '3h 00m',
          costEstimate: 120,
          highlightNote: 'Excelente para pasar la tarde y relajarse después de la jornada de trabajo.',
          googleMapsUrl: 'https://maps.google.com/?q=Las+Hamacas+Cuetzalan',
          whatToExpect: 'Pozas de profundidad variable entre 1 y 3 metros, ideales para nadar y descansar en repisas de piedra.',
          bestTime: '12:30 PM – 4:00 PM',
          gearNeeded: 'Traje de baño, protector solar biodegradable y sandalias de río'
        },
        {
          id: 'c-3',
          title: 'Zona Arqueológica de Yohualichan',
          category: 'Cultura / Pueblo',
          description: 'Vestigios totonacas hermanos de El Tajín, famosos por sus templos piramidales con nichos ceremoniales únicos en Puebla.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_la_zona_arqueol%C3%B3gica_de_Yohualichan_Cuetzalan,_Puebla,_2021.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_la_zona_arqueol%C3%B3gica_de_Yohualichan_Cuetzalan,_Puebla,_2021.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Yohualichan_zona_arqueol%C3%B3gica_02.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Zona_Arqueol%C3%B3gica_de_Yohualichan.JPG?width=1000'
          ],
          duration: '2h 00m',
          costEstimate: 95,
          highlightNote: 'A 20 minutos del centro de Cuetzalan en camino pavimentado rodeado de cafetales.',
          googleMapsUrl: 'https://maps.google.com/?q=Yohualichan+Zona+Arqueologica',
          whatToExpect: 'Estructuras piramidales de piedra pulida con nichos profundos sobre una explanada verde silenciosa.',
          bestTime: '09:30 AM – 11:30 AM (cielos abiertos antes de la bruma vespertina)',
          gearNeeded: 'Calzado para caminar en pasto y tierra, sombrero y efectivo para entrada INAH'
        },
        {
          id: 'c-4',
          title: 'Centro Histórico, Calzada de Guadalupe y Mercado de Artesanías',
          category: 'Cultura / Pueblo',
          description: 'Calles empedradas con pendientes pronunciadas, arquitectura vernácula con techos de teja y textiles bordados tradicionales.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_de_Cuetzal%C3%A1n,_Puebla.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_de_Cuetzal%C3%A1n,_Puebla.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Cuetzalan_v2.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Camino_a_la_Iglesia_de_los_jarritos.jpg?width=1000'
          ],
          duration: '2h 30m',
          costEstimate: 0,
          highlightNote: 'Ideal para la tarde-noche; probar los licores de yolixpa y café local.',
          googleMapsUrl: 'https://maps.google.com/?q=Zocalo+Cuetzalan+Puebla',
          whatToExpect: 'Ambiente colonial serrano con niebla cayendo entre faroles, iglesias góticas y cafeterías de barista.',
          bestTime: '05:00 PM – 08:30 PM',
          gearNeeded: 'Chamarra abrigadora o impermeable y calzado con buena suela para adoquín húmedo'
        }
      ],
      lodgings: [
        {
          id: 'posada-cuetzalan',
          name: 'Posada Cuetzalan Colonial',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1250,
          pricePerPersonTotal: 833,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_antigua_en_Cuetzalan,_Puebla.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_antigua_en_Cuetzalan,_Puebla.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Nighttime_Scene_-_Cuetzalan_del_Progreso_-_Puebla_-_Mexico_-_December_2024.jpg?width=1000'
          ],
          wifiSpeed: '120 Mbps (Fibra óptica Telmex)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Casona colonial con patio central de cantera a dos cuadras del zócalo. Habitaciones con escritorio de madera maciza, conexión por fibra óptica y estacionamiento cerrado seguro.',
          amenities: ['Fibra óptica 120 Mbps', 'Escritorio de trabajo', 'Estacionamiento privado', 'Café de cortesía', 'Agua caliente presurizada'],
          bookingTip: 'Excelente ubicación para salir a cenar a pie sin mover el coche de la pensión privada.',
          roomType: 'Habitación Triple Superior (3 camas o King + Individual)',
          exactLocationNote: 'A 2 cuadras del zócalo de Cuetzalan sobre calle Zaragoza'
        },
        {
          id: 'cabanas-tosepan',
          name: 'Cabañas Ecoturísticas Tosepan Kali',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1400,
          pricePerPersonTotal: 933,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/CafeteriaTosepanCuetzalan20221230_ohs01.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/CafeteriaTosepanCuetzalan20221230_ohs01.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Sierra_Norte_de_Puebla_Tecoltemi.png?width=1000'
          ],
          wifiSpeed: '80 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Complejo de bioconstrucción en bambú y piedra operado por la cooperativa indígena Tosepan. Cuenta con alberca natural, spa de temazcal y cafetería de especialidad con Starlink.',
          amenities: ['Starlink verificado', 'Alberca natural', 'Restaurante orgánico', 'Senderos botánicos', 'Estacionamiento vigilado'],
          bookingTip: 'Ambiente de paz total inmerso en la vegetación de niebla; ideal para desconectar y enfocarse.',
          roomType: 'Cabaña de Bambú y Adobe con terraza',
          exactLocationNote: 'Km 1.5 Carretera Cuetzalan-San Miguel Tzinacapan'
        },
        {
          id: 'hotel-la-casa-de-piedra',
          name: 'Hotel La Casa de Piedra',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Cuetzalan_-_Centro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Ciudad_de_Cuetzalan_-_Centro.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_antigua_en_Cuetzalan,_Puebla.jpg?width=1000'
          ],
          wifiSpeed: '60 Mbps',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Hotel con muros de mampostería tradicional y balcones de hierro forjado frente al Santuario de Guadalupe.',
          amenities: ['Wi-Fi 60 Mbps', 'Restaurante con vista', 'Estacionamiento', 'TV satelital'],
          bookingTip: 'La terraza ofrece las mejores fotos panorámicas del atardecer con niebla.',
          roomType: 'Suite Familiar con vista al atrio',
          exactLocationNote: 'Frente al Santuario de Guadalupe'
        },
        {
          id: 'glamping-aldea-campestre',
          name: 'Glamping & Eco-Domes La Ceiba',
          type: 'Glamping',
          pricePerNightTotal: 950,
          pricePerPersonTotal: 633,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caba%C3%B1as_del_%C3%A1rbol%2C_Acaxochitl%C3%A1n%2C_Hidalgo.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Caba%C3%B1as_del_%C3%A1rbol%2C_Acaxochitl%C3%A1n%2C_Hidalgo.jpg?width=1000'
          ],
          wifiSpeed: '50 Mbps (Starlink)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Domos geodésicos entre cafetales con cama king size, baño privado y fogatero exterior para observar las estrellas.',
          amenities: ['Starlink satelital', 'Fogatero privado', 'Baño caliente', 'Desayuno campestre'],
          bookingTip: 'Llevar sudadera caliente para la noche; la fogata con bombones está incluida.',
          roomType: 'Domo Geodésico con deck privado',
          exactLocationNote: 'Camino a Yohualichan km 3'
        }
      ],
      gastronomy: [
        {
          name: 'Tlayoyos de Alberjón con Pipián y Queso Añejo',
          spot: 'Restaurante La Peña Real (Zócalo)',
          description: 'Masa de maíz azul rellena de alberjón sazonado con hoja de aguacate, fritos ligeramente en comal y bañados en pipián verde de pepita.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mercado_de_Xochimilco_-_Tlacoyos.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mercado_de_Xochimilco_-_Tlacoyos.jpg?width=800'
          ],
          avgPriceMXN: 65,
          specialties: ['Tlayoyos de alberjón', 'Pipián verde de pepita', 'Queso fresco de rancho']
        },
        {
          name: 'Mole Serrano de Hongos y Chiltepín',
          spot: 'Fonda Tradicional Doña Lupita',
          description: 'Receta prehispánica nahua cocinada en cazuela de barro con hongos de recolección local, chile chiltepín seco y tortillas de maíz nixtamalizado al comal.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mole_poblano.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mole_poblano.jpg?width=800',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mole_poblano_de_guajolote.jpg?width=800'
          ],
          avgPriceMXN: 140,
          specialties: ['Mole de hongos de lluvia', 'Pollo de rancho al chiltepín', 'Tortillas hechas a mano']
        },
        {
          name: 'Café de Altura Tosepan & Pan de Canela en Horno de Leña',
          spot: 'Cafetería de Especialidad Tosepan Titataniske',
          description: 'Extracción de café arábica lavado cultivado bajo sombra de niebla a 1,100 msnm, acompañado de pan de rosca espolvoreado con azúcar y canela recién horneado.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/CafeteriaTosepanCuetzalan20221230_ohs01.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/CafeteriaTosepanCuetzalan20221230_ohs01.jpg?width=800'
          ],
          avgPriceMXN: 55,
          specialties: ['Espresso arábica lavado', 'Pan de canela en leña', 'Degustación de yolixpa']
        },
        {
          name: 'Cecina Ahumada con Enchiladas Verdes y Frijoles Criollos',
          spot: 'Restaurante El Patio Serrano',
          description: 'Carne de res tasajeada y ahumada con leña de encino, servida con enchiladas dobladitas en salsa de tomatillo y frijoles negros de olla.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enchiladas_verdes_caseras.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Enchiladas_verdes_caseras.jpg?width=800'
          ],
          avgPriceMXN: 165,
          specialties: ['Cecina tasajeada ahumada', 'Enchiladas en salsa de tomatillo', 'Frijoles negros de olla']
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Posada Cuetzalan (Fibra 120 Mbps) / Cabañas Tosepan (Starlink)',
      speedMbps: '120 Mbps Fibra / 80 Mbps Starlink',
      scheduleFitNote: 'Excelente conectividad tanto en el centro como en las cabañas ecológicas. El horario de 9:00 AM a 1:00 PM permite trabajar con holgura antes de salir a cascadas.'
    },
    packingItems: {
      motoEssentials: ['Traje impermeable de dos piezas', 'Guantes térmicos ligeros', 'Mochila o maletas estancas (dry-bags)'],
      carEssentials: ['Sombrilla o paraguas grande', 'Cargador de auto multipuerto', 'Calzado cerrado para lodo'],
      general: ['Chamarra de lluvia / rompevientos', 'Aquashoes o tenis para mojar', 'Efectivo en billetes chicos (pocas terminales)']
    }
  },
  {
    id: 'ruta-2',
    number: 2,
    title: 'Ruta 2 · Xicotepec & Necaxa',
    subtitle: 'La Ruta del Café, Embalses Históricos y Cascadas Secretas',
    destination: 'Xicotepec de Juárez & Presa de Necaxa',
    state: 'Puebla',
    tagline: 'Gargantas de río, aroma a café tostado y curvas perfectas',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam08.JPG?width=1200',
    gallery: [
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam03.JPG?width=1000',
        caption: 'Embalse de la presa de Necaxa rodeado de cañones y vegetación'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/20260209_161105_Centro_del_pueblo_m%C3%A1gico_de_Xicotepec_de_Ju%C3%A1rez._Puebla_M%C3%A9xico.jpg?width=1000',
        caption: 'Centro histórico colonial de Xicotepec de Juárez'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hidroel%C3%A9ctrica_Necaxa_-_panoramio_(1).jpg?width=1000',
        caption: 'Cantiles y saltos de agua del complejo hidroeléctrico de Necaxa'
      }
    ],
    vibe: 'Gargantas profundas, miradores de presa, aroma a café tostado y curvas perfectas',
    weatherSummary: {
      dayTemp: '20°C – 24°C',
      nightTemp: '12°C – 15°C',
      condition: 'Cálido subhúmedo de montaña con brisas frescas',
      altitude: '1,180 msnm'
    },
    logistics: {
      interlomas: {
        distanceKm: 198,
        drivingTime: '2h 45m',
        routeSummary: 'Autopista México-Pachuca → Tulancingo → Autopista México-Tuxpan (MEX-132D) → Xicotepec',
        tollsOneWayCar: 310,
        tollsOneWayMoto: 155,
        fuelRoundtripCar: 1050,
        fuelRoundtripMoto: 520
      },
      cocoyoc: {
        distanceKm: 255,
        drivingTime: '3h 25m',
        routeSummary: 'Autopista Siglo XXI / La Pera-Cuautla → Arco Norte tramo Tulancingo → MEX-132D Tuxpan → Xicotepec',
        tollsOneWayCar: 410,
        tollsOneWayMoto: 205,
        fuelRoundtripCar: 1350,
        fuelRoundtripMoto: 670
      },
      dualConvergencia: {
        meetingPointName: 'Parador Turístico San Alejo (Tulancingo)',
        meetingPointDesc: 'Sobre la autopista México-Tuxpan. Estación Shell con tienda de conveniencia, café caliente y amplio espacio de parqueo.',
        kmPatricio: 120,
        kmMichDiego: 145,
        estimatedHour: '08:45 AM',
        googleMapsUrl: 'https://maps.google.com/?q=San+Alejo+Tulancingo+Gasolinera'
      }
    },
    motoVsCar: {
      motoScore: 94,
      carScore: 90,
      recommendedMode: 'moto',
      verdictSummary: 'Ruta dorada para motociclismo. La autopista México-Tuxpan nueva es una obra maestra de ingeniería con viaductos, túneles iluminados y asfalto de clase mundial. En coche es igualmente placentera, rápida y muy segura.',
      asphaltCondition: {
        score: 5,
        description: 'Asfalto impecable al 95%. La autopista 132D es de las mejores del país con señalización y peraltes de alta velocidad.',
        gravelAlert: false,
        unpavedKm: 0
      },
      curvesAndTechnicality: {
        level: 'Pista de curvas premium',
        description: 'Curvas amplias de radio constante ideales para ritmo ágil en moto y adelantamientos seguros.',
        blindCurves: false,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '22°C',
        nightTemp: '13°C',
        rainRisk: 'Bajo en mañanas',
        motoGearNeeded: ['Chamarra de cordura ventilada', 'Guantes touring']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Cero problemas de vibraciones bruscas o caminos rotos.',
        campingGearCapacity: 'Fácil acomodo en top-case o cajuela.',
        passengerFatigueScore: 2
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 155,
        tollsCarMXN: 310,
        fuelMotoMXN: 520,
        fuelCarMXN: 1050,
        maxKmWithoutGasStation: 35
      },
      prosMoto: [
        'El mejor trazo de carretera entre CDMX y la sierra norte',
        'Túneles y viaductos espectaculares cruzando cañones de 200 m',
        'Tiempo récord de llegada (menos de 3 horas)'
      ],
      consMoto: [
        'Viento lateral ocasional en los viaductos altos'
      ],
      prosCar: [
        'Viaje sumamente relajado y rápido',
        'Cabinas de peaje con Tag IAVE fluido'
      ],
      consCar: [
        'Pocas paradas intermedias escénicas sobre la autopista de cuota'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 750,
      camping2NightsAvgPerPerson: 350,
      food3DaysPerPerson: 650,
      activitiesAvgPerPerson: 380
    },
    options: {
      mustDoHighlights: [
        {
          id: 'x-1',
          title: 'Presa de Necaxa & Mirador El Salto',
          category: 'Mirador',
          description: 'El primer gran complejo hidroeléctrico de México de 1905, rodeado de cañones boscosos, agua azul y paseos en lancha.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam08.JPG?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam08.JPG?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam03.JPG?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/NECAXA.JPG?width=1000'
          ],
          duration: '3h 00m',
          costEstimate: 150,
          highlightNote: 'Excelente para fotos aéreas y comer trucha fresca a pie de agua.',
          googleMapsUrl: 'https://maps.google.com/?q=Presa+Necaxa+Puebla',
          whatToExpect: 'Espejo de agua monumental rodeado de cantiles verdes, brisa fresca y paseo en lancha con guías locales.',
          bestTime: '08:30 AM – 11:30 AM (cuando la bruma se levanta sobre el lago)',
          gearNeeded: 'Cámara fotográfica o dron, rompevientos ligero y calzado con suela antideslizante'
        },
        {
          id: 'x-2',
          title: 'Centro Ceremonial La Xochipila',
          category: 'Cultura / Pueblo',
          description: 'Santuario indígena prehispánico de piedra volcánica donde se celebran rituales milenarios dedicados a Juan Techachalco.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/20260209_161105_Centro_del_pueblo_m%C3%A1gico_de_Xicotepec_de_Ju%C3%A1rez._Puebla_M%C3%A9xico.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/20260209_161105_Centro_del_pueblo_m%C3%A1gico_de_Xicotepec_de_Ju%C3%A1rez._Puebla_M%C3%A9xico.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Palacio_Municipal_Xicotepec.JPG?width=1000'
          ],
          duration: '1h 30m',
          costEstimate: 0,
          highlightNote: 'Uno de los pocos centros ceremoniales mesoamericanos aún en uso activo con sahumadores y ofrendas.',
          googleMapsUrl: 'https://maps.google.com/?q=La+Xochipila+Xicotepec',
          whatToExpect: 'Monolito ceremonial prehispánico activo donde curanderos y chamanes realizan limpias tradicionales con copal.',
          bestTime: '10:00 AM – 1:00 PM',
          gearNeeded: 'Ropa respetuosa en tonos claros y efectivo para ofrendas voluntarias'
        },
        {
          id: 'x-3',
          title: 'Monumento a la Virgen de Guadalupe en Cerro El Tabacal',
          category: 'Mirador',
          description: 'Estatua monumental de 30 metros de altura con mirador panorámico de 360° sobre todo el valle y las montañas cafetaleras.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Virgen_de_Guadalupe_en_Xicotepec,_Puebla_-_panoramio.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Virgen_de_Guadalupe_en_Xicotepec,_Puebla_-_panoramio.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec_de_Juarez,_Puebla_-_panoramio.jpg?width=1000'
          ],
          duration: '1h 30m',
          costEstimate: 0,
          highlightNote: 'Acceso en auto o subiendo escaleras; vista espectacular al atardecer.',
          googleMapsUrl: 'https://maps.google.com/?q=Virgen+del+Tabacal+Xicotepec',
          whatToExpect: 'Mirador de 360 grados sobre el valle serrano, cafetales y cañones.',
          bestTime: '05:00 PM – 06:45 PM (atardecer dorado sobre la sierra)',
          gearNeeded: 'Tenis cómodos para subir las escalinatas de acceso'
        },
        {
          id: 'x-4',
          title: 'Ruta del Café y Finca Cafetalera La Cabaña',
          category: 'Cultura / Pueblo',
          description: 'Recorrido entre matas de café bajo sombra, proceso de despulpe y cata guiada de café de especialidad con baristas locales.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec_Puebla,_M%C3%A9xico.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec_Puebla,_M%C3%A9xico.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Xicotepec_banner.jpg?width=1000'
          ],
          duration: '2h 30m',
          costEstimate: 120,
          highlightNote: 'Imprescindible llevar café recién tostado en grano para casa.',
          googleMapsUrl: 'https://maps.google.com/?q=Finca+Cafetalera+Xicotepec',
          whatToExpect: 'Cata de café de altura con varietales Typica y Bourbon y explicación de cosecha.',
          bestTime: '11:00 AM – 2:00 PM',
          gearNeeded: 'Pantalón largo y repelente biodegradable'
        }
      ],
      lodgings: [
        {
          id: 'hotel-mi-ranchito',
          name: 'Hotel Mi Ranchito & Spa',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1150,
          pricePerPersonTotal: 766,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_Xicotepec_de_Ju%C3%A1rez.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_Xicotepec_de_Ju%C3%A1rez.jpg?width=1000'
          ],
          wifiSpeed: '100 Mbps (Fibra óptica simétrica)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Hacienda campestre tradicional rodeada de jardines botánicos con orquídeas. Espacios de trabajo silenciosos, alberca climatizada y restaurante de cocina serrana.',
          amenities: ['Fibra óptica 100 Mbps', 'Alberca climatizada', 'Restaurante con terraza', 'Estacionamiento para autos y motos', 'Jardín botánico'],
          bookingTip: 'El mejor punto base de la zona con instalaciones cómodas para trabajar toda la mañana.',
          roomType: 'Habitación Colonial Triple con terraza',
          exactLocationNote: 'Carretera Federal México-Tuxpan km 102'
        },
        {
          id: 'cabanas-el-mirador-necaxa',
          name: 'Cabañas Panorámicas Necaxa Lake',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1300,
          pricePerPersonTotal: 866,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caba%C3%B1as_los_Jilgueros.JPG?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Caba%C3%B1as_los_Jilgueros.JPG?width=1000'
          ],
          wifiSpeed: '150 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Cabañas de madera con deck volado sobre el cañón con vista directa al embalse de Necaxa. Cuenta con antena Starlink V2 y asador privado.',
          amenities: ['Starlink 150 Mbps', 'Deck panorámico', 'Asador para carbón', 'Cocina equipada', 'Cochera techada'],
          bookingTip: 'Atardeceres inigualables sobre la presa; ideal si buscan privacidad absoluta.',
          roomType: 'Chalet de Madera con ventanales a la presa',
          exactLocationNote: 'Mirador de Necaxa sobre la carretera libre'
        },
        {
          id: 'hotel-plaza-xicotepec',
          name: 'Hotel Plaza San Carlos',
          type: 'Hotel Boutique',
          pricePerNightTotal: 900,
          pricePerPersonTotal: 600,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/20260209_161105_Centro_del_pueblo_m%C3%A1gico_de_Xicotepec_de_Ju%C3%A1rez._Puebla_M%C3%A9xico.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/20260209_161105_Centro_del_pueblo_m%C3%A1gico_de_Xicotepec_de_Ju%C3%A1rez._Puebla_M%C3%A9xico.jpg?width=1000'
          ],
          wifiSpeed: '80 Mbps',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Hotel moderno en el centro de Xicotepec a 1 cuadra del zócalo con cafetería propia y cómodas mesas de trabajo.',
          amenities: ['Wi-Fi 80 Mbps', 'Cafetería de especialidad', 'Estacionamiento', 'Elevador'],
          bookingTip: 'Caminar directo a las cafeterías históricas y a la Parroquia de San Juan.',
          roomType: 'Habitación Ejecutiva Triple',
          exactLocationNote: 'A 1 cuadra del zócalo de Xicotepec'
        },
        {
          id: 'glamping-cerro-verde',
          name: 'Glamping Cerro Verde Coffee Estate',
          type: 'Glamping',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam03.JPG?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/NecaxaDam03.JPG?width=1000'
          ],
          wifiSpeed: '70 Mbps (Starlink)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Tiendas safari de lujo montadas sobre plataformas de madera en medio de plantíos de café arábica con fogata y hamacas.',
          amenities: ['Starlink verificado', 'Cama King size', 'Ducha de agua caliente', 'Desayuno de finca incluido'],
          bookingTip: 'El aroma a café y flores por la mañana es memorable.',
          roomType: 'Tienda Safari de Lujo entre cafetales',
          exactLocationNote: 'Finca Cerro Verde km 4'
        }
      ],
      gastronomy: [
        {
          name: 'Acamayas de Río al Mojo de Ajo y Chile Guajillo',
          spot: 'Restaurante Las Acamayas de Necaxa',
          description: 'Langostinos de agua dulce frescos del río Necaxa cocinados a fuego lento con mantequilla de rancho, ajo dorado y tiras de chile guajillo.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Camarones_de_rio.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Camarones_de_rio.jpg?width=800'
          ],
          avgPriceMXN: 190,
          specialties: ['Acamayas de río al mojo de ajo', 'Arroz a la jardinera', 'Tortillas hechas a mano']
        },
        {
          name: 'Molotes Serranos con Salsa Verde Martajada',
          spot: 'Antojitos Tradicionales El Kiosko',
          description: 'Empanaditas alargadas de masa de maíz frita rellenas de tinga de res con papa, coronadas con crema fresca, queso canasto y salsa verde cocida.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_Oaxaca_Sopes.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_Oaxaca_Sopes.jpg?width=800'
          ],
          avgPriceMXN: 60,
          specialties: ['Molotes de tinga de res', 'Salsa martajada de molcajete', 'Agua fresca de maracuyá']
        },
        {
          name: 'Espresso Doble de Grano Typica & Galletas de Piloncillo',
          spot: 'Café Bunte de Especialidad',
          description: 'Café de micro-lote tostado artesanalmente en tostador de tambor con notas a chocolate amargo y frutos rojos, servido con galletas de piloncillo de trapiche.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caf%C3%A9_de_olla_en_un_negocio_poblano.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Caf%C3%A9_de_olla_en_un_negocio_poblano.jpg?width=800'
          ],
          avgPriceMXN: 50,
          specialties: ['Espresso de micro-lote', 'Galletas de piloncillo de trapiche', 'Cold brew macerado 16 horas']
        },
        {
          name: 'Chicarrón en Salsa de Chilmextle con Tortillas Bajadas del Comal',
          spot: 'Fonda Mi Tierra Serrana',
          description: 'Guiso tradicional de chicharrón prensado de cerdo en salsa espesa de chiles secos con epazote, frijoles negros y aguacate criollo.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gorditas_de_chicharr%C3%B3n.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Gorditas_de_chicharr%C3%B3n.jpg?width=800'
          ],
          avgPriceMXN: 130,
          specialties: ['Chicharrón en salsa chilmextle', 'Frijol negro con epazote', 'Aguacate criollo']
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Hotel Mi Ranchito (Fibra 100 Mbps) o Cabañas Necaxa (Starlink 150 Mbps)',
      speedMbps: '100 Mbps Fibra / 150 Mbps Starlink',
      scheduleFitNote: 'Señal celular Telcel 5G en todo el corredor urbano de Xicotepec. Llamadas y videollamadas fluidas sin caídas.'
    },
    packingItems: {
      motoEssentials: ['Chamarra de verano con protecciones CE', 'Gafas polarizadas para túneles y luz brillante'],
      carEssentials: ['Lentes de sol', 'Cámara fotográfica con lente gran angular'],
      general: ['Repelente de insectos biodegradable', 'Calzado ligero para caminar en fincas cafetaleras']
    }
  },
  {
    id: 'ruta-3',
    number: 3,
    title: 'Ruta 3 · Cañón de Jalcomulco',
    subtitle: 'Rafting en Aguas Bravas, Cañonismo y Aventura Tropical',
    destination: 'Jalcomulco & Río de los Pescados',
    state: 'Veracruz',
    tagline: 'Rápidos clase III/IV, cañones de selva y fogatas bajo las estrellas',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bridge_over_Rio_de_los_Pescados_(R%C3%ADo_Antigua),_Jalcomulco.jpg?width=1200',
    gallery: [
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rafting_PescadosRiverClassIV_VeracruzMexico.jpg?width=1000',
        caption: 'Descenso en balsa por los rápidos del Río de los Pescados'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rio_pescados_en_Jalcomulco.jpg?width=1000',
        caption: 'Paisaje tropical y cañones del río La Antigua'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puente_sobre_el_rio_pescados.jpg?width=1000',
        caption: 'Puente colgante histórico sobre el río en Jalcomulco'
      }
    ],
    vibe: 'Adrenalina en río, ecoturismo de lujo, calor tropical agradable y fogatas',
    weatherSummary: {
      dayTemp: '25°C – 28°C',
      nightTemp: '16°C – 19°C',
      condition: 'Cálido tropical seco, perfecto para actividades acuáticas',
      altitude: '380 msnm'
    },
    logistics: {
      interlomas: {
        distanceKm: 345,
        drivingTime: '4h 15m',
        routeSummary: 'Autopista México-Puebla → Amozoc-Perote (MEX-140D) → Libramiento Xalapa → Coatepec → Jalcomulco',
        tollsOneWayCar: 485,
        tollsOneWayMoto: 242,
        fuelRoundtripCar: 1650,
        fuelRoundtripMoto: 820
      },
      cocoyoc: {
        distanceKm: 320,
        drivingTime: '3h 50m',
        routeSummary: 'Autopista Siglo XXI → Perote → Libramiento Xalapa → Coatepec → Jalcomulco',
        tollsOneWayCar: 420,
        tollsOneWayMoto: 210,
        fuelRoundtripCar: 1550,
        fuelRoundtripMoto: 780
      },
      dualConvergencia: {
        meetingPointName: 'Parador Cantona / Libramiento Perote',
        meetingPointDesc: 'Salida de Perote antes de descender hacia Xalapa. Gasolinera grande con vista al Cofre de Perote y tienda Oxxo.',
        kmPatricio: 215,
        kmMichDiego: 195,
        estimatedHour: '09:30 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Perote+Veracruz+Gasolinera'
      }
    },
    motoVsCar: {
      motoScore: 89,
      carScore: 85,
      recommendedMode: 'moto',
      verdictSummary: 'Excelente en ambos. El descenso desde Perote (2,400 msnm) hasta Jalcomulco (380 msnm) es un tobogán de curvas con cambio radical de clima de frío de pinar a calor de selva veracruzana. Asfalto en excelente estado.',
      asphaltCondition: {
        score: 4,
        description: 'Autopistas de cuota de alta calidad hasta Xalapa. El tramo Coatepec-Jalcomulco tiene curvas estrechas con pavimento bueno.',
        gravelAlert: false,
        unpavedKm: 0
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Descenso pronunciado con horquillas amplias y paisajes hacia el Cofre de Perote.',
        blindCurves: true,
        fogRisk: 'Moderado'
      },
      weatherExposure: {
        dayTemp: '27°C',
        nightTemp: '17°C',
        rainRisk: 'Casi nulo en enero',
        motoGearNeeded: ['Chamarra con forro térmico desmontable (frío en Perote, calor en río)']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Ambiente cálido; resguardar equipos del sol directo.',
        campingGearCapacity: 'Ecoturismo de campamento con lockers seguros.',
        passengerFatigueScore: 3
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 242,
        tollsCarMXN: 485,
        fuelMotoMXN: 820,
        fuelCarMXN: 1650,
        maxKmWithoutGasStation: 40
      },
      prosMoto: [
        'Cambio térmico y de vegetación más drástico y divertido del centro del país',
        'Llegada a clima cálido ideal para andar en manga corta en las tardes'
      ],
      consMoto: [
        'Descenso con camiones de caña de azúcar en tramo Coatepec'
      ],
      prosCar: [
        'Comodidad para transportar equipo de neopreno y ropa acuática mojada',
        'Aire acondicionado en los tramos cálidos de la costa'
      ],
      consCar: [
        'El trayecto más largo en kilómetros de las 5 propuestas'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 900,
      camping2NightsAvgPerPerson: 420,
      food3DaysPerPerson: 700,
      activitiesAvgPerPerson: 650
    },
    options: {
      mustDoHighlights: [
        {
          id: 'j-1',
          title: 'Descenso en Rafting Río de los Pescados (Rápidos Clase III y IV)',
          category: 'Aventura',
          description: 'Emocionante descenso en balsa inflable guiada por profesionales en cañones de selva con rápidos emblemáticos como La Bruja y El Chueco.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rafting_PescadosRiverClassIV_VeracruzMexico.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Rafting_PescadosRiverClassIV_VeracruzMexico.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Rio_Salvaje_Jalcomulco.jpeg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Bridge_over_Rio_de_los_Pescados_(R%C3%ADo_Antigua),_Jalcomulco.jpg?width=1000'
          ],
          duration: '3h 30m',
          costEstimate: 450,
          highlightNote: 'Incluye chaleco de flotación homologado, casco, remo y lancha de seguridad con guía certificado.',
          googleMapsUrl: 'https://maps.google.com/?q=Rio+de+los+Pescados+Jalcomulco',
          whatToExpect: 'Rápidos clase III y IV en cañón de selva tropical veracruzana guiados por instructores certificados IRF.',
          bestTime: '10:00 AM – 1:30 PM (mejor caudal y temperatura cálida)',
          gearNeeded: 'Traje de baño o rashguard de manga larga, tenis viejos o botines de neopreno'
        },
        {
          id: 'j-2',
          title: 'Barranca de Tuzamapan y Tirolesa Sobre el Río',
          category: 'Aventura',
          description: 'Circuito de tirolesas de hasta 450 metros de longitud volando a 90 metros sobre el cauce del río con vistas hacia los mangales.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puente_en_Jalcomulco.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Puente_en_Jalcomulco.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Arboles_al_lado_del_rio.jpg?width=1000'
          ],
          duration: '2h 00m',
          costEstimate: 220,
          highlightNote: 'Arneses dobles de polea rápida y freno magnético.',
          googleMapsUrl: 'https://maps.google.com/?q=Tirolesa+Jalcomulco',
          whatToExpect: 'Tirolesa de 450 metros cruzando el cañón sobre el río a 90 metros de altura con vista a las ceibas.',
          bestTime: '03:30 PM – 05:30 PM',
          gearNeeded: 'Tenis ajustados con agujetas, short deportivo y cabello recogido'
        },
        {
          id: 'j-3',
          title: 'Aguas Termales y Pozas Naturales de Carrizal',
          category: 'Aguas Termales',
          description: 'Balneario natural de aguas termales sulfurosas a 39°C rodeadas de palmeras tropicales a orillas del río.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rio_pescados_en_Jalcomulco.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Rio_pescados_en_Jalcomulco.jpg?width=1000'
          ],
          duration: '2h 30m',
          costEstimate: 140,
          highlightNote: 'Perfecto para relajar los músculos de brazos y espalda tras el rafting.',
          googleMapsUrl: 'https://maps.google.com/?q=Aguas+Termales+Carrizal+Veracruz',
          whatToExpect: 'Albercas naturales sulfurosas de agua tibia a 39°C rodeadas de palmeras tropicales a orillas del río.',
          bestTime: '04:00 PM – 07:00 PM (relajación después del rafting)',
          gearNeeded: 'Toalla, sandalias y ropa limpia de cambio'
        },
        {
          id: 'j-4',
          title: 'Rappel en Pared de Roca y Cañonismo en Apazapan',
          category: 'Aventura',
          description: 'Descenso vertical de 45 metros asistido con cuerdas en cantil de roca caliza junto a una cascada de manantial.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bridge_over_Rio_de_los_Pescados_(R%C3%ADo_Antigua),_Jalcomulco.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Bridge_over_Rio_de_los_Pescados_(R%C3%ADo_Antigua),_Jalcomulco.jpg?width=1000'
          ],
          duration: '3h 00m',
          costEstimate: 280,
          highlightNote: 'Apto para principiantes con instructores profesionales.',
          googleMapsUrl: 'https://maps.google.com/?q=Apazapan+Rappel+Veracruz',
          whatToExpect: 'Descenso vertical de 45 metros en pared de roca caliza junto a manantial natural.',
          bestTime: '08:30 AM – 11:00 AM',
          gearNeeded: 'Pantalón deportivo elástico y guantes de rappel si se cuenta con ellos'
        }
      ],
      lodgings: [
        {
          id: 'picocanoa-rodavento',
          name: 'Picocanoa Rodavento Eco-Resort',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1350,
          pricePerPersonTotal: 900,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/View_over_Jalcomulco%2C_Veracruz.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/View_over_Jalcomulco%2C_Veracruz.jpg?width=1000'
          ],
          wifiSpeed: '120 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Resort ecológico de alta gama a orillas del río con palapas privadas de adobe y teja, alberca semiolímpica, bar de coctelería y estación Starlink de alta velocidad.',
          amenities: ['Starlink 120 Mbps', 'Alberca de río', 'Muro de escalada', 'Restaurante bar', 'Hamacas privadas'],
          bookingTip: 'El mejor resort de aventura del Golfo; organiza los descensos directamente en sus instalaciones.',
          roomType: 'Cabaña Safari con terraza y camas individuales o king',
          exactLocationNote: 'Camino a Apazapan km 1.5, Jalcomulco'
        },
        {
          id: 'cotlamani-camp',
          name: 'Cotlamani Oasis & Rafting Camp',
          type: 'Glamping',
          pricePerNightTotal: 1050,
          pricePerPersonTotal: 700,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Abajo_del_puente_de_Jalcomulco.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Abajo_del_puente_de_Jalcomulco.jpg?width=1000'
          ],
          wifiSpeed: '80 Mbps',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Campamento con cabañas tipo safari y alberca con cascada artificial en medio de jardines tropicales con mangos centenarios.',
          amenities: ['Starlink', 'Alberca con cascada', 'Área de fogata nocturna', 'Canchas de voleibol', 'Estacionamiento amplio'],
          bookingTip: 'Excelente relación costo-beneficio para grupos de 3 amigos.',
          roomType: 'Cabaña Tropical con aire acondicionado',
          exactLocationNote: 'Orillas del Río La Antigua, Jalcomulco'
        },
        {
          id: 'posada-del-rio-jalcomulco',
          name: 'Posada Campestre del Río',
          type: 'Hotel Boutique',
          pricePerNightTotal: 850,
          pricePerPersonTotal: 566,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Igles%C3%ADa_en_Jalcomulco%2C_Veracruz.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Igles%C3%ADa_en_Jalcomulco%2C_Veracruz.jpg?width=1000'
          ],
          wifiSpeed: '50 Mbps',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Posada familiar limpia y fresca en el centro del pueblo con ventiladores de techo y alberca pequeña.',
          amenities: ['Wi-Fi 50 Mbps', 'Alberca', 'Cocina compartida', 'Estacionamiento'],
          bookingTip: 'A pie de los restaurantes de mariscos y panaderías artesanales.',
          roomType: 'Habitación Triple con ventilador de techo',
          exactLocationNote: 'Centro de Jalcomulco a 2 cuadras del puente colgante'
        },
        {
          id: 'glamping-eco-safari-jalcomulco',
          name: 'Glamping Safari Los Pescados',
          type: 'Glamping',
          pricePerNightTotal: 950,
          pricePerPersonTotal: 633,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Santo_fin_de_semana_en_Jalcomulco_Veracruz_(3486459337).jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Santo_fin_de_semana_en_Jalcomulco_Veracruz_(3486459337).jpg?width=1000'
          ],
          wifiSpeed: '70 Mbps (Starlink)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Carpas tipo safari montadas sobre plataformas elevadas con vista al río, baño privado y sonido relajante de agua corriente.',
          amenities: ['Starlink 70 Mbps', 'Deck frente al río', 'Desayuno veracruzano', 'Fogatero'],
          bookingTip: 'Dormirse arrullado por el río La Antigua no tiene precio.',
          roomType: 'Carpa Safari elevada frente al río',
          exactLocationNote: 'Ribera del Río Antigua'
        }
      ],
      gastronomy: [
        {
          name: 'Acamayas Enchipotladas al Estilo Río Pescados',
          spot: 'Restaurante Tío Yeyo a la Orilla del Río',
          description: 'Platillo estrella de Jalcomulco: langostinos de río bañados en salsa espesa de chipotle dulce, ajo tierno y epazote silvestre.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Macrobrachium_carcinus.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Macrobrachium_carcinus.jpg?width=800'
          ],
          avgPriceMXN: 210,
          specialties: ['Acamayas en salsa de chipotle dulce', 'Arroz blanco con plátano macho frito', 'Tortillas al comal']
        },
        {
          name: 'Mojarra Frita al Ajo con Plátanos Machos y Ensalada',
          spot: 'Palapa Familiar La Ceiba',
          description: 'Pescado fresco frito al punto crujiente bañado en ajos confitados, servido con plátanos machos fritos y arroz costeño.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pescado_frito.JPG?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Pescado_frito.JPG?width=800'
          ],
          avgPriceMXN: 150,
          specialties: ['Mojarra frita al mojo de ajo', 'Plátano macho con crema', 'Frijol negro refrito']
        },
        {
          name: 'Nieve Artesanal de Coco y Maracuyá de la Huasteca',
          spot: 'Nevería Artesanal Los Portales',
          description: 'Nieve de garrafa elaborada al momento con pulpa natural de maracuyá y coco tostado de la costa veracruzana.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pl%C3%A1tano_macho_frito.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Pl%C3%A1tano_macho_frito.jpg?width=800'
          ],
          avgPriceMXN: 40,
          specialties: ['Nieve de garrafa de maracuyá', 'Nieve de coco con ralladura', 'Torito de cacahuate']
        },
        {
          name: 'Picaditas Jarochas con Salsa de Chiltpaya y Queso Fresco',
          spot: 'Antojitos Doña Mary',
          description: 'Tortillas gruesas con orilla pellizcada a mano sobre comal de barro, manteca ligera de cerdo, salsa verde de chile chiltpaya y cebolla picada.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_Oaxaca_Sopes.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Casa_Oaxaca_Sopes.jpg?width=800'
          ],
          avgPriceMXN: 55,
          specialties: ['Picaditas con salsa de chile chiltpaya', 'Empanadas de minilla de pescado', 'Café lechero']
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Picocanoa Rodavento Eco-Resort',
      speedMbps: '120 Mbps Starlink',
      scheduleFitNote: 'En Jalcomulco los campamentos grandes tienen antenas Starlink con muy buena estabilidad. El rafting se realiza a las 10:30 AM o 2:00 PM, acomodando el trabajo temprano.'
    },
    packingItems: {
      motoEssentials: ['Chamarra de malla mesh con ventilación activa', 'Bloqueador solar resistente al agua'],
      carEssentials: ['Ropa seca extra', 'Toallas de playa y hielera para bebidas frías'],
      general: ['Dos trajes de baño', 'Licras para sol (rashguard)', 'Calzado acuático con suela gruesa']
    }
  },
  {
    id: 'ruta-4',
    number: 4,
    title: 'Ruta 4 · San Joaquín & Bucareli',
    subtitle: 'El Cañón Profundo de la Sierra Gorda y Mar de Nubes',
    destination: 'San Joaquín & Misión de Bucareli',
    state: 'Querétaro',
    tagline: 'Mirador Cuatro Palos, cañones rojizos y el silencio de la sierra',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Misi%C3%B3n_de_Bucareli,_Sierra_Gorda,_Quer%C3%A9taro_(24460317111).jpg?width=1200',
    gallery: [
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paisaje_de_San_Joaqu%C3%ADn,_Quer%C3%A9taro.jpg?width=1000',
        caption: 'Bosques de pino y cañadas en San Joaquín'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mirador_Pinal_de_Amoles.jpg?width=1000',
        caption: 'Mar de nubes al amanecer sobre la Sierra Gorda'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Highway120PinalAmoles.JPG?width=1000',
        caption: 'Carretera panorámica MEX-120 cruzando las cumbres serranas'
      }
    ],
    vibe: 'Aislamiento místico, bosques alpinos, cañón árido con río cristalino y cielos estrellados',
    weatherSummary: {
      dayTemp: '16°C – 20°C',
      nightTemp: '5°C – 9°C',
      condition: 'Frío de montaña en cumbres; templado en el fondo del cañón de Bucareli',
      altitude: '2,440 msnm (San Joaquín) / 1,200 msnm (Bucareli)'
    },
    logistics: {
      interlomas: {
        distanceKm: 285,
        drivingTime: '3h 50m',
        routeSummary: 'Autopista México-Querétaro (MEX-57D) → San Juan del Río → Cadereyta → Vizarrón → San Joaquín (MEX-120)',
        tollsOneWayCar: 215,
        tollsOneWayMoto: 108,
        fuelRoundtripCar: 1380,
        fuelRoundtripMoto: 690
      },
      cocoyoc: {
        distanceKm: 335,
        drivingTime: '4h 30m',
        routeSummary: 'La Pera-Cuautla → Arco Norte tramo Tula → MEX-57D Querétaro → San Juan del Río → San Joaquín',
        tollsOneWayCar: 380,
        tollsOneWayMoto: 190,
        fuelRoundtripCar: 1650,
        fuelRoundtripMoto: 820
      },
      dualConvergencia: {
        meetingPointName: 'Parador San Pedro (San Juan del Río)',
        meetingPointDesc: 'Sobre la autopista 57D México-Querétaro km 152. Restaurante campestre, gasolinera Pemex y amplio estacionamiento.',
        kmPatricio: 135,
        kmMichDiego: 175,
        estimatedHour: '08:45 AM',
        googleMapsUrl: 'https://maps.google.com/?q=San+Pedro+San+Juan+del+Rio'
      }
    },
    motoVsCar: {
      motoScore: 88,
      carScore: 92,
      recommendedMode: 'car',
      verdictSummary: 'Ruta épica pero con un matiz importante: el camino de San Joaquín a Bucareli implica 14 km de terracería en cañón escarpado. En camioneta o coche alto es sumamente segura y cómoda; en moto requiere llantas mixtas (trail/adventure).',
      asphaltCondition: {
        score: 4,
        description: 'MEX-120 de San Juan del Río a San Joaquín está recién reencarpetada con asfalto impecable. La bajada a Bucareli es terracería compacta.',
        gravelAlert: true,
        unpavedKm: 14
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'El legendario tramo de la Sierra Gorda: horquillas continuas y vistas al abismo.',
        blindCurves: true,
        fogRisk: 'Moderado'
      },
      weatherExposure: {
        dayTemp: '18°C',
        nightTemp: '6°C',
        rainRisk: 'Bajo',
        motoGearNeeded: ['Chamarra térmica de invierno con capas internas desmontables']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En camioneta van perfectamente resguardadas del polvo de la terracería.',
        campingGearCapacity: 'Ideal para llevar leña, cobijas pesadas y víveres.',
        passengerFatigueScore: 3
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 108,
        tollsCarMXN: 215,
        fuelMotoMXN: 690,
        fuelCarMXN: 1380,
        maxKmWithoutGasStation: 55
      },
      prosMoto: [
        'Curvas de clase mundial en la MEX-120 cruzando el semidesierto hacia el bosque',
        'Vistas alpinas imponentes desde la moto'
      ],
      consMoto: [
        'La bajada al cañón de Bucareli exige experiencia en terracería',
        'Frío intenso en madrugadas (hasta 5°C)'
      ],
      prosCar: [
        'Capacidad de bajar a Bucareli sin estrés de derrape o polvo',
        'Calefacción para los traslados nocturnos en la sierra',
        'Menor costo de peajes de todo el comparativo'
      ],
      consCar: [
        'Tramos sinuosos de curva lenta detrás de camiones locales'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 800,
      camping2NightsAvgPerPerson: 380,
      food3DaysPerPerson: 650,
      activitiesAvgPerPerson: 480
    },
    options: {
      mustDoHighlights: [
        {
          id: 'b-1',
          title: 'Campamento Ecoturístico Bucareli & Cañón del Río Extoraz',
          category: 'Aventura',
          description: 'Misión franciscana inconclusa de 1897 en el fondo de una garganta semidesértica con río cristalino y circuito de 8 tirolesas sobre el abismo.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Misi%C3%B3n_de_Bucareli,_Sierra_Gorda,_Quer%C3%A9taro_(24460317111).jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Misi%C3%B3n_de_Bucareli,_Sierra_Gorda,_Quer%C3%A9taro_(24460317111).jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Ex-convento_Franciscano_de_Bucareli_en_Pinal_de_Amoles.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Las_campanas_de_Bucareli.jpg?width=1000'
          ],
          duration: '4h 00m',
          costEstimate: 280,
          highlightNote: 'El contraste de cruzar del bosque de pinos de San Joaquín al cañón rojizo de Bucareli es sobrecogedor.',
          googleMapsUrl: 'https://maps.google.com/?q=Mision+de+Bucareli+Queretaro',
          whatToExpect: 'Monasterio franciscano inconcluso de 1897 en el fondo de una garganta con río cristalino y circuito de tirolesas.',
          bestTime: '10:00 AM – 03:00 PM',
          gearNeeded: 'Vehículo con buena altura libre, calzado para caminar en río y agua potable'
        },
        {
          id: 'b-2',
          title: 'Mirador de Cuatro Palos y Mar de Nubes',
          category: 'Mirador',
          description: 'Cresta de montaña a 2,700 msnm con vista hacia la Peña de Bernal y el abismo de la sierra; amaneceres con mar de niebla bajo tus pies.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mirador_Pinal_de_Amoles.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mirador_Pinal_de_Amoles.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Highway120PinalAmoles.JPG?width=1000'
          ],
          duration: '2h 30m',
          costEstimate: 80,
          highlightNote: 'Imprescindible llegar a las 06:15 AM para ver la salida del sol sobre el manto de nubes.',
          googleMapsUrl: 'https://maps.google.com/?q=Mirador+Cuatro+Palos+Queretaro',
          whatToExpect: 'Cresta a 2,700 msnm con vista panorámica a la Sierra Gorda y mar de nubes al amanecer.',
          bestTime: '06:15 AM – 08:00 AM (amanecer imprescindible)',
          gearNeeded: 'Chamarra térmica de montaña, guantes, linterna de mano para sendero de 15 minutos'
        },
        {
          id: 'b-3',
          title: 'Zona Arqueológica de Ranas & Bosque de Niebla',
          category: 'Cultura / Pueblo',
          description: 'Antigua ciudadela minera prehispánica chichimeca y serrana sobre una colina boscosa con tres canchas de juego de pelota.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paisaje_de_San_Joaqu%C3%ADn,_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Paisaje_de_San_Joaqu%C3%ADn,_Quer%C3%A9taro.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Pueblo_San_Joaqu%C3%ADn.jpg?width=1000'
          ],
          duration: '2h 00m',
          costEstimate: 75,
          highlightNote: 'A 5 minutos del centro de San Joaquín rodeada de oyameles y encinos.',
          googleMapsUrl: 'https://maps.google.com/?q=Zona+Arqueologica+Ranas+San+Joaquin',
          whatToExpect: 'Estructuras de piedra pulida chichimeca en medio de un bosque de pinos silencioso.',
          bestTime: '10:30 AM – 01:30 PM',
          gearNeeded: 'Calzado para trekking en tierra y piedras húmedas'
        },
        {
          id: 'b-4',
          title: 'Gruta de Los Herrera y Formaciones Calcáreas',
          category: 'Naturaleza',
          description: 'Caverna profunda descubierta en los años 70 con estalactitas y estalagmitas que asemejan figuras de catedrales y animales.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Atardecer_en_San_Joaqu%C3%ADn.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Atardecer_en_San_Joaqu%C3%ADn.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/San_Joaquin_al_anocheser.jpg?width=1000'
          ],
          duration: '1h 30m',
          costEstimate: 60,
          highlightNote: 'Recorrido iluminado y guiado por habitantes de la comunidad.',
          googleMapsUrl: 'https://maps.google.com/?q=Gruta+de+los+Herrera+San+Joaquin',
          whatToExpect: 'Caverna milenaria iluminada con pasarela segura y guías locales.',
          bestTime: '12:00 PM – 02:30 PM',
          gearNeeded: 'Suéter ligero y calzado con suela de goma'
        }
      ],
      lodgings: [
        {
          id: 'cabanas-campo-alegre',
          name: 'Cabañas Parque Nacional Campo Alegre',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1200,
          pricePerPersonTotal: 800,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000'
          ],
          wifiSpeed: '100 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Cabañas de madera en medio de un bosque protegido de cedros y pinos con chimenea de leña, asadores de piedra y conexión Starlink estable.',
          amenities: ['Starlink 100 Mbps', 'Chimenea de leña', 'Asadores al aire libre', 'Senderos para caminar', 'Seguridad 24h'],
          bookingTip: 'Dormir con chimenea encendida en la sierra; llevar bombones y vino tinto.',
          roomType: 'Cabaña de Montaña con 3 camas y chimenea de leña',
          exactLocationNote: 'Parque Nacional Campo Alegre, San Joaquín'
        },
        {
          id: 'cabanas-bucareli-extoraz',
          name: 'Cabañas y Campamento Río Extoraz Bucareli',
          type: 'Glamping',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sierra_Gorda_de_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Sierra_Gorda_de_Quer%C3%A9taro.jpg?width=1000'
          ],
          wifiSpeed: '150 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Cabañas rústicas con baño privado en el fondo del cañón a orillas del río de aguas termales templadas. Cuentan con Starlink satelital propio.',
          amenities: ['Starlink 150 Mbps', 'Vista directa al cañón', 'Acceso al río', 'Fogatero nocturno', 'Área de asador'],
          bookingTip: 'Cero señal celular pero con Starlink a toda velocidad: desconexión urbana con productividad.',
          roomType: 'Cabaña Rústica junto al Río Extoraz',
          exactLocationNote: 'Fondo del Cañón de Bucareli, Pinal de Amoles'
        },
        {
          id: 'hotel-meson-san-joaquin',
          name: 'Hotel Mesón de San Joaquín',
          type: 'Hotel Boutique',
          pricePerNightTotal: 900,
          pricePerPersonTotal: 600,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calles_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Calles_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000'
          ],
          wifiSpeed: '50 Mbps',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Hotel acogedor en el centro del pueblo minero con restaurante tradicional y calefacción en las habitaciones.',
          amenities: ['Wi-Fi 50 Mbps', 'Calefactor en habitación', 'Restaurante huapanguero', 'Estacionamiento'],
          bookingTip: 'Caminar a las neverías artesanales de licor de manzana de la plaza.',
          roomType: 'Habitación Colonial Triple con calefactor',
          exactLocationNote: 'Centro histórico de San Joaquín'
        },
        {
          id: 'glamping-cuatro-palos',
          name: 'Cabañas Panorámicas Cuatro Palos Eco-Lodge',
          type: 'Glamping',
          pricePerNightTotal: 1000,
          pricePerPersonTotal: 666,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Atardecer_en_la_Sierra_Gorda_de_Quer%C3%A9taro%2C_MX.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Atardecer_en_la_Sierra_Gorda_de_Quer%C3%A9taro%2C_MX.jpg?width=1000'
          ],
          wifiSpeed: '60 Mbps (Starlink)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Cabañitas rústicas operadas por mujeres de la comunidad en la cima de la montaña junto al mirador más impresionante de Querétaro.',
          amenities: ['Starlink satelital', 'Vista al mar de nubes', 'Comida casera de comal', 'Fogata comunitaria'],
          bookingTip: 'Amanecer a 2,700 msnm viendo salir el sol directo desde la ventana.',
          roomType: 'Cabaña de Montaña con vista al mar de nubes',
          exactLocationNote: 'Comunidad de Cuatro Palos, Pinal de Amoles'
        }
      ],
      gastronomy: [
        {
          name: 'Cecina Serrana con Enchiladas Queretanas y Queso de Aro',
          spot: 'Restaurante La Casona Huasteca',
          description: 'Cecina deshidratada al sol y asada a las brasas, acompañada de enchiladas en salsa roja de chile guajillo espolvoreadas con queso fresco serrano.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enchiladas_verdes_con_pollo.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Enchiladas_verdes_con_pollo.jpg?width=800'
          ],
          avgPriceMXN: 170,
          specialties: ['Cecina serrana asada a las brasas', 'Enchiladas queretanas al guajillo', 'Frijoles refritos con manteca']
        },
        {
          name: 'Gorditas de Maíz Quebrado con Chicharrón y Migajas',
          spot: 'Gorditas Tradicionales Doña Chela',
          description: 'Masa de maíz criollo quebrado cocida al comal de barro rellena de migajas de carnitas crujientes, queso ranchero y nopales salteados.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gorditas_de_chicharr%C3%B3n.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Gorditas_de_chicharr%C3%B3n.jpg?width=800'
          ],
          avgPriceMXN: 50,
          specialties: ['Gorditas de migajas de carnitas', 'Queso enchilado serrano', 'Salsa martajada en molcajete']
        },
        {
          name: 'Licor Artesanal de Manzana Criolla de San Joaquín & Nieve',
          spot: 'Cava Tradicional El Manzanar',
          description: 'Destilado tradicional de manzana perón cultivada en los huertos de altura de San Joaquín, con sabor suave y aromático.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calles_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Calles_de_Pinal_de_Amoles%2C_Quer%C3%A9taro.jpg?width=1000'
          ],
          avgPriceMXN: 45,
          specialties: ['Licor de manzana criolla', 'Ate de membrillo con queso', 'Nieve de garrafa de manzana']
        },
        {
          name: 'Trucha al Horno con Hierbas Silvestres del Río Extoraz',
          spot: 'Comedor Campestre Bucareli',
          description: 'Trucha fresca criada en agua de manantial, cocinada con mantequilla, romero de monte y ajo confitado en cazuela de barro.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sierra_Gorda_de_Quer%C3%A9taro.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Sierra_Gorda_de_Quer%C3%A9taro.jpg?width=1000'
          ],
          avgPriceMXN: 160,
          specialties: ['Trucha a las hierbas de monte', 'Arroz blanco campestre', 'Ensalada de aguacate']
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Cabañas Campo Alegre (San Joaquín) / Cabañas Bucareli (Río Extoraz)',
      speedMbps: '100 – 150 Mbps Starlink Satelital',
      scheduleFitNote: 'Ambas opciones de hospedaje cuentan con Starlink de baja latencia. En el pueblo de San Joaquín hay señal Telcel 4G; en el cañón de Bucareli sólo existe la red Starlink del campamento.'
    },
    packingItems: {
      motoEssentials: ['Llantas con mínimo 30% dibujo de tierra para Bucareli', 'Ropa térmica interior'],
      carEssentials: ['Cobijas extras para la noche', 'Lámpara de mano o frontal potente'],
      general: ['Chamarra de montaña para frío (0-5°C posible)', 'Efectivo en billetes pequeños']
    }
  },
  {
    id: 'ruta-5',
    number: 5,
    title: 'Ruta 5 · Manantiales Kinjua & Diego Mateo',
    subtitle: 'Pozas Termales Turquesa en el Cañón y Bosque Alpino',
    destination: 'Manantiales Kinjua & Diego Mateo (Mineral del Chico)',
    state: 'Hidalgo',
    tagline: 'El mayor contraste: oasis termal azul turquesa y bosque alpino',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1200',
    gallery: [
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mineral_del_Chico_1749.jpg?width=1000',
        caption: 'Pueblo Mágico de Mineral del Chico rodeado de bosque de oyameles'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_Principal_Mineral_del_Chico.JPG?width=1000',
        caption: 'Arquitectura minera y calles empedradas de la sierra hidalguense'
      },
      {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_desde_%22Las_Ventanas%22,_Parque_Nacional_%22El_Chico%22.jpg?width=1000',
        caption: 'Valle alpino y torres de roca en Centro Ecoturístico Diego Mateo'
      }
    ],
    vibe: 'Aventura agreste, cañón semiárido con pozas termales color turquesa y cabañas de montaña',
    weatherSummary: {
      dayTemp: '24°C (Kinjua) / 15°C (Chico)',
      nightTemp: '6°C – 9°C (Chico)',
      condition: 'Oasis cálido en la barranca (30°C agua termal); frío de pinar en El Chico',
      altitude: '1,400 msnm (Kinjua) / 2,850 msnm (Diego Mateo)'
    },
    logistics: {
      interlomas: {
        distanceKm: 185,
        drivingTime: '2h 45m',
        routeSummary: 'Chamapa-Lechería → Autopista México-Pachuca → Corredor de la Montaña / Ixmiquilpan',
        tollsOneWayCar: 175,
        tollsOneWayMoto: 88,
        fuelRoundtripCar: 980,
        fuelRoundtripMoto: 490
      },
      cocoyoc: {
        distanceKm: 245,
        drivingTime: '3h 15m',
        routeSummary: 'La Pera-Cuautla → Arco Norte tramo Pachuca → Actopan → Ixmiquilpan',
        tollsOneWayCar: 280,
        tollsOneWayMoto: 140,
        fuelRoundtripCar: 1250,
        fuelRoundtripMoto: 620
      },
      dualConvergencia: {
        meetingPointName: 'Gasolinera Mobil Pachuca Sur',
        meetingPointDesc: 'Entrada a Pachuca sobre la autopista. Oxxo grande, sanitarios limpios y amplio estacionamiento.',
        kmPatricio: 155,
        kmMichDiego: 95,
        estimatedHour: '08:30 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Pachuca+Sur+Mobil'
      }
    },
    motoVsCar: {
      motoScore: 60,
      carScore: 98,
      recommendedMode: 'car',
      verdictSummary: 'Indispensable Coche o Camioneta. Los 18 km de descenso a Manantiales Kinjua en la Barranca de Tolantongo son de terracería escarpada con piedras sueltas, grava profunda y cero cobertura celular. En camioneta es una ruta memorable y segura; en moto de calle es riesgosa.',
      asphaltCondition: {
        score: 2,
        description: 'Autopistas a Pachuca impecables. El tramo a Kinjua es brecha de terracería severa de 18 km.',
        gravelAlert: true,
        unpavedKm: 18
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Barranca profunda con curvas ciegas en terracería sin barras de contención.',
        blindCurves: true,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '24°C',
        nightTemp: '7°C',
        rainRisk: 'Cero en cañón',
        motoGearNeeded: ['Equipo dual sport / adventure rígido']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En camioneta van bien aisladas; en moto la vibración de terracería puede dañar bisagras.',
        campingGearCapacity: 'Batea o cajuela indispensable para llevar agua, comida y equipo.',
        passengerFatigueScore: 4
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 88,
        tollsCarMXN: 175,
        fuelMotoMXN: 490,
        fuelCarMXN: 980,
        maxKmWithoutGasStation: 45
      },
      prosMoto: [
        'Excelente únicamente si se viaja en motos Dual-Sport o Adventure (GS / Tenere / Africa Twin)'
      ],
      consMoto: [
        'Altamente peligroso para motos deportivas o de pista por piedras sueltas y sin señal',
        'Punzón de llanta en terracería es difícil de resolver sin grúa'
      ],
      prosCar: [
        'Cero riesgo para los viajeros y equipaje de trabajo',
        'El trayecto más corto y económico en casetas de todas las opciones',
        'Permite llevar hielera con comida y bebidas para el cañón'
      ],
      consCar: [
        'Se recomienda vehículo con altura libre al suelo adecuada (SUV o camioneta)'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 750,
      camping2NightsAvgPerPerson: 320,
      food3DaysPerPerson: 650,
      activitiesAvgPerPerson: 420
    },
    options: {
      mustDoHighlights: [
        {
          id: 'k-1',
          title: 'Manantiales Termales Kinjua (Pozas Turquesa)',
          category: 'Aguas Termales',
          description: 'Pozas naturales de agua termal azul turquesa a 32°C que brotan de la roca caliza en el fondo de una garganta semidesértica virgen.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tolantongo%2C_Hidalgo%2C_Mexico.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Tolantongo%2C_Hidalgo%2C_Mexico.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Cascada_Grutas_de_Tolantongo%2C_Hidalgo.jpg?width=1000'
          ],
          duration: '4h 00m',
          costEstimate: 150,
          highlightNote: 'Uno de los secretos mejor guardados de Hidalgo; agua tibia y transparente.',
          googleMapsUrl: 'https://maps.google.com/?q=Manantiales+Kinjua+Hidalgo',
          whatToExpect: 'Pozas de agua termal azul turquesa virgen a 32°C brotando de la roca en una garganta desértica.',
          bestTime: '11:00 AM – 03:30 PM (mejor temperatura y luz cenital)',
          gearNeeded: 'Aquashoes con suela gruesa, toalla, agua embotellada y bolsa estanca para celulares'
        },
        {
          id: 'k-2',
          title: 'Centro Ecoturístico Diego Mateo & Las Ventanas',
          category: 'Naturaleza',
          description: 'Valle alpino a 2,850 msnm custodiado por monumentales torres de roca volcánica (Las Ventanas y La Muela), lago alpino, senderismo entre pinares y tirolesa panorámica.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_desde_%22Las_Ventanas%22,_Parque_Nacional_%22El_Chico%22.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_desde_%22Las_Ventanas%22,_Parque_Nacional_%22El_Chico%22.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mineral_del_chico_1.jpg?width=1000'
          ],
          duration: '3h 30m',
          costEstimate: 120,
          highlightNote: 'A solo 25 min de Mineral del Chico; aire puro de montaña y paisajes alpinos espectaculares.',
          googleMapsUrl: 'https://maps.google.com/?q=Centro+Ecoturistico+Diego+Mateo+Mineral+del+Chico',
          whatToExpect: 'Senderos rodeados de oyameles y pinos, lago de montaña con reflejos rocosos y base para escalada deportiva.',
          bestTime: '09:00 AM – 01:00 PM (cielos despejados matutinos)',
          gearNeeded: 'Calzado de trekking con buen agarre, rompevientos y suéter abrigador'
        },
        {
          id: 'k-3',
          title: 'Mirador Peña del Cuervo & Formaciones Los Monjes',
          category: 'Mirador',
          description: 'Mirador circular de cantera en la cima de una peña de 2,770 msnm con vista de 360° al bosque y las rocas monolíticas.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mineral_del_chico_2.jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mineral_del_chico_2.jpg?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Mineral_del_Chico_1749.jpg?width=1000'
          ],
          duration: '2h 00m',
          costEstimate: 50,
          highlightNote: 'Acceso fácil en auto hasta la base y 10 minutos de escalones de piedra.',
          googleMapsUrl: 'https://maps.google.com/?q=Pena+del+Cuervo+Mineral+del+Chico',
          whatToExpect: 'Plataforma circular de cantera con vista panorámica a los picos rocosos y el valle del Chico.',
          bestTime: '05:00 PM – 06:30 PM (puesta de sol dorada)',
          gearNeeded: 'Chamarra abrigadora y cámara'
        },
        {
          id: 'k-4',
          title: 'Vía Ferrata y Cañonismo en La Tanda',
          category: 'Aventura',
          description: 'Ruta de escalada asistida con peldaños de acero y puentes tibetanos suspendidos a 200 metros de altura sobre el valle.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1000'
          ],
          duration: '3h 30m',
          costEstimate: 480,
          highlightNote: 'Experiencia épica para amantes de la adrenalina con equipo y arnés de seguridad homologado.',
          googleMapsUrl: 'https://maps.google.com/?q=Via+Ferrata+Mineral+del+Chico',
          whatToExpect: 'Ruta de escalada asistida con peldaños de acero y puentes tibetanos a 200 m sobre el valle.',
          bestTime: '09:30 AM – 01:00 PM',
          gearNeeded: 'Ropa deportiva flexible, tenis con buena suela y guantes ligeros'
        }
      ],
      lodgings: [
        {
          id: 'hotel-el-chico',
          name: 'Cabañas Ecoturísticas Diego Mateo / Mineral del Chico',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_Principal_Mineral_del_Chico.JPG?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_Principal_Mineral_del_Chico.JPG?width=1000',
            'https://commons.wikimedia.org/wiki/Special:FilePath/El_Bosque_de_las_Truchas%2C_Huasca_de_Ocampo%2C_Hidalgo%2C_M%C3%A9xico_(4).jpg?width=1000'
          ],
          wifiSpeed: '40 Mbps (Fibra óptica en centro / Starlink en cabañas)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Cabañas rodeadas de oyameles en el corazón alpino de Diego Mateo. Chimenea de leña, café de olla matutino y conexión Starlink estable.',
          amenities: ['Chimenea de leña', 'Starlink verificado', 'Estacionamiento privado', 'Restaurante con trucha fresca', 'Lago alpino'],
          bookingTip: 'Dormir aquí permite trabajar por la mañana con calma y visitar Kinjua o las peñas al mediodía.',
          roomType: 'Cabaña de Madera con Chimenea y tapanco',
          exactLocationNote: 'Valle de Diego Mateo, Parque Nacional El Chico'
        },
        {
          id: 'cabanas-los-oyameles',
          name: 'Cabañas Campestres Los Oyameles',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1350,
          pricePerPersonTotal: 900,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/El_Bosque_de_las_Truchas%2C_Huasca_de_Ocampo%2C_Hidalgo%2C_M%C3%A9xico_(8).jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/El_Bosque_de_las_Truchas%2C_Huasca_de_Ocampo%2C_Hidalgo%2C_M%C3%A9xico_(8).jpg?width=1000'
          ],
          wifiSpeed: '160 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Chalet de madera maciza con estufa de leña tipo salamandra, ventanales con vista a las peñas y mesa de trabajo para 3 personas.',
          amenities: ['Starlink 160 Mbps', 'Estufa de leña', 'Asador campestre', 'Cocina con cafetera', 'Cochera privada'],
          bookingTip: 'Excelente velocidad y estabilidad garantizada para llamadas simultáneas.',
          roomType: 'Chalet Suizo con chimenea de tiro',
          exactLocationNote: 'Carretera a Mineral del Chico km 12'
        },
        {
          id: 'hotel-paraiso-real-del-monte',
          name: 'Hotel Colonial Paraíso Real del Monte',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1200,
          pricePerPersonTotal: 800,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_Principal_Mineral_del_Chico.JPG?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Calle_Principal_Mineral_del_Chico.JPG?width=1000'
          ],
          wifiSpeed: '50 Mbps Fibra Óptica',
          hasStarlink: false,
          workFriendlyRating: 5,
          description: 'Elegante hotel boutique de estilo inglés virreinal en el corazón de Real del Monte con patio techado y calefacción central.',
          amenities: ['Calefacción central', 'Fibra óptica 50 Mbps', 'Restaurante de cocina minera', 'Estacionamiento techado'],
          bookingTip: 'A unos pasos de las mejores pastelerías y cafeterías históricas.',
          roomType: 'Habitación Colonial Inglesa',
          exactLocationNote: 'Centro de Real del Monte'
        },
        {
          id: 'glamping-nomada-del-chico',
          name: 'Glamping Nómada del Chico Eco-Domes',
          type: 'Glamping',
          pricePerNightTotal: 1250,
          pricePerPersonTotal: 833,
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1000',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_nacional_El_Chico_(Mineral_del_chico_valley).jpg?width=1000'
          ],
          wifiSpeed: '100 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Domo geodésico transparente en medio del bosque con cama king size, telescopio para ver estrellas, estufa de leña y baño privado.',
          amenities: ['Starlink 100 Mbps', 'Domo con vista a las estrellas', 'Calefacción de leña', 'Fogatero privado con leña'],
          bookingTip: 'Una experiencia nocturna inolvidable bajo el cielo despejado de la sierra hidalguense.',
          roomType: 'Domo Geodésico Panorámico',
          exactLocationNote: 'Paraje La Estanzuela, El Chico'
        }
      ],
      gastronomy: [
        {
          name: 'Pastes Mineros Tradicionales de Papa con Carne y Frijol',
          spot: 'Pastes El Billar (Real del Monte / Mineral del Chico)',
          description: 'Empanadas de herencia córnico-inglesa con orilla trenzada gruesa, horneadas al momento con papa criolla, cebolla picada y pimienta negra.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Museo_de_Paste_en_Mineral_del_Monte%2C_M%C3%A9xico._01.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Museo_de_Paste_en_Mineral_del_Monte%2C_M%C3%A9xico._01.jpg?width=800'
          ],
          avgPriceMXN: 50,
          specialties: ['Paste de papa con carne de res', 'Paste de frijol con chorizo', 'Paste dulce de manzana con canela']
        },
        {
          name: 'Barbacoa de Actopan en Horno de Leña con Consomé',
          spot: 'El Famoso Carnero de Actopan',
          description: 'Borrego tierno marinado en pencas de maguey y cocinado bajo tierra durante 12 horas; servido con salsa borracha de pulque.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Barbacoa_(en_Hidalgo).JPG?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Barbacoa_(en_Hidalgo).JPG?width=800',
            'https://commons.wikimedia.org/wiki/Special:FilePath/Barbacoa_tacos_from_Actopan_in_Mexico_City.jpg?width=800'
          ],
          avgPriceMXN: 180,
          specialties: ['Borrego en penca de maguey', 'Consomé caliente con garbanzo', 'Salsa borracha con pulque']
        },
        {
          name: 'Trucha Fresca Empapelada a las Hierbas de Oyamel',
          spot: 'Restaurante Campestre Diego Mateo',
          description: 'Trucha arcoíris pescada al momento en las aguas frías de Diego Mateo, cocinada en papel con epazote, mantequilla y chile serrano.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pescado_frito.JPG?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Pescado_frito.JPG?width=800'
          ],
          avgPriceMXN: 160,
          specialties: ['Trucha empapelada al epazote', 'Trucha al mojo de ajo', 'Sopa de hongos silvestres']
        },
        {
          name: 'Café de Olla con Piloncillo & Pan de Pulque Caliente',
          spot: 'Cafetería La Fonda de la Montaña',
          description: 'Café infusionado en olla de barro con canela en raja y piloncillo negro, acompañado de pan artesanal fermentado con aguamiel de maguey.',
          image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caf%C3%A9_de_olla_en_un_negocio_poblano.jpg?width=800',
          gallery: [
            'https://commons.wikimedia.org/wiki/Special:FilePath/Caf%C3%A9_de_olla_en_un_negocio_poblano.jpg?width=800'
          ],
          avgPriceMXN: 60,
          specialties: ['Café de olla en barro con piloncillo', 'Pan de pulque de anís', 'Atole de zarzamora silvestre']
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Cabañas Ecoturísticas Diego Mateo (Mineral del Chico)',
      speedMbps: '40 Mbps Starlink / Fibra',
      scheduleFitNote: 'En Mineral del Chico la señal es perfecta. En Kinjua (barranca profunda) NO hay señal celular, por lo que la visita a las pozas se agenda para después de la 1:30 PM.'
    },
    packingItems: {
      motoEssentials: ['Solo recomendada en moto si es tipo GS / Adventure con llantas 50/50'],
      carEssentials: ['Coche/SUV con buena altura', 'Hielera con agua y snacks', 'Lámpara de mano'],
      general: ['Calzado acuático para las pozas', 'Traje de baño', 'Sudadera caliente para la noche en la montaña']
    }
  }
];
