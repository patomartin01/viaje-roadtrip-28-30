export type TransportMode = 'moto' | 'car';

export type LodgingTier = 'camping' | 'hotel' | 'glamping';

export interface RouteWaypoint {
  id: string;
  day: number;
  time: string;
  title: string;
  description: string;
  location: string;
  coordinates: { lat: number; lng: number };
  image: string;
  duration: string;
  distanceFromPrev?: string;
  driveTimeFromPrev?: string;
  tags: string[];
  googleMapsUrl: string;
  workFriendly?: boolean;
  costEstimate?: number;
  tips?: string[];
}

export interface LodgingOption {
  id: string;
  name: string;
  type: 'Camping / Glamping' | 'Cabaña Alpina' | 'Hotel Boutique' | 'Ecolodge';
  pricePerNightTotal: number;
  pricePerPersonTotal: number;
  image: string;
  wifiSpeed: string;
  hasStarlink: boolean;
  workFriendlyRating: number; // 1-5
  description: string;
  amenities: string[];
  bookingTip: string;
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

export interface BudgetBreakdown {
  tolls: { car: number; moto: number };
  fuelEstimate: { car: number; moto: number };
  lodgingPerPerson2Nights: {
    camping: number;
    hotel: number;
    glamping: number;
  };
  foodEstimatePerPerson: number;
  activitiesPerPerson: number;
  emergencyFundPerPerson: number;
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
    patricioOrigin: {
      location: 'Hacienda Cocoyoc, Morelos';
      distanceKm: number;
      drivingTime: string;
      routeSummary: string;
    };
    michDiegoOrigin: {
      location: 'Interlomas, CDMX';
      distanceKm: number;
      drivingTime: string;
      routeSummary: string;
    };
    meetingPoint: {
      name: string;
      time: string;
      locationDesc: string;
      coordinates: { lat: number; lng: number };
      googleMapsUrl: string;
    };
  };

  motoVsCar: MotoVsCarComparison;
  budget: BudgetBreakdown;
  lodgings: LodgingOption[];
  itinerary: RouteWaypoint[];
  
  gastronomyHighlights: {
    name: string;
    spot: string;
    description: string;
    image: string;
    avgPriceMXN: number;
  }[];

  workPlaces: {
    name: string;
    spotType: string;
    wifiDesc: string;
    openHours: string;
    whyGood: string;
  }[];

  packingChecklist: {
    category: string;
    items: string[];
  }[];
}
