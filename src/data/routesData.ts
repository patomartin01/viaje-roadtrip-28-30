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
    heroImage: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80',
        caption: 'Calles empedradas y arquitectura colonial envuelta en bruma'
      },
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pozas naturales de agua turquesa en Las Hamacas'
      },
      {
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Senderos en bosque mesófilo de montaña con cafetales'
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
          image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
          duration: '3h 30m',
          costEstimate: 180,
          highlightNote: 'Llevar escarpines o tenis que se puedan mojar; el agua está fresca pero limpia.',
          googleMapsUrl: 'https://maps.google.com/?q=Gruta+Chichicazapan+Cuetzalan'
        },
        {
          id: 'c-2',
          title: 'Pozas de Las Hamacas y Cañón del Río',
          category: 'Aguas Termales',
          description: 'Serie de pozas naturales escalonadas de agua verde esmeralda rodeadas de roca caliza y vegetación de selva de niebla.',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          duration: '3h 00m',
          costEstimate: 120,
          highlightNote: 'Excelente para pasar la tarde y relajarse después de la jornada de trabajo.',
          googleMapsUrl: 'https://maps.google.com/?q=Las+Hamacas+Cuetzalan'
        },
        {
          id: 'c-3',
          title: 'Zona Arqueológica de Yohualichan',
          category: 'Cultura / Pueblo',
          description: 'Vestigios totonacas hermanos de El Tajín, famosos por sus templos piramidales con nichos ceremoniales únicos en Puebla.',
          image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
          duration: '2h 00m',
          costEstimate: 95,
          highlightNote: 'A solo 15 minutos del centro; camino totalmente pavimentado.',
          googleMapsUrl: 'https://maps.google.com/?q=Zona+Arqueologica+de+Yohualichan'
        },
        {
          id: 'c-4',
          title: 'Cascada Las Brisas y Cañón del Río Cuichat',
          category: 'Naturaleza',
          description: 'Hermosa cascada de 17 metros con poza de agua esmeralda apta para nadar y acantilados de roca caliza ideales para senderismo.',
          image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
          duration: '2h 30m',
          costEstimate: 50,
          highlightNote: 'Cuenta con andador de piedra y escalones; se llega en 10 min desde el centro.',
          googleMapsUrl: 'https://maps.google.com/?q=Cascada+Las+Brisas+Cuetzalan'
        },
        {
          id: 'c-5',
          title: 'Taller Textil y Tianguis Dominical Nahua',
          category: 'Cultura / Pueblo',
          description: 'Muestra viva de telar de cintura con hilos teñidos con tintes vegetales y mercado tradicional donde los artesanos bajan de las comunidades.',
          image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
          duration: '2h 00m',
          costEstimate: 80,
          highlightNote: 'El tianguis es los domingos, pero los talleres textiles abren toda la semana.',
          googleMapsUrl: 'https://maps.google.com/?q=Zocalo+de+Cuetzalan'
        }
      ],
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
          bookingTip: 'Pedir cabaña cercana a la recepción para óptima señal de Wi-Fi.'
        },
        {
          id: 'posada-cuetzalan',
          name: 'Posada Cuetzalan Centro',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '45 Mbps (Enlace dedicado)',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Casona colonial restaurada a 2 cuadras de la Parroquia. Patio central con arcadas de cantera y mesas de trabajo con enchufes.',
          amenities: ['Wi-Fi en toda la habitación', 'Cafetería de altura', 'Estacionamiento techado', 'Agua caliente presurizada'],
          bookingTip: 'Excelente para salir caminando de noche a cenar tlayoyos al zócalo.'
        },
        {
          id: 'meson-de-la-sacristia',
          name: 'Mesón de la Sacristía Cuetzalan',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1450,
          pricePerPersonTotal: 966,
          image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '50 Mbps Fibra Óptica',
          hasStarlink: false,
          workFriendlyRating: 5,
          description: 'Arquitectura vernácula con muros de adobe y vigas de cedro, balcones de herrería con vista panorámica a los tejados y la parroquia de San Francisco.',
          amenities: ['Balcón privado', 'Escritorio de trabajo', 'Café de cortesía 24h', 'Estacionamiento con valet'],
          bookingTip: 'Elegir las habitaciones del piso superior para vistas de la neblina matutina.'
        },
        {
          id: 'cabanas-reserva-bosque',
          name: 'Cabañas Reserva El Bosque de Niebla',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1600,
          pricePerPersonTotal: 1066,
          image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '160 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Alojamiento privado inmerso en bosque de helechos gigantes con antena Starlink propia, terraza privada, fogatero y cocina equipada para 3 personas.',
          amenities: ['Starlink 160 Mbps', 'Cocina integral', 'Fogatero privado', 'Terraza panorámica', 'Portón de seguridad'],
          bookingTip: 'La opción ideal si buscan conectividad satelital de alta velocidad sin ruido citadino.'
        }
      ],
      gastronomy: [
        {
          name: 'Tlayoyos de Alberjón con Hoja de Aguacate',
          spot: 'Mercado de Artesanías de Cuetzalan',
          description: 'Masa azul rellena de alberjón sazonado con hoja de aguacate, queso de rancho fresco y salsa verde martajada con molcajete.',
          image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 85
        },
        {
          name: 'Mole de Pipián Verde con Carne Ahumada',
          spot: 'Restaurante El Patio Nahua',
          description: 'Pipián espeso molido en metate con pepita de calabaza y carne de cerdo ahumada lentamente con leña de encino.',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 160
        },
        {
          name: 'Yolixpa Artesanal (Digestivo de 24 Hierbas)',
          spot: 'Café Peña Los Corceles',
          description: 'Licor tradicional prehispánico elaborado con hierbas silvestres de la sierra, aguardiente de caña y miel de abeja melipona.',
          image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 70
        },
        {
          name: 'Café de Especialidad Typica & Pan de Plátano',
          spot: 'Café de la Niebla & Tostador',
          description: 'Extracción en prensa francesa de grano arábica cosechado a 1,100 msnm, acompañado de pan artesanal horneado con piloncillo serrano.',
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 110
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: false,
      bestSpot: 'Hotel Taselotzin (Lobby/Terraza)',
      speedMbps: '35–45 Mbps Fibra Óptica',
      scheduleFitNote: 'Conexión estable probada para videollamadas matutinas de 8:30 AM a 1:30 PM. Hay mesas amplias y enchufes en áreas comunes.'
    },
    packingItems: {
      motoEssentials: ['Traje de lluvia 100% impermeable', 'Cubrebotas', 'Dry-bag para laptops', 'Grasa para cadena'],
      carEssentials: ['Mochila acolchada para laptops', 'Cobija ligera', 'Sombrilla amplia', 'Calzado antiderrapante'],
      general: ['Efectivo (pocos cajeros en sierra)', 'Repelente biodegradable', 'Pantalones de secado rápido']
    }
  },
  {
    id: 'ruta-2',
    number: 2,
    title: 'Ruta 2 · Xicotepec & Presas de Necaxa',
    subtitle: 'Asfalto de Cuota Impecable, Viaductos y Miradores Serranos',
    destination: 'Xicotepec de Juárez & Necaxa',
    state: 'Puebla',
    tagline: 'La mejor rodada en moto: asfalto premium, curvas peraltadas y lagos',
    heroImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Puente San Marcos: el viaducto especial de la autopista México-Tuxpan'
      },
      {
        url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
        caption: 'Presa de Necaxa y bosque de niebla al amanecer'
      },
      {
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
        caption: 'Mirador de la Virgen de Guadalupe en la cima rocosa de Xicotepec'
      }
    ],
    vibe: 'Pista de curvas premium, ingeniería carretera, café gourmet y tranquilidad lacustre',
    weatherSummary: {
      dayTemp: '20°C – 24°C',
      nightTemp: '12°C – 15°C',
      condition: 'Templado agradable, mañanas despejadas y bruma ligera',
      altitude: '1,200 msnm'
    },
    logistics: {
      interlomas: {
        distanceKm: 212,
        drivingTime: '2h 45m',
        routeSummary: 'Chamapa-Lechería → Autopista Pirámides-Tulancingo → Autopista 132D México-Tuxpan directa',
        tollsOneWayCar: 392,
        tollsOneWayMoto: 196,
        fuelRoundtripCar: 1150,
        fuelRoundtripMoto: 580
      },
      cocoyoc: {
        distanceKm: 278,
        drivingTime: '3h 45m',
        routeSummary: 'La Pera-Cuautla / Arco Norte tramo Pachuca → Entronque Tulancingo → México-Tuxpan 132D',
        tollsOneWayCar: 495,
        tollsOneWayMoto: 248,
        fuelRoundtripCar: 1400,
        fuelRoundtripMoto: 700
      },
      dualConvergencia: {
        meetingPointName: 'Caseta Pirámides / Arco Norte Oxxo',
        meetingPointDesc: 'Enlace natural saliendo de Chamapa y de Morelos. Gran explanada para checar motos y cargar gasolina.',
        kmPatricio: 110,
        kmMichDiego: 65,
        estimatedHour: '08:15 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Piramides+Arco+Norte'
      }
    },
    motoVsCar: {
      motoScore: 96,
      carScore: 90,
      recommendedMode: 'moto',
      verdictSummary: 'Ruta óptima para motocicleta. El 95% del trayecto transcurre por la Autopista 132D México-Tuxpan: asfalto con agarre impecable, peraltes de alta velocidad, túneles iluminados y el monumental Puente San Marcos. El acceso a Xicotepec es rápido y seguro.',
      asphaltCondition: {
        score: 5,
        description: 'Pavimento nuevo de cuota de primer nivel. Señalización reflectiva y cero baches.',
        gravelAlert: false,
        unpavedKm: 0
      },
      curvesAndTechnicality: {
        level: 'Pista de curvas premium',
        description: 'Curvas amplias, peraltadas y de radio constante ideales para ritmo ágil en moto o coche.',
        blindCurves: false,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '22°C',
        nightTemp: '13°C',
        rainRisk: 'Bajo en estas fechas',
        motoGearNeeded: ['Chamarra touring ventilada o piel', 'Guantes con protecciones']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Cero vibración severa; asfalto liso.',
        campingGearCapacity: 'Muy cómoda para ambos modos.',
        passengerFatigueScore: 1
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 196,
        tollsCarMXN: 392,
        fuelMotoMXN: 580,
        fuelCarMXN: 1150,
        maxKmWithoutGasStation: 35
      },
      prosMoto: [
        'La mejor infraestructura carretera de todo el centro del país',
        'El paso por el Puente San Marcos (segundo más alto del mundo) es memorable en dos ruedas',
        'Ahorro del 50% en peajes CAPUFE ($392 vs $196)'
      ],
      consMoto: [
        'Vientos cruzados ligeros en el viaducto San Marcos'
      ],
      prosCar: [
        'Viaje súper relajado, sin curvas cerradas ni estrés de tráfico',
        'Llegada en menos de 3 horas desde Interlomas'
      ],
      consCar: [
        'Costo de casetas de cuota algo más elevado para 1 solo auto si no van 3'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 780,
      camping2NightsAvgPerPerson: 380,
      food3DaysPerPerson: 680,
      activitiesAvgPerPerson: 380
    },
    options: {
      mustDoHighlights: [
        {
          id: 'x-1',
          title: 'Paseo en Lancha y Cañón de las Presas de Necaxa',
          category: 'Aventura',
          description: 'Navegación entre las históricas presas de la primera hidroeléctrica de México rodeadas de paredes de pinos y orquídeas.',
          image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
          duration: '2h 30m',
          costEstimate: 160,
          highlightNote: 'En el embarcadero de Nuevo Necaxa se contrata lancha local privada por $450 total.',
          googleMapsUrl: 'https://maps.google.com/?q=Presa+Necaxa+Puebla'
        },
        {
          id: 'x-2',
          title: 'Mirador Monumental de La Xochipila',
          category: 'Mirador',
          description: 'Santuario prehispánico nahua de curanderos milenarios ubicado sobre un peñasco rocoso con vista de 360° al valle de Xicotepec.',
          image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
          duration: '1h 30m',
          costEstimate: 40,
          highlightNote: 'Lugar místico y silencioso; atardeceres espectaculares.',
          googleMapsUrl: 'https://maps.google.com/?q=La+Xochipila+Xicotepec'
        },
        {
          id: 'x-3',
          title: 'Ruta Cafetalera y Catas de Café Typica',
          category: 'Cultura / Pueblo',
          description: 'Visita a fincas de café de sombra donde explican el proceso de beneficiado y secado en zaranda con degustación de café premiado.',
          image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
          duration: '2h 00m',
          costEstimate: 120,
          highlightNote: 'Imperdible llevar café en grano recién tostado a casa.',
          googleMapsUrl: 'https://maps.google.com/?q=Fincas+de+Cafe+Xicotepec'
        },
        {
          id: 'x-4',
          title: 'Mirador Cerro del Tabacal y Cruz Monumental',
          category: 'Mirador',
          description: 'Cresta panorámica con la escultura monumental de la Virgen de Guadalupe más alta del mundo al aire libre y vista de 360° al cañón.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
          duration: '1h 30m',
          costEstimate: 30,
          highlightNote: 'Vistas impresionantes hacia las nubes que entran por el Golfo de México.',
          googleMapsUrl: 'https://maps.google.com/?q=Monumento+Virgen+Guadalupe+Xicotepec'
        },
        {
          id: 'x-5',
          title: 'Cascada de San Pedro Tlapehuala y Poza Escondida',
          category: 'Naturaleza',
          description: 'Caída de agua cristalina encañonada en vegetación subtropical húmeda ideal para un chapuzón revitalizante.',
          image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
          duration: '2h 45m',
          costEstimate: 80,
          highlightNote: 'Ruta corta de senderismo; llevar ropa de cambio y calzado con agarre.',
          googleMapsUrl: 'https://maps.google.com/?q=Cascadas+Xicotepec'
        }
      ],
      lodgings: [
        {
          id: 'hotel-mi-ranchito',
          name: 'Hotel Mi Ranchito & Cabañas',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1200,
          pricePerPersonTotal: 800,
          image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '50 Mbps (Fibra óptica simétrica en todo el complejo)',
          hasStarlink: false,
          workFriendlyRating: 5,
          description: 'Histórico hotel colonial de jardines frondosos, alberca climatizada y cabañas privadas. Amplios escritorios y silencio absoluto para llamadas.',
          amenities: ['Alberca climatizada', 'Wi-Fi 50 Mbps', 'Restaurante campestre', 'Estacionamiento privado con portón cerrado'],
          bookingTip: 'La opción predilecta para trabajar de 8:30 AM a 1:30 PM en terraza privada.'
        },
        {
          id: 'glamping-necaxa',
          name: 'Cabañas del Lago Necaxa',
          type: 'Glamping',
          pricePerNightTotal: 950,
          pricePerPersonTotal: 633,
          image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '30 Mbps (Starlink Mini instalado)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Cabañas de madera frente al espejo de agua de la presa de Necaxa con fogatero privado nocturno.',
          amenities: ['Vista directa al lago', 'Starlink verificado', 'Muelle privado', 'Fogata con bombones'],
          bookingTip: 'Llevar sudadera abrigadora para la noche junto al fuego.'
        },
        {
          id: 'casa-del-cafe-xicotepec',
          name: 'Hotel Boutique Casa del Café',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1350,
          pricePerPersonTotal: 900,
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '65 Mbps Fibra Óptica Dedicada',
          hasStarlink: false,
          workFriendlyRating: 5,
          description: 'Casona señorial en el centro histórico con patio con jardín interior y cafetería de especialidad con mesas ergonómicas para laptop.',
          amenities: ['Wi-Fi alta velocidad', 'Desayuno huasteco incluido', 'Estacionamiento techado', 'Aire acondicionado'],
          bookingTip: 'Excelente relación costo-beneficio y máxima comodidad para trabajo matutino.'
        },
        {
          id: 'villa-panoramica-necaxa',
          name: 'Villa Panorámica Cañón de Necaxa',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1550,
          pricePerPersonTotal: 1033,
          image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '180 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Chalet de montaña con ventanales de piso a techo sobre la presa de Necaxa, chimenea de piedra y terraza volada para reuniones al atardecer.',
          amenities: ['Starlink 180 Mbps', 'Chimenea de leña', 'Terraza volada', 'Parrilla asador', 'Cochera para 2 autos/motos'],
          bookingTip: 'Privacidad absoluta con vistas incomparables del bosque de niebla.'
        }
      ],
      gastronomy: [
        {
          name: 'Cecina Serrana Ahumada con Enchiladas Huastecas',
          spot: 'El Mesón del Café',
          description: 'Corte fino de res curado con sal de grano y ahumado al natural, acompañado de enchiladas de chile chiltepín y frijoles negros refritos.',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 145
        },
        {
          name: 'Molotes de Plátano Macho Rellenos de Queso Crema',
          spot: 'Fonda Tradicional Doña Tere',
          description: 'Croquetas crujientes de plátano macho dorado rellenas de queso fresco doble crema y bañadas en frijoles y crema ácida.',
          image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 80
        },
        {
          name: 'Chiltepín & Carne Asada a la Leña',
          spot: 'Restaurante Los Portales',
          description: 'Corte de arrachera serrana marinada con naranja agria y orégano de monte, asada a las brasas con cebollitas cambray.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 190
        },
        {
          name: 'Pan Fino de Maíz con Chocolate Caliente de Metate',
          spot: 'Panadería Artesanal La Tradición',
          description: 'Bizcocho esponjoso de elote dulce recién horneado servido con chocolate espumado con molinillo de madera de cedro.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 75
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Hotel Mi Ranchito / Cabañas Lago Necaxa',
      speedMbps: '30–50 Mbps Fibra y Starlink',
      scheduleFitNote: 'Señal sin interrupciones. Patricio puede tomar videollamadas con fondo de jardines o presa sin ruido exterior.'
    },
    packingItems: {
      motoEssentials: ['Lentes oscuros para túneles con cambio rápido', 'Herramienta básica Allen y presión de llantas'],
      carEssentials: ['Cargadores múltiples 12V / USB-C para laptops y celulares'],
      general: ['Traje de baño para alberca climatizada o paseo en lago']
    }
  },
  {
    id: 'ruta-3',
    number: 3,
    title: 'Ruta 3 · Jalcomulco & Cañón de Apazapan',
    subtitle: 'Ríos Tropicales, Clima Cálido (28°C) y Aguas Termales',
    destination: 'Jalcomulco & Apazapan',
    state: 'Veracruz',
    tagline: 'Escapada al calor tropical: río salvaje, acamayas y alberca',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Rafting y rápidos en el Río La Antigua / Pescados'
      },
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Cañón verde tropical de Apazapan con albercas naturales'
      },
      {
        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
        caption: 'Ecolodges y carpas tipo safari con alberca'
      }
    ],
    vibe: 'Cálido, aventurero, selvático, cervezas heladas junto al río y comida de mariscos',
    weatherSummary: {
      dayTemp: '26°C – 29°C',
      nightTemp: '18°C – 21°C',
      condition: 'Cálido tropical soleado, cero frío invernal',
      altitude: '380 msnm'
    },
    logistics: {
      interlomas: {
        distanceKm: 345,
        drivingTime: '4h 30m',
        routeSummary: 'Autopista México-Puebla → Autopista 140D Perote-Xalapa → Desviación Coatepec → Jalcomulco',
        tollsOneWayCar: 450,
        tollsOneWayMoto: 225,
        fuelRoundtripCar: 1650,
        fuelRoundtripMoto: 820
      },
      cocoyoc: {
        distanceKm: 310,
        drivingTime: '3h 45m',
        routeSummary: 'Autopista Siglo XXI → Perote 140D → Enlace Coatepec → Jalcomulco (muy fluida)',
        tollsOneWayCar: 425,
        tollsOneWayMoto: 212,
        fuelRoundtripCar: 1500,
        fuelRoundtripMoto: 750
      },
      dualConvergencia: {
        meetingPointName: 'Caseta Cantona / Perote Libramiento',
        meetingPointDesc: 'Enlace en el altiplano poblano antes de iniciar el descenso cálido a Veracruz.',
        kmPatricio: 185,
        kmMichDiego: 210,
        estimatedHour: '09:45 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Cantona+Perote'
      }
    },
    motoVsCar: {
      motoScore: 85,
      carScore: 86,
      recommendedMode: 'car',
      verdictSummary: 'La opción predilecta para clima cálido garantizado (28°C) y ausencia de frío de montaña. Excelente tanto en coche como en moto. El descenso de Perote hacia Xalapa tiene curvas panorámicas de cuota con excelente visibilidad.',
      asphaltCondition: {
        score: 4,
        description: 'Autopistas 140D de cuota muy buenas. El tramo final Coatepec a Jalcomulco es estatal con algunas curvas estrechas pero pavimentado.',
        gravelAlert: false,
        unpavedKm: 1
      },
      curvesAndTechnicality: {
        level: 'Media',
        description: 'Bajada de cuota fluida con amplias vistas del Cofre de Perote y Pico de Orizaba.',
        blindCurves: false,
        fogRisk: 'Bajo'
      },
      weatherExposure: {
        dayTemp: '28°C',
        nightTemp: '19°C',
        rainRisk: 'Mínimo (temporada seca)',
        motoGearNeeded: ['Equipo de malla transpirable', 'Mochila de hidratación Camelbak']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'Ambiente cálido y seco, sin riesgo de lluvia para equipo.',
        campingGearCapacity: 'Ecolodges ofrecen tiendas montadas tipo glamping safari.',
        passengerFatigueScore: 2
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 225,
        tollsCarMXN: 450,
        fuelMotoMXN: 820,
        fuelCarMXN: 1650,
        maxKmWithoutGasStation: 40
      },
      prosMoto: [
        'El clima cálido permite rodar en chamarra ligera sin congelarse',
        'El descenso de Perote a la cuenca del río es espectacular'
      ],
      consMoto: [
        'El calor en tráfico urbano de Coatepec puede sofocar con equipo pesado'
      ],
      prosCar: [
        'Aire acondicionado para las horas de mayor calor del mediodía',
        'Fácil traslado de ropa mojada después del rafting o aguas termales'
      ],
      consCar: [
        'Distancia ligeramente mayor (310–345 km)'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 920,
      camping2NightsAvgPerPerson: 420,
      food3DaysPerPerson: 850,
      activitiesAvgPerPerson: 850
    },
    options: {
      mustDoHighlights: [
        {
          id: 'j-1',
          title: 'Descenso en Balsa por los Rápidos del Río Pescados',
          category: 'Aventura',
          description: 'Rafting Clase III/IV en el cañón del río La Antigua con guías certificados y equipo de seguridad completo.',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
          duration: '3h 30m',
          costEstimate: 650,
          highlightNote: 'Adrenalina pura garantizada con temperatura de agua templada deliciosa.',
          googleMapsUrl: 'https://maps.google.com/?q=Rafting+Jalcomulco+Rio+Pescados'
        },
        {
          id: 'j-2',
          title: 'Aguas Termales y Pozas de Carrizal / Apazapan',
          category: 'Aguas Termales',
          description: 'Manantiales sulfurosos cálidos a 38°C enclavados junto al río en el cañón de Apazapan.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
          duration: '3h 00m',
          costEstimate: 140,
          highlightNote: 'Súper relajante para la tarde después de chambear.',
          googleMapsUrl: 'https://maps.google.com/?q=Aguas+Termales+Carrizal+Apazapan'
        },
        {
          id: 'j-3',
          title: 'Circuito de Tirolesas Cañón de La Bruja',
          category: 'Aventura',
          description: 'Líneas de tirolesa sobre el dosel de la selva tropical y cañones del río con puentes tibetanos colgantes.',
          image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
          duration: '2h 30m',
          costEstimate: 320,
          highlightNote: 'Vistas panorámicas del cañón desde plataformas elevadas.',
          googleMapsUrl: 'https://maps.google.com/?q=Tirolesas+Jalcomulco'
        },
        {
          id: 'j-4',
          title: 'Sendero del Puente Colgante y Huertas de Mango',
          category: 'Naturaleza',
          description: 'Caminata escénica cruzando el puente colgante sobre el Río La Antigua con avistamiento de tucanes y orquídeas silvestres.',
          image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
          duration: '1h 30m',
          costEstimate: 40,
          highlightNote: 'Ruta llana y muy agradable para hacer al amanecer antes de conectar la laptop.',
          googleMapsUrl: 'https://maps.google.com/?q=Puente+Colgante+Jalcomulco'
        }
      ],
      lodgings: [
        {
          id: 'picocanoa-rodavento',
          name: 'Picocanoa Rodavento Ecolodge',
          type: 'Ecolodge',
          pricePerNightTotal: 1400,
          pricePerPersonTotal: 933,
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '60 Mbps (Starlink Business instalado)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Ecolodge de diseño con alberca al aire libre, tirolesa, bar junto al río y cabañas de adobe y palma con aire acondicionado.',
          amenities: ['Alberca', 'Starlink 60 Mbps', 'Bar de cócteles', 'Restaurante con mariscos frescos', 'Aire acondicionado'],
          bookingTip: 'La mejor infraestructura de trabajo remoto de todo Jalcomulco.'
        },
        {
          id: 'rio-sol-glamping',
          name: 'Río Sol Safari Glamping & Tents',
          type: 'Glamping',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '120 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Carpas safari de lujo sobre plataformas de teca frente al río con baño privado, camas queen size y terraza de trabajo con vista al agua.',
          amenities: ['Starlink 120 Mbps', 'Terraza privada', 'Muelle al río', 'Alberca de manantial', 'Desayuno continental'],
          bookingTip: 'El sonido del río de fondo es inmejorable para relajarse y concentrarse.'
        },
        {
          id: 'hotel-carrizal-spa',
          name: 'Hotel Boutique & Spa Aguas Termales Carrizal',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1250,
          pricePerPersonTotal: 833,
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '45 Mbps Fibra Óptica',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Complejo con acceso ilimitado a albercas de agua termal templada a 38°C, rodeado de palmeras y jardines subtropicales.',
          amenities: ['Acceso a termas 24h', 'Wi-Fi en habitaciones y palapas', 'Restaurante veracruzano', 'Estacionamiento privado'],
          bookingTip: 'Ideal para quienes quieren terminar la jornada de trabajo directo en aguas termales.'
        },
        {
          id: 'cabanas-aventura-jalcomulco',
          name: 'Cabañas Aventura Riverside',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 950,
          pricePerPersonTotal: 633,
          image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '35 Mbps Wi-Fi',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Cabañas de mampostería y teja tradicional con porche con hamacas frente al jardín central y zona de asador.',
          amenities: ['Hamacas en terraza', 'Estacionamiento cerrado', 'Asadores exteriores', 'Agua caliente presurizada'],
          bookingTip: 'Excelente opción económica para grupo de 3 personas que prioriza aventura al aire libre.'
        }
      ],
      gastronomy: [
        {
          name: 'Acamayas al Mojo de Ajo o al Chipe',
          spot: 'Restaurante Las Gaviotas a orillas del Río',
          description: 'Langostinos gigantes de río asados a la plancha con mantequilla de rancho, ajo dorado y salsa secreta de chile chiltepín.',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 260
        },
        {
          name: 'Pescado en Tikin Xic o a la Veracruzana',
          spot: 'Palapas del Río Jalcomulco',
          description: 'Robalo fresco guisado con jitomate criollo, alcaparras, aceitunas y chile güero.',
          image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 180
        },
        {
          name: 'Tamales de Flor de Izote & Cecina de La Huasteca',
          spot: 'Fonda Doña Lucha en el Zócalo',
          description: 'Tamal tierno envuelto en hoja de plátano con flor de izote tierna, salsa de jitomate de milpa y cecina frita.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 95
        },
        {
          name: 'Torito Veracruzano de Cacahuate & Café con Hielo',
          spot: 'La Terraza del Río',
          description: 'Bebida veracruzana tradicional cremosa a base de leche evaporada, cacahuate tostado y licor de caña artesanal.',
          image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 70
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Picocanoa Rodavento (Terraza Alberca)',
      speedMbps: '60 Mbps Starlink verificado',
      scheduleFitNote: 'Patricio trabaja de 8:30 AM a 1:30 PM junto a la alberca con sombra, enchufes y café de Huatusco sin interrupciones.'
    },
    packingItems: {
      motoEssentials: ['Traje ventilado de verano', 'Bloqueador solar', 'Mochila de hidratación'],
      carEssentials: ['Toallas grandes de alberca', 'Hielera con bebidas'],
      general: ['Traje de baño', 'Sandalias / escarpines para río', 'Gorra']
    }
  },
  {
    id: 'ruta-4',
    number: 4,
    title: 'Ruta 4 · San Joaquín & Misión de Bucareli',
    subtitle: 'Sierra Gorda Profunda, Grutas Milenarias y Cañón Desértico',
    destination: 'San Joaquín & Bucareli',
    state: 'Querétaro',
    tagline: 'Aventura serrana: cañones escarpados, ruinas de misiones y pinos',
    heroImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=1000&q=80',
        caption: 'Cabañas alpinas entre neblina y pinos en San Joaquín'
      },
      {
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
        caption: 'Misión franciscana inconclusa de Bucareli en el fondo del cañón'
      },
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Grutas de los Herrera y formaciones de estalactitas'
      }
    ],
    vibe: 'Serrano profundo, olor a fogata y pino, aventura 4x4 en cañones y cielo estrellado',
    weatherSummary: {
      dayTemp: '16°C – 20°C',
      nightTemp: '6°C – 10°C',
      condition: 'Frío de montaña en San Joaquín; cálido seco en el cañón de Bucareli',
      altitude: '2,400 msnm (Pueblo) / 1,200 msnm (Cañón)'
    },
    logistics: {
      interlomas: {
        distanceKm: 285,
        drivingTime: '4h 10m',
        routeSummary: 'Chamapa → Autopista 57 México-Qro → Salida Palmillas → San Juan del Río → Cadereyta → MEX-120 San Joaquín',
        tollsOneWayCar: 320,
        tollsOneWayMoto: 160,
        fuelRoundtripCar: 1380,
        fuelRoundtripMoto: 690
      },
      cocoyoc: {
        distanceKm: 360,
        drivingTime: '5h 15m',
        routeSummary: 'Cuautla → Arco Norte tramo Tula → Entronque Autopista 57 Norte → Cadereyta → San Joaquín',
        tollsOneWayCar: 545,
        tollsOneWayMoto: 272,
        fuelRoundtripCar: 1750,
        fuelRoundtripMoto: 880
      },
      dualConvergencia: {
        meetingPointName: 'Caseta Palmillas / Parador San Juan',
        meetingPointDesc: 'Sobre la Autopista 57 en el km 148. Gran parador con comida, gasolina y cajeros.',
        kmPatricio: 195,
        kmMichDiego: 125,
        estimatedHour: '09:00 AM',
        googleMapsUrl: 'https://maps.google.com/?q=Caseta+Palmillas+Queretaro'
      }
    },
    motoVsCar: {
      motoScore: 72,
      carScore: 91,
      recommendedMode: 'car',
      verdictSummary: 'Recomendado en camioneta o SUV. Aunque el asfalto hasta San Joaquín es fluido, el descenso a la Misión de Bucareli tiene 14 km de terracería pedregosa con pendientes pronunciadas. En camioneta es una travesía panorámica; en moto de calle puede ser castigador.',
      asphaltCondition: {
        score: 3,
        description: 'Autopista 57 y carretera 120 en buen estado. Bajada a Bucareli con terracería pedregosa.',
        gravelAlert: true,
        unpavedKm: 14
      },
      curvesAndTechnicality: {
        level: 'Alta (Técnica)',
        description: 'Curvas cerradas de montaña en ascenso a 2,400 metros y posterior descenso al cañón.',
        blindCurves: true,
        fogRisk: 'Moderado'
      },
      weatherExposure: {
        dayTemp: '18°C',
        nightTemp: '7°C',
        rainRisk: 'Bajo',
        motoGearNeeded: ['Equipo térmico completo de invierno', 'Primera capa térmica']
      },
      cargoAndWorkSuitability: {
        laptopProtection: 'En camioneta no sufren con la terracería; en moto requiere fijación muy firme.',
        campingGearCapacity: 'Excelente para llevar leña, cobijas térmicas y hielera.',
        passengerFatigueScore: 4
      },
      gasStationsAndTolls: {
        tollsMotoMXN: 160,
        tollsCarMXN: 320,
        fuelMotoMXN: 690,
        fuelCarMXN: 1380,
        maxKmWithoutGasStation: 50
      },
      prosMoto: [
        'Curvas hermosas entre pinos desde Cadereyta hasta San Joaquín'
      ],
      consMoto: [
        'Terracería con piedras sueltas en la bajada al cañón de Bucareli',
        'Frío intenso en la noche (baja a 6°C)'
      ],
      prosCar: [
        'Capacidad 4x4 o de camioneta para bajar al cañón sin preocupaciones',
        'Calefacción nocturna y espacio de cajuela para ropa de frío'
      ],
      consCar: [
        'Tráfico de tráileres en la Autopista 57 en horas pico'
      ]
    },
    costBaseline: {
      hotel2NightsAvgPerPerson: 880,
      camping2NightsAvgPerPerson: 350,
      food3DaysPerPerson: 720,
      activitiesAvgPerPerson: 450
    },
    options: {
      mustDoHighlights: [
        {
          id: 'b-1',
          title: 'Expedición al Cañón y Misión Inconclusa de Bucareli',
          category: 'Cultura / Pueblo',
          description: 'Misión del siglo XVIII erigida en el fondo de una garganta rocosa junto al río Extoraz con circuito de 8 tirolesas sobre el cañón.',
          image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
          duration: '4h 00m',
          costEstimate: 250,
          highlightNote: 'Paisajes que parecen sacados del viejo oeste mexicano.',
          googleMapsUrl: 'https://maps.google.com/?q=Mision+de+Bucareli+Queretaro'
        },
        {
          id: 'b-2',
          title: 'Grutas de los Herrera',
          category: 'Naturaleza',
          description: 'Cavernas milenarias con caprichosas estalactitas y estalagmitas que asemejan figuras de animales e iglesias góticas.',
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
          duration: '1h 45m',
          costEstimate: 80,
          highlightNote: 'Fácil acceso sobre la carretera principal a San Joaquín.',
          googleMapsUrl: 'https://maps.google.com/?q=Grutas+de+los+Herrera+San+Joaquin'
        },
        {
          id: 'b-3',
          title: 'Zona Arqueológica Ranas y Mirador de la Cumbre',
          category: 'Cultura / Pueblo',
          description: 'Antigua ciudadela minera chichimeca y huasteca construida sobre el filo de una montaña con 3 juegos de pelota ceremoniales.',
          image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
          duration: '2h 15m',
          costEstimate: 90,
          highlightNote: 'Caminata fresca entre coníferas con miradores a los valles profundos de la sierra.',
          googleMapsUrl: 'https://maps.google.com/?q=Zona+Arqueologica+Ranas+San+Joaquin'
        },
        {
          id: 'b-4',
          title: 'Mirador de Cuatro Palos (Mar de Niebla)',
          category: 'Mirador',
          description: 'Cresta rocosa icónica de la Sierra Gorda donde se contempla el amanecer sobre un mar de nubes y el Cerro de la Media Luna.',
          image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
          duration: '2h 30m',
          costEstimate: 80,
          highlightNote: 'Llegar 6:30 AM para apreciar el espectáculo visual del amanecer.',
          googleMapsUrl: 'https://maps.google.com/?q=Mirador+Cuatro+Palos+Queretaro'
        }
      ],
      lodgings: [
        {
          id: 'cabanas-campo-alegre',
          name: 'Cabañas Parque Campo Alegre',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1300,
          pricePerPersonTotal: 866,
          image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '35 Mbps (Enlace satelital Starlink)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Cabañas rústicas de piedra y madera entre el bosque de coníferas con chimenea de tiro natural y área de asador.',
          amenities: ['Chimenea con leña incluida', 'Starlink verificado', 'Estacionamiento junto a cabaña', 'Parrilla para asados'],
          bookingTip: 'Llevar bombones, vino tinto y chamarra caliente para las noches.'
        },
        {
          id: 'bucareli-extremo-glamping',
          name: 'Bucareli Extremo Eco-Camp & Cabañas',
          type: 'Glamping',
          pricePerNightTotal: 1200,
          pricePerPersonTotal: 800,
          image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '120 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Emplazamiento en el fondo del cañón del río Extoraz junto a la misión franciscana con alberca rústica y vistas a paredes verticales de roca.',
          amenities: ['Starlink 120 Mbps', 'Alberca de agua de manantial', 'Restaurante de campo', 'Área de fogatas'],
          bookingTip: 'La temperatura en el cañón es 10°C más templada que en San Joaquín centro.'
        },
        {
          id: 'hotel-casona-san-joaquin',
          name: 'Hotel Casona Colonial San Joaquín',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '40 Mbps Fibra Óptica',
          hasStarlink: false,
          workFriendlyRating: 4,
          description: 'Hotel céntrico con muros de piedra y cantera rosa, techos de vigas de madera y patio interior protegido del frío serrano.',
          amenities: ['Calefacción en habitaciones', 'Wi-Fi en patio y cuartos', 'Cafetería tradicional', 'Estacionamiento techado'],
          bookingTip: 'Ideal para quienes quieren cenar y pasear a pie por el zócalo en la noche.'
        },
        {
          id: 'posada-del-minero-chalets',
          name: 'Posada del Minero & Chalets Alpinos',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1400,
          pricePerPersonTotal: 933,
          image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '150 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Chalets alpinos con chimeneas de cantera, amplios escritorios de madera maciza, ventanales al bosque y cocina completa.',
          amenities: ['Starlink 150 Mbps', 'Chimenea de leña', 'Cocina equipada', 'Terraza panorámica', 'Portón privado'],
          bookingTip: 'Excelente distribución y espacio cómodo para 3 adultos trabajando con laptops.'
        }
      ],
      gastronomy: [
        {
          name: 'Barbacoa de Borrego en Horno de Tierra de Cadereyta',
          spot: 'El Borrego de Oro (sobre MEX-120)',
          description: 'Penca de maguey tatemada con consomé caliente garbanzado y tortillas de maíz criollo recién salidas del comal.',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 170
        },
        {
          name: 'Gorditas de Maíz Quebrado de Chicharrón y Migajas',
          spot: 'Parador Gastronómico San Joaquín',
          description: 'Masa de maíz quebrado frita en comal rellena de asiento de manteca con queso y salsa molcajeteada.',
          image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 85
        },
        {
          name: 'Cecina Serrana con Enchiladas Queretanas y Nopal Asado',
          spot: 'Restaurante La Cabaña Serrana',
          description: 'Carne magra de res curada artesanalmente acompañada de enchiladas en mole rojo de xoconostle y queso de rancho.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 155
        },
        {
          name: 'Licor de Manzana de San Joaquín & Atez de Guayaba',
          spot: 'Parador Ecoturístico Campo Alegre',
          description: 'Destilado tradicional de manzana perón de huertos serranos, perfecto como digestivo junto a la fogata nocturna.',
          image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 65
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Cabañas Campo Alegre',
      speedMbps: '35 Mbps Starlink',
      scheduleFitNote: 'Conectividad satelital que permite trabajar sin problemas de 8:30 AM a 1:30 PM antes de salir a Bucareli.'
    },
    packingItems: {
      motoEssentials: ['Ropa interior térmica', 'Guantes de invierno con forro'],
      carEssentials: ['Cobijas gruesas', 'Leña seca y encendedores', 'Botas de caminata'],
      general: ['Efectivo indispensable', 'Chamarra abrigadora rompevientos']
    }
  },
  {
    id: 'ruta-5',
    number: 5,
    title: 'Ruta 5 · Combo Hidalgo: Kinjua + Mineral del Chico',
    subtitle: 'Pozas Termales Turquesa en el Cañón y Bosque Alpino',
    destination: 'Manantiales Kinjua & Mineral del Chico',
    state: 'Hidalgo',
    tagline: 'El mayor contraste: oasis termal azul turquesa y bosque de pinos',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Pozas termales de agua azul turquesa cristalina en Manantiales Kinjua'
      },
      {
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Parque Nacional Mineral del Chico con peñas y bosque denso de oyameles'
      },
      {
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
        caption: 'Presa El Cedral y senderos para cabalgatas'
      }
    ],
    vibe: 'Aventura agreste, cañón semiárido con pozas termales color turquesa y cabañas de montaña',
    weatherSummary: {
      dayTemp: '24°C (Kinjua) / 15°C (Chico)',
      nightTemp: '6°C – 9°C (Chico)',
      condition: 'Oasis cálido en la barranca (30°C agua termal); frío de pinar en El Chico',
      altitude: '1,400 msnm (Kinjua) / 2,800 msnm (Chico)'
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
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          duration: '4h 00m',
          costEstimate: 150,
          highlightNote: 'Uno de los secretos mejor guardados de Hidalgo; agua tibia y transparente.',
          googleMapsUrl: 'https://maps.google.com/?q=Manantiales+Kinjua+Hidalgo'
        },
        {
          id: 'k-2',
          title: 'Parque Nacional Mineral del Chico & Presa El Cedral',
          category: 'Naturaleza',
          description: 'Bosque protegido de oyameles con lago para lanchas, tirolesas entre copas de árboles y senderos de montaña.',
          image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
          duration: '3h 00m',
          costEstimate: 120,
          highlightNote: 'A solo 30 min de Pachuca; aire puro alpino.',
          googleMapsUrl: 'https://maps.google.com/?q=Mineral+del+Chico+Parque+Nacional'
        },
        {
          id: 'k-3',
          title: 'Mirador Peña del Cuervo & Formaciones Los Monjes',
          category: 'Mirador',
          description: 'Mirador circular de cantera en la cima de una peña de 2,770 msnm con vista de 360° al bosque y las rocas monolíticas.',
          image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
          duration: '2h 00m',
          costEstimate: 50,
          highlightNote: 'Acceso fácil en auto hasta la base y 10 minutos de escalones de piedra.',
          googleMapsUrl: 'https://maps.google.com/?q=Pena+del+Cuervo+Mineral+del+Chico'
        },
        {
          id: 'k-4',
          title: 'Vía Ferrata y Cañonismo en La Tanda',
          category: 'Aventura',
          description: 'Ruta de escalada asistida con peldaños de acero y puentes tibetanos suspendidos a 200 metros de altura sobre el valle.',
          image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80',
          duration: '3h 30m',
          costEstimate: 480,
          highlightNote: 'Experiencia épica para amantes de la adrenalina con equipo y arnés de seguridad homologado.',
          googleMapsUrl: 'https://maps.google.com/?q=Via+Ferrata+Mineral+del+Chico'
        }
      ],
      lodgings: [
        {
          id: 'hotel-el-chico',
          name: 'Hotel Boutique El Cedral / Mineral del Chico',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1100,
          pricePerPersonTotal: 733,
          image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '40 Mbps (Fibra óptica en centro / Starlink en cabañas)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Cabañas rodeadas de oyameles a 5 minutos del pueblo mágico. Chimenea de leña, café de olla matutino y conexión estable.',
          amenities: ['Chimenea', 'Starlink verificado', 'Estacionamiento privado', 'Restaurante con trucha fresca'],
          bookingTip: 'Dormir aquí permite trabajar por la mañana con calma y visitar Kinjua o las peñas al mediodía.'
        },
        {
          id: 'cabanas-los-oyameles',
          name: 'Cabañas Campestres Los Oyameles',
          type: 'Cabaña Alpina',
          pricePerNightTotal: 1350,
          pricePerPersonTotal: 900,
          image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '160 Mbps (Starlink V2 Satelital)',
          hasStarlink: true,
          workFriendlyRating: 5,
          description: 'Chalet de madera maciza con estufa de leña tipo salamandra, ventanales con vista a las peñas y mesa de trabajo para 3 personas.',
          amenities: ['Starlink 160 Mbps', 'Estufa de leña', 'Asador campestre', 'Cocina con cafetera', 'Cochera privada'],
          bookingTip: 'Excelente velocidad y estabilidad garantizada para llamadas simultáneas.'
        },
        {
          id: 'hotel-paraiso-real-del-monte',
          name: 'Hotel Colonial Paraíso Real del Monte',
          type: 'Hotel Boutique',
          pricePerNightTotal: 1200,
          pricePerPersonTotal: 800,
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '50 Mbps Fibra Óptica',
          hasStarlink: false,
          workFriendlyRating: 5,
          description: 'Elegante hotel boutique de estilo inglés virreinal en el corazón de Real del Monte con patio techado y calefacción central.',
          amenities: ['Calefacción central', 'Fibra óptica 50 Mbps', 'Restaurante de cocina minera', 'Estacionamiento techado'],
          bookingTip: 'A unos pasos de las mejores pastelerías y cafeterías históricas.'
        },
        {
          id: 'glamping-nomada-del-chico',
          name: 'Glamping Nómada del Chico Eco-Domes',
          type: 'Glamping',
          pricePerNightTotal: 1250,
          pricePerPersonTotal: 833,
          image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
          wifiSpeed: '100 Mbps (Starlink Satelital)',
          hasStarlink: true,
          workFriendlyRating: 4,
          description: 'Domo geodésico transparente en medio del bosque con cama king size, telescopio para ver estrellas, estufa de leña y baño privado.',
          amenities: ['Starlink 100 Mbps', 'Domo con vista a las estrellas', 'Calefacción de leña', 'Fogatero privado con leña'],
          bookingTip: 'Una experiencia nocturna inolvidable bajo el cielo despejado de la sierra hidalguense.'
        }
      ],
      gastronomy: [
        {
          name: 'Pastes Mineros Tradicionales de Papa con Carne y Frijol',
          spot: 'Pastes El Billar (Real del Monte / Mineral del Chico)',
          description: 'Empanadas de herencia córnico-inglesa con orilla trenzada gruesa, horneadas al momento con papa criolla, cebolla picada y pimienta negra.',
          image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 50
        },
        {
          name: 'Barbacoa de Actopan en Horno de Leña con Consomé',
          spot: 'El Famoso Carnero de Actopan',
          description: 'Borrego tierno marinado en pencas de maguey y cocinado bajo tierra durante 12 horas; servido con salsa borracha de pulque.',
          image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 180
        },
        {
          name: 'Trucha Fresca Empapelada a las Hierbas de Oyamel',
          spot: 'Restaurante Campestre El Cedral',
          description: 'Trucha arcoíris pescada al momento del lago, cocinada en hoja de plátano con epazote, mantequilla y chile serrano.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 160
        },
        {
          name: 'Café de Olla con Piloncillo & Pan de Pulque Caliente',
          spot: 'Cafetería La Fonda de la Montaña',
          description: 'Café infusionado en olla de barro con canela en raja y piloncillo negro, acompañado de pan artesanal fermentado con aguamiel de maguey.',
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
          avgPriceMXN: 60
        }
      ]
    },
    workFriendlySummary: {
      hasStarlink: true,
      bestSpot: 'Hotel Cabañas El Cedral (Mineral del Chico)',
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
