import { cva, type VariantProps } from "class-variance-authority";

/**
 * Semantic Box looks. Tailwind lives here — consumers use `variant="…"`.
 */
export const boxVariants = cva("", {
  variants: {
    variant: {
      plain: "",

      /* —— ZoomableImage —— */
      zoomTrigger:
        "relative inline-block max-w-full my-4 cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-white/70",
      zoomFigure: "relative max-h-[95vh] max-w-[95vw] p-0 m-0",

      /* —— Layout shells —— */
      pageShell: "min-h-screen flex flex-col bg-[var(--color-bg)]",
      pageMain: "flex-1",
      pageGutter: "mx-auto max-w-page px-4 sm:px-6",
      pageGutterY: "mx-auto max-w-page px-4 sm:px-6 py-8",
      pageWide: "mx-auto max-w-page max-w-screen-xl",
      prose: "prose max-w-none",

      /* —— Site chrome —— */
      siteHeader:
        "z-50 bg-white border-b-[3px] border-[var(--color-primary)]",
      siteHeaderFixed:
        "fixed inset-x-0 top-0 z-50 bg-white border-b-[3px] border-[var(--color-primary)]",
      headerBar: "h-12 flex items-center gap-4",
      headerBarMobile: "h-12 px-3 flex items-center justify-between bg-white",
      headerSpacer: "h-12",
      headerFill: "flex-1 min-w-0",
      mobileOnly: "md:hidden",
      desktopOnly: "hidden md:block w-full",
      desktopFlex: "h-12 hidden md:flex items-center gap-4",
      siteFooter:
        "border-t-2 border-[var(--color-primary)] mt-12 bg-[var(--color-surface)]",
      siteFooterBottom:
        "mt-8 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-muted)] flex flex-wrap gap-3 justify-between",

      /* —— Drawer —— */
      drawerPanel:
        "md:hidden fixed z-[1000] inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col bg-white shadow-[var(--shadow-md)] border-r border-[var(--color-border)] transition-transform duration-200 translate-x-0",
      drawerPanelClosed:
        "md:hidden fixed z-[1000] inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col bg-white shadow-[var(--shadow-md)] border-r border-[var(--color-border)] transition-transform duration-200 -translate-x-full pointer-events-none",
      drawerHeader:
        "h-12 flex items-center justify-between px-3 border-b border-[var(--color-border)]",
      drawerNav: "p-2 overflow-y-auto font-heading uppercase",
      drawerList:
        "space-y-1 m-0 p-0 list-none [&_a]:uppercase [&_button]:uppercase",
      drawerSectionLabel:
        "pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wide",

      /* —— Nav / search —— */
      navRoot:
        "font-heading font-bold text-lg uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      navList:
        "flex flex-wrap items-center gap-2 sm:gap-4 m-0 p-0 list-none",
      navListStart:
        "flex flex-wrap items-center gap-2 sm:gap-4 m-0 p-0 list-none justify-start",
      navListCenter:
        "flex flex-wrap items-center gap-2 sm:gap-4 m-0 p-0 list-none justify-center",
      navItem: "relative uppercase",
      navSearchItem: "relative flex items-center",
      navDropdown: "group/dropdown relative inline-block",
      navDropdownPanel: `
        pointer-events-none opacity-0 translate-y-1
        group-hover/dropdown:pointer-events-auto
        group-hover/dropdown:opacity-100
        group-hover/dropdown:translate-y-0
        group-focus-within/dropdown:pointer-events-auto
        group-focus-within/dropdown:opacity-100
        group-focus-within/dropdown:translate-y-0
        z-50 transition absolute left-0 top-full mt-2 min-w-56
        border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] p-2
      `.replace(/\s+/g, " ").trim(),
      navDropdownList: "max-h-[60vh] overflow-auto m-0 p-0 list-none",
      navDropdownEmpty:
        "px-3 py-2 text-sm font-normal normal-case text-[#666]",
      searchPanel:
        "fixed z-[1001] left-1/2 -translate-x-1/2 top-6 w-[min(680px,92vw)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-md)] rounded-lg p-3 font-body font-normal text-base normal-case text-[var(--color-text)]",
      searchForm: "flex items-center gap-2",
      searchFieldWrap: "relative flex-1",
      searchInput:
        "w-full rounded-md border border-[var(--color-border)] px-3 py-2 pr-9 outline-none focus:ring-2 focus:ring-[var(--color-primary)] font-body font-normal text-base normal-case",
      searchIconSlot:
        "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2",

      /* —— Media / video / carousel —— */
      videoFrame: "relative w-full aspect-video",
      videoIframe: "absolute left-0 top-0 h-full w-full border-0",
      carouselBleed: "relative -mx-4 px-4",
      carouselList:
        "flex gap-4 overflow-x-auto pb-2 select-none no-scrollbar scroll-px-4",
      carouselSlide: "snap-start flex-none w-[260px] sm:w-[300px] lg:w-[340px]",
      mediaPlaceholder: "h-16 w-24 bg-neutral-200",
      heroMedia: "relative block",
      heroOverlay:
        "absolute inset-0 pointer-events-none opacity-90",
      heroOverlayHover:
        "absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300",
      heroCaption: "absolute inset-x-0 bottom-0 p-4 sm:p-6",
      featuredRoot:
        "relative w-full overflow-hidden border border-[var(--color-border)]",
      featuredLink: "group relative block no-underline text-inherit",

      /* —— Content blocks —— */
      section: "mt-6",
      sectionSpaced: "mt-10 space-y-4",
      articleSection: "mb-6 space-y-3",
      articleMediaRow: "flex flex-wrap justify-center gap-4",
      articleMediaItem: "w-full max-w-[300px]",
      badgeRow: "flex flex-wrap gap-2",
      brandRow: "flex items-center gap-3 shrink-0",
      footerBrandStack: "max-w-md",
      footerLinks: "flex flex-wrap justify-between",
      homeFeaturedGrid: "mt-1 grid grid-cols-1 sm:grid-cols-3 gap-1",
      tableScroll: "overflow-x-auto max-w-3xl mx-auto",
      tableScrollPad: "overflow-x-auto py-4",
      prosConsTable: "w-full border-collapse shadow-sm",
      prosConsHead: "bg-[var(--color-surface)]",
      prosConsTh:
        "w-1/2 py-3 px-4 text-left font-semibold border-b border-[var(--color-border)]",
      prosConsTd:
        "py-3 px-4 border-b border-[var(--color-border)] align-top",
      prosConsIconRow: "inline-flex items-center gap-2",
      statusChipOk:
        "inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold",
      statusChipBad:
        "inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white text-xs font-bold",
      specMobile: "md:hidden py-4",
      specDesktop: "hidden md:block overflow-x-auto py-4",
      specGrid:
        "grid gap-3 grid-cols-[repeat(auto-fill,minmax(140px,1fr))] m-0 p-0 list-none",
      specCard:
        "border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-center shadow-sm",
      specTable:
        "w-full text-center border-separate border-spacing-0 overflow-hidden shadow-sm",
      specTh:
        "w-1/2 py-3 px-4 font-medium border-b border-[var(--color-border)]",
      specTd:
        "py-3 px-4 font-semibold border-b border-[var(--color-border)]",
      sectionHeaderRoot:
        "border border-[var(--color-border)] bg-[var(--color-surface)] mb-4",
      sectionHeaderRow: "flex items-center justify-between gap-3",
      sectionHeaderTitle:
        "inline-block bg-[var(--color-primary)] text-white px-3 py-2",
      breadcrumbsList:
        "flex flex-wrap items-center gap-2 list-none m-0 p-0",
      breadcrumbItem: "flex items-center gap-2",
      filterRoot: "inline-flex items-center gap-2 cursor-pointer select-none",
      srOnly: "sr-only",
      unstyledList: "m-0 p-0 list-none",
      sectionHeaderAction:
        "shrink-0 text-xs sm:text-sm font-heading uppercase mr-3",

      /* —— ActiveFilterToggle —— */
      switchTrack:
        "relative w-10 h-6 rounded-full transition-colors bg-[var(--color-border)] aria-checked:bg-[var(--color-primary)]",
      switchThumb:
        "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
      switchThumbOn:
        "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform translate-x-4",

      /* —— YouTubeLink —— */
      youtubeLink:
        "inline-flex items-center justify-center text-white cursor-pointer",
      youtubeLinkButton:
        "inline-flex items-center justify-center text-white cursor-pointer bg-transparent border-0 p-0",
    },
  },
  defaultVariants: {
    variant: "plain",
  },
});

export type BoxVariantProps = VariantProps<typeof boxVariants>;
