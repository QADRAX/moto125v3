import type { CompareWinKey } from "../utils/compare/rank.js";
import type {
  RankingGroupKey,
  RankingMetricKey,
} from "../utils/compare/ranking.js";

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly (infer U)[]
    ? readonly U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

/** Product UI chrome copy (not editorial CMS content). */
export type UiMessages = {
  common: {
    more: string;
    loadMore: string;
    loadMoreAria: string;
    noData: string;
    close: string;
  };
  pagination: {
    ariaLabel: string;
    previous: string;
    next: string;
    pageSize: string;
    /** Template with `{size}`, e.g. "{size} por página". */
    pageSizeValue: string;
  };
  search: {
    title: string;
    placeholder: string;
    submit: string;
    empty: string;
    showing: string;
    /** Results heading, templates with `{count}` and `{query}`. */
    resultsArticles: string;
    resultsMotos: string;
    resultsBrands: string;
    emptyHint: string;
    initialTitle: string;
    initialHint: string;
    tabsAria: string;
    clear: string;
    loading: string;
    errorTitle: string;
    errorHint: string;
    retry: string;
    removeFilter: string;
    dialogTitle: string;
    dialogDescription: string;
    suggestionsLatest: string;
    suggestionsResults: string;
    /** Template with `{count}`. */
    viewAll: string;
    brandPlaceholder: string;
    brandAria: string;
  };
  chrome: {
    openMenu: string;
    closeMenu: string;
    mainMenu: string;
    search: string;
    articlesFallback: string;
    noTypes: string;
  };
  home: {
    featuredAria: string;
    ranking: {
      /** Whole titles: their wording changes with the group; `{count}` is how many motos. */
      titles: Record<RankingGroupKey, Record<RankingMetricKey, string>>;
      groups: Record<RankingGroupKey, string>;
      metrics: Record<RankingMetricKey, string>;
      kicker: string;
      /** Link to the comparator. */
      more: string;
      groupAria: string;
      metricAria: string;
      /** Name of the scrolling list of the other places. */
      listAria: string;
      source: string;
      /** Comparison of the first motos. */
      /** Cue on the first place, which leads to its test. */
      readTest: string;
    };
    types: {
      title: string;
      more: string;
      description: string;
      from: string;
    };
    brands: {
      title: string;
      more: string;
      description: string;
    };
  };
  related: {
    carouselTitle: string;
    carouselAria: string;
    listTitle: string;
    articleFallback: string;
  };
  article: {
    authorLabel: string;
    photosLabel: string;
    actionLabel: string;
    /** Hero button that scrolls down to the article. */
    readCue: string;
    videoTitle: string;
    videoEmbed: string;
    /** Section title when the article is about one moto. */
    relatedMoto: string;
    relatedMotos: string;
    /** Section title when the article is about one brand. */
    relatedCompany: string;
    relatedCompanies: string;
    motoSheetLink: string;
    brandSheetLink: string;
    /** Dock outline / TOC trigger label. */
    outlineLabel: string;
    /** Outline root row — jumps to article start (not the article title). */
    outlineIntroLabel: string;
    watchBrandKind: string;
    watchMotoKind: string;
    watchToggleVideo: string;
    watchCloseVideo: string;
    watchDragVideo: string;
    watchResizeVideo: string;
    watchBrandFicha: string;
    watchBrandArticles: string;
    watchMotoFicha: string;
    watchMotoArticles: string;
  };
  brands: {
    title: string;
    models: string;
    other: string;
    modelsOnSale: string;
    modelsDiscontinued: string;
    discontinuedToggle: string;
    typesAria: string;
    allTypes: string;
    articlesTitle: string;
    articlesAll: string;
  };
  motos: {
    title: string;
    typeFallback: string;
    classesCrumb: string;
    classesTitle: string;
    classTypesCrumb: string;
    typesTitle: string;
    exploreModels: string;
    exploreTypes: string;
    noModels: string;
    modelCount: string;
    galleryTitle: string;
    galleryPhotoAlt: string;
    galleryShowPhoto: string;
    priceUnknown: string;
    generations: string;
    specsShort: string;
    alternatives: string;
    alternativesMore: string;
    alternativesAria: string;
    articlesTitle: string;
    mentionsTitle: string;
    factPower: string;
    factWeight: string;
    factSeat: string;
    factTank: string;
    factBattery: string;
  };
  fichaTecnica: {
    title: string;
    empty: string;
    sections: {
      dimensions: string;
      wheels: string;
      chassis: string;
      combustion: string;
      electric: string;
    };
    fields: Record<string, string>;
  };
  prestaciones: {
    title: string;
    disclaimer: string;
    labels: Record<string, string>;
  };
  fortalezas: {
    title: string;
    pros: string;
    cons: string;
  };
  media: {
    youtubeLinkAria: string;
    youtubeEmbedTitle: string;
    carouselAria: string;
    zoomDialogAria: string;
    zoomCloseAria: string;
  };
  forms: {
    activeFilterDefault: string;
  };
  catalog: {
    activeOnly: string;
    historicalFilter: string;
    clearFilters: string;
    searchMotos: string;
    searchArticles: string;
    searchPlaceholder: string;
    searchBrands: string;
    searchTaxonomy: string;
    resultCount: string;
    resultCountActive: string;
    resultCountBrands: string;
    resultCountTaxonomy: string;
    pagedSummary: string;
    emptyFiltered: string;
    facetMarca: string;
    facetSearchPlaceholder: string;
    facetSearchEmpty: string;
    facetTipo: string;
    facetClase: string;
    facetNormativa: string;
    facetEngine: string;
    facetYear: string;
    facetPrice: string;
    facetArticleType: string;
    facetMoto: string;
    facetMotoType: string;
    facetMotoClass: string;
    /** Seal of the motos we tested; `{name}` is the moto. */
    cardLinks: {
      tested: string;
      readTest: string;
    };
    facetTag: string;
    facetAvailability: string;
    yearFrom: string;
    yearTo: string;
    searchModelsBrands: string;
    filtersAria: string;
    filtersToggle: string;
    typeToggle: string;
    sortToggle: string;
    sortPopularidad: string;
    /** @deprecated Prefer sortNameAsc / sortNameDesc. */
    sortName: string;
    sortNameAsc: string;
    sortNameDesc: string;
    sortYearDesc: string;
    sortYearAsc: string;
    sortDateDesc: string;
    sortDateAsc: string;
    /** @deprecated Prefer sortTitleAsc / sortTitleDesc. */
    sortTitle: string;
    sortTitleAsc: string;
    sortTitleDesc: string;
    groupToggle: string;
    viewGrid: string;
    viewList: string;
    /** Accessible names of the view switch. */
    viewShowGrid: string;
    viewShowList: string;
    viewGroupSection: string;
    viewGroupFlat: string;
    viewGroupFlatDesc: string;
    viewGroupType: string;
    viewGroupTypeDesc: string;
    sectionNavAria: string;
    openFacet: string;
    selectedCount: string;
    clearAll: string;
    generations: string;
    relatedByType: string;
    relatedByBrand: string;
    viewAllFiltered: string;
    historical: string;
    showDiscontinued: string;
    inStores: string;
    discontinued: string;
    brandModelsMeta: string;
    tabArticles: string;
    tabMotos: string;
    tabBrands: string;
  };
  compare: {
    title: string;
    titleVersus: string;
    crumb: string;
    compareMoto: string;
    compareWith: string;
    remove: string;
    add: string;
    stage: string;
    share: string;
    shared: string;
    shareError: string;
    noPrice: string;
    notMeasured: string;
    typeHint: string;
    powertrainHint: string;
    powertrain: {
      combustion: string;
      electric: string;
      hybrid: string;
    };
    wins: {
      price: string;
      speed: string;
      acceleration: string;
      weight: string;
      range: string;
      consumption: string;
      power: string;
      torque: string;
    };
    race: {
      title: string;
      options: string;
      m50: string;
      m100: string;
      m400: string;
      m1000: string;
      kmh100: string;
      gap: string;
      close: string;
      speedGap: string;
      speedClose: string;
      tie: string;
      source: string;
      noData: string;
      onlyOne: string;
      start: string;
      first: string;
      behind: string;
      behindSpeed: string;
      passing: string;
      speed: string;
      unreachable: string;
    };
    road: {
      title: string;
      intro: string;
      mode: string;
      speed: string;
      weight: string;
      range: string;
      consumption: string;
    };
    fit: {
      title: string;
      short: string;
      height: string;
      flat: string;
      just: string;
      tiptoe: string;
      notReached: string;
      missing: string;
      seat: string;
      unknown: string;
      unknownHint: string;
      figure: string;
      disclaimer: string;
    };
    specs: {
      title: string;
      short: string;
      missing: string;
      absent: string;
      at: string;
      electricTorque: string;
      readMore: string;
      viewMoto: string;
      readTest: string;
      readSharedTest: string;
      engine: string;
      size: string;
      chassis: string;
      power: string;
      torque: string;
      displacement: string;
      gearbox: string;
      cooling: string;
      seatHeight: string;
      length: string;
      wheelbase: string;
      tank: string;
      battery: string;
      frontBrake: string;
      rearBrake: string;
      fork: string;
      frontTyre: string;
      rearTyre: string;
    };
    home: {
      title: string;
      versus: string;
      intro: string;
      choose: string;
    };
    picker: {
      title: string;
      search: string;
      placeholder: string;
      category: string;
      type: string;
      brand: string;
      tested: string;
      count: string;
      countOne: string;
      empty: string;
      emptyHint: string;
      clear: string;
      loading: string;
      error: string;
      retry: string;
    };
  };
  nav: {
    home: string;
    motos: string;
    comparador: string;
    marcas: string;
    articulos: string;
    allArticles: string;
    breadcrumbAria: string;
  };
  footer: {
    github: string;
  };
};
