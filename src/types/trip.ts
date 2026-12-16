export type TransportMode = 'moto' | 'car';

export type OriginPoint = 'interlomas' | 'cocoyoc' | 'dual';

export type LodgingTier = 'camping' | 'hotel' | 'glamping';

export interface HighlightOption {
  id: string;
  title: string;
  category: 'Naturaleza' | 'Aventura' | 'Cultura / Pueblo' | 'Mirador' | 'Aguas Termales';
  description: string;
  image: string;
  gallery?: string[];
  duration: string;
  costEstimate: number;
  highlightNote?: string;
  whatToExpect?: string;
  bestTime?: string;
  gearNeeded?: string;
  googleMapsUrl: string;
}

export interface LodgingOption {
  id: string;
  name: string;
  type: 'Hotel Boutique' | 'Cabaña Alpina' | 'Ecolodge' | 'Glamping' | 'Camping';
  pricePerNightTotal: number;
  pricePerPersonTotal: number;
  image: string;
  gallery?: string[];
  wifiSpeed: string;
  hasStarlink: boolean;
  workFriendlyRating: number; // 1-5
  description: string;
  amenities: string[];
  bookingTip: string;
  roomType?: string;
  exactLocationNote?: string;
}

export interface GastronomyOption {
  name: string;
  spot: string;
  description: string;
  image: string;
  gallery?: string[];
  avgPriceMXN: number;
  specialties?: string[];
}

export interface MotoVsCarComparison {
  motoScore: number; // 0-100
  carScore: number; // 0-100
  recommendedMode: TransportMode;
  verdictSummary: string;
  
  asphaltCondition: {
    score: number; // 1-5
    description: string;
    gravelAlert: boolean;
    unpavedKm: number;
  };
  
  curvesAndTechnicality: {
    level: 'Fácil' | 'Media' | 'Alta (Técnica)' | 'Pista de curvas premium';
    description: string;
    blindCurves: boolean;
    fogRisk: 'Bajo' | 'Moderado' | 'Alto';
  };
  
  weatherExposure: {
    dayTemp: string;
    nightTemp: string;
    rainRisk: string;
    motoGearNeeded: string[];
  };
  
  cargoAndWorkSuitability: {
    laptopProtection: string;
    campingGearCapacity: string;
    passengerFatigueScore: number; // 1-5
  };
  
  gasStationsAndTolls: {
    tollsMotoMXN: number;
    tollsCarMXN: number;
    fuelMotoMXN: number;
    fuelCarMXN: number;
    maxKmWithoutGasStation: number;
  };
  
  prosMoto: string[];
  consMoto: string[];
  prosCar: string[];
  consCar: string[];
}

export interface RouteOption {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  destination: string;
  state: string;
  tagline: string;
  heroImage: string;
  gallery: { url: string; caption: string }[];
  vibe: string;
  weatherSummary: {
    dayTemp: string;
    nightTemp: string;
    condition: string;
    altitude: string;
  };
  
  logistics: {
    interlomas: {
      distanceKm: number;
      drivingTime: string;
      routeSummary: string;
      tollsOneWayCar: number;
      tollsOneWayMoto: number;
      fuelRoundtripCar: number;
      fuelRoundtripMoto: number;
    };
    cocoyoc: {
      distanceKm: number;
      drivingTime: string;
      routeSummary: string;
      tollsOneWayCar: number;
      tollsOneWayMoto: number;
      fuelRoundtripCar: number;
      fuelRoundtripMoto: number;
    };
    dualConvergencia: {
      meetingPointName: string;
      meetingPointDesc: string;
      kmPatricio: number;
      kmMichDiego: number;
      estimatedHour: string;
      googleMapsUrl: string;
    };
  };

  motoVsCar: MotoVsCarComparison;
  
  // Real Cost Baselines (calculated for 3 travelers over 3 days / 2 nights)
  costBaseline: {
    hotel2NightsAvgPerPerson: number;
    camping2NightsAvgPerPerson: number;
    food3DaysPerPerson: number;
    activitiesAvgPerPerson: number;
  };

  // Curated Options (KISS - no rigid schedule)
  options: {
    mustDoHighlights: HighlightOption[];
    lodgings: LodgingOption[];
    gastronomy: GastronomyOption[];
  };

  workFriendlySummary: {
    hasStarlink: boolean;
    bestSpot: string;
    speedMbps: string;
    scheduleFitNote: string;
  };

  packingItems: {
    motoEssentials: string[];
    carEssentials: string[];
    general: string[];
  };
}

export type Participant = 'Patricio' | 'Mich' | 'Diego';

export interface TeamVotes {
  Patricio: string;
  Mich: string;
  Diego: string;
}
