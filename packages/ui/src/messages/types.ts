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
  };
  search: {
    title: string;
    placeholder: string;
    submit: string;
    empty: string;
    showing: string;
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
  sectionTypeHeader: {
    otherModels: string;
  };
  home: {
    featuredAria: string;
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
    videoTitle: string;
    videoEmbed: string;
    relatedMotos: string;
    relatedCompanies: string;
  };
  brands: {
    title: string;
    models: string;
    other: string;
  };
  motos: {
    title: string;
    typeFallback: string;
    exploreModels: string;
    exploreTypes: string;
    noModels: string;
    modelCount: string;
    galleryTitle: string;
    galleryPhotoAlt: string;
  };
  fichaTecnica: {
    title: string;
    empty: string;
    sections: {
      dimensions: string;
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
    emptyFiltered: string;
    facetMarca: string;
    facetTipo: string;
    facetClase: string;
    facetNormativa: string;
    facetEngine: string;
    facetYear: string;
    facetPrice: string;
    facetArticleType: string;
    facetMoto: string;
    facetTag: string;
    yearFrom: string;
    yearTo: string;
    searchModelsBrands: string;
    filtersAria: string;
    openFacet: string;
    selectedCount: string;
    clearAll: string;
    generations: string;
    relatedByType: string;
    relatedByBrand: string;
    viewAllFiltered: string;
    historical: string;
    inStores: string;
    discontinued: string;
    brandModelsMeta: string;
    tabArticles: string;
    tabMotos: string;
    tabBrands: string;
  };
  nav: {
    motos: string;
    marcas: string;
    articulos: string;
    allArticles: string;
    breadcrumbAria: string;
  };
  footer: {
    github: string;
  };
};
