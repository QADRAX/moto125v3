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
    hintNavigate: string;
    hintOpen: string;
    hintClose: string;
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
    viewToggle: string;
    groupToggle: string;
    viewGrid: string;
    viewList: string;
    viewListDesc: string;
    viewGrid2: string;
    viewGrid2Desc: string;
    viewGrid3: string;
    viewGrid3Desc: string;
    viewGrid4: string;
    viewGrid4Desc: string;
    viewLayoutSection: string;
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
