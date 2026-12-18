import type {
  Article,
  ArticleContentBlock,
  ArticleType,
  Company,
  Moto,
  MotoClass,
  MotoFichaTecnica,
  MotoType,
  StrapiFile,
} from "@moto125/domain-types";

/**
 * Invented sample content for tests, CI and Storybook.
 *
 * Brands, models, prices and texts are fictitious: this repository is public,
 * so no real content from the site may be added here.
 */

const DATE = "2026-01-15T09:00:00.000Z";
const stamps = { createdAt: DATE, updatedAt: DATE, publishedAt: DATE };

let nextMediaId = 1;

function image(label: string, width = 1200, height = 800): StrapiFile {
  const id = nextMediaId++;
  const text = encodeURIComponent(label);
  return {
    id,
    documentId: `media-${id}`,
    name: `${label}.png`,
    alternativeText: label,
    width,
    height,
    formats: null,
    hash: `media_${id}`,
    ext: ".png",
    mime: "image/png",
    size: 10,
    url: `https://placehold.co/${width}x${height}/e5e5e5/1a1a1a/png?text=${text}`,
    provider: "sample",
    ...stamps,
  };
}

const motoClasses: MotoClass[] = ["Scooter", "Moto"].map((name, i) => ({
  id: i + 1,
  documentId: `class-${i + 1}`,
  name,
  image: image(name),
  ...stamps,
}));

const [scooterClass, motoClass] = motoClasses as [MotoClass, MotoClass];

const motoTypes: MotoType[] = (
  [
    ["GT", scooterClass],
    ["Rueda alta", scooterClass],
    ["Urbano", scooterClass],
    ["Naked", motoClass],
    ["Trail", motoClass],
    ["Custom", motoClass],
  ] as const
).map(([name, clazz], i) => ({
  id: i + 1,
  documentId: `type-${i + 1}`,
  name,
  fullName: `${clazz.name} ${name}`,
  motoClass: clazz,
  image: image(`${clazz.name} ${name}`),
  ...stamps,
}));

const companies: Company[] = [
  "Aurora",
  "Brío",
  "Cima",
  "Delta",
  "Estela",
  "Faro",
  "Galerna",
  "Horizonte",
].map((name, i) => ({
  id: i + 1,
  documentId: `company-${i + 1}`,
  name,
  active: i < 7,
  phone: null,
  url: "https://example.com",
  description: `${name} es una marca ficticia de ejemplo.`,
  image: image(name, 400, 200),
  ...stamps,
}));

const combustionFicha: MotoFichaTecnica = {
  width: 750,
  height: 1200,
  longitude: 2000,
  wheelbase: 1350,
  seatHeight: 780,
  totalWeight: 140,
  depositCapacity: 10,
  frontWheelBallon: "110/70-14",
  rearWheelBallon: "130/70-13",
  frontBreakTypeName: "Disco",
  frontBreakDiameter: 240,
  rearBreakTypeName: "Disco",
  rearBreakDiameter: 220,
  frontSuspensionTypeName: "Horquilla telescópica",
  frontSuspensionTravel: 100,
  rearNumSuspensions: 2,
  rearSuspensionTravel: 90,
  motorcycleFrameTypeName: "Tubular",
  motorcycleFrameMaterialName: "Acero",
  combustionEngine: {
    engineDisplacement: 125,
    numberOfCylinders: 1,
    horsePower: 14,
    powerRPM: 8500,
    maxTorqueNP: 11.5,
    maxTorqueRPM: 6500,
    pistonDiameter: 52,
    pistonStroke: 58.7,
    compressionRatio: 11,
    distributionName: "SOHC 4V",
    fuelFeedingName: "Inyección electrónica",
    refrigerationName: "Líquida",
    gearboxName: "Variador automático",
  },
};

const electricFicha: MotoFichaTecnica = {
  seatHeight: 770,
  totalWeight: 115,
  electricEngine: {
    powerKW: 6,
    rpm: 4500,
    torque: 120,
    batteryName: "Litio",
    batteryVolts: 72,
    batteryCapacity: 40,
    numberOfMotors: 1,
  },
};

/** Three models per brand: two on sale (one electric in every third brand). */
const motos: Moto[] = companies.flatMap((company, c) =>
  ["Uno", "Dos", "Tres"].map((suffix, n) => {
    const id = c * 3 + n + 1;
    const modelName = `${suffix} 125`;
    const electric = n === 1 && c % 3 === 1;
    const active = n < 2;
    return {
      id,
      documentId: `moto-${id}`,
      moto125Id: String(9000 + id),
      modelName,
      fullName: `${company.name} ${modelName}`,
      active,
      year: 2026 - n * 2,
      normativa: active ? "Euro 5plus" : "Euro 4",
      engineType: electric ? "eléctrico" : "combustión",
      priece: 2500 + id * 100,
      description: `${company.name} ${modelName} es un modelo ficticio de ejemplo.`,
      fichaTecnica: electric ? electricFicha : combustionFicha,
      images: ["frontal", "lateral", "trasera"].map((view) =>
        image(`${company.name} ${modelName} ${view}`),
      ),
      company,
      motoType: motoTypes[(c + n) % motoTypes.length],
      ...stamps,
    } satisfies Moto;
  }),
);

const articleTypes: ArticleType[] = [
  "PRUEBAS",
  "ACTUALIDAD",
  "COMPARATIVAS",
  "INICIACIÓN",
].map((name, i) => ({
  id: i + 1,
  documentId: `article-type-${i + 1}`,
  name,
  ...stamps,
}));

const bodyImages = [
  [1200, 800],
  [800, 1200],
  [1000, 1000],
]
  .map(([w, h], i) => {
    const media = image(`Foto ${i + 1}`, w, h);
    return `![${media.alternativeText}](${media.url})`;
  })
  .join("\n\n");

const body: ArticleContentBlock[] = [
  {
    id: 1,
    __component: "article-content.text-content",
    Text: `## Diseño\n\nTexto de ejemplo con **negrita**, *cursiva* y un [enlace](https://example.com).\n\n${bodyImages}\n\n## En marcha\n\nSegundo apartado de ejemplo.\n\n### Ciudad\n\n- Primer punto\n- Segundo punto\n\n### Carretera\n\n> Una cita de ejemplo.`,
  },
  {
    id: 2,
    __component: "article-content.prestaciones",
    prestaciones: {
      acc50m: "5,0 s",
      acc100m: "8,0 s",
      acc400m: "20,0 s",
      maxSpeed: "110 km/h",
      consumo: "2,5 l/100 km",
      autonomia: "400 km",
      pesoTotal: "140 kg",
      repartoFrontral: "45 %",
      repartoTrasero: "55 %",
    },
  },
  {
    id: 3,
    __component: "article-content.fortalezas-debilidades",
    Fortalezas: [
      { id: 1, value: "Consumo" },
      { id: 2, value: "Comodidad" },
    ],
    Debilidades: [{ id: 1, value: "Peso" }],
  },
];

/** Sixteen articles, four per type; the first two have a body. */
const articles: Article[] = Array.from({ length: 16 }, (_, i) => {
  const id = i + 1;
  const type = articleTypes[i % articleTypes.length]!;
  const moto = motos[(i * 3) % motos.length]!;
  const label = type.name.charAt(0) + type.name.slice(1).toLowerCase();
  return {
    id,
    documentId: `article-${id}`,
    slug: `articulo-de-ejemplo-${id}`,
    title: `${label} de ejemplo ${id} - ${moto.fullName}`,
    publicationDate: new Date(Date.UTC(2026, 0, 28 - i, 9)).toISOString(),
    visible: true,
    authorText: "Redacción",
    authorPhotos: "Redacción",
    authorAction: null,
    youtubeLink: null,
    tags: [
      { id: id * 2, Value: "Ejemplo" },
      { id: id * 2 + 1, Value: moto.company!.name },
    ],
    coverImage: image(`Artículo ${id}`, 1600, 900),
    relatedMotos: [moto],
    relatedCompanies: [moto.company!],
    articleType: type,
    content: i < 2 ? body : [],
    ...stamps,
  };
});

const sampleMirror = {
  version: "sample",
  generatedAt: DATE,
  data: {
    articles,
    motos,
    companies,
    taxonomies: { articleTypes, motoTypes, motoClasses },
  },
};

export default sampleMirror;
