import type { PowertrainIconKind } from "../../components/shared/atoms/icons/powertrainIcon.utils.js";

export type CompareBrake = {
  kind: "Disco" | "Tambor";
  /** Disc or drum diameter in mm. */
  diameter?: number;
  assist?: "ABS" | "CBS";
};

/** Factory figures, normalized. Units: mm, kg, L, CV, kW, N·m, cc, kWh. */
export type CompareSpecs = {
  powerCv?: number;
  /** Only for electric motos. */
  powerKw?: number;
  powerRpm?: number;
  torque?: number;
  torqueRpm?: number;
  /** At the wheel or the motor: not comparable with `torque`. */
  electricTorque?: number;
  displacement?: number;
  gearbox?: string;
  cooling?: string;
  seatHeight?: number;
  length?: number;
  wheelbase?: number;
  tank?: number;
  battery?: number;
  frontBrake?: CompareBrake;
  rearBrake?: CompareBrake;
  fork?: string;
  frontTyre?: string;
  rearTyre?: string;
};

/** Figures measured in our own road test. */
export type CompareRoadTest = {
  slug: string;
  /** Publication date, ISO. */
  date?: string;
  /** The article tests several motos. */
  shared: boolean;
  maxSpeed?: number;
  /** Seconds from standstill to 50, 100, 400 and 1000 metres. */
  acc50?: number;
  acc100?: number;
  acc400?: number;
  acc1000?: number;
  /** Speed in km/h when passing those metres. */
  speed50?: number;
  speed100?: number;
  speed400?: number;
  speed1000?: number;
  /** Seconds from standstill to 100 km/h. */
  acc100kmh?: number;
  /** l/100 km. */
  consumption?: number;
  /** kWh/100 km, electric motos. */
  consumptionKwh?: number;
  /** €/100 km, when the test of an electric moto gives nothing else. */
  consumptionCost?: number;
  /** Riding mode the consumption was measured in, electric motos. */
  consumptionMode?: string;
  range?: number;
  /** Riding mode the range was measured in, electric motos. */
  rangeMode?: string;
  /** Weight on our scale, kg. */
  weight?: number;
};

/** Bounds in source pixels: x, y, width, height. */
export type DrawingCrop = readonly [number, number, number, number];

/** Visible part of an image of `size` pixels. */
export type ImageBox = {
  size: readonly [number, number];
  crop: DrawingCrop;
};

/** Measured on the type image of the CMS. */
export type TypeDrawing = {
  /** Size of the measured image. */
  size: readonly [number, number];
  crop: DrawingCrop;
  /** Seat height as a fraction of the drawing height. */
  seat: number;
};

export type CompareType = {
  slug: string;
  name: string;
  /** Class name of the CMS ("Moto", "Scooter"). */
  category: string;
  iconUrl?: string;
  drawing?: TypeDrawing;
};

/** Slim, serializable moto used by every comparator component. */
export type CompareMoto = {
  id: string;
  brand: string;
  brandLogo?: string;
  /** Logo without the margins of its image. */
  brandLogoBox?: ImageBox;
  name: string;
  type?: CompareType;
  powertrain: PowertrainIconKind;
  price?: number;
  /** Small catalog photo. */
  photo: string;
  /** Photo without its white background, for the stage. */
  cutout: string;
  specs: CompareSpecs;
  test?: CompareRoadTest;
};

/** What the gallery of the start page needs. */
export type CompareShowcaseMoto = Pick<
  CompareMoto,
  "id" | "brand" | "brandLogo" | "brandLogoBox" | "name" | "cutout"
>;
