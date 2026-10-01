import type { NavMenuItem } from "../moto125/nav/navModel";

export const SITE = {
  name: "Moto125.cc",
  description:
    "Descubre pruebas, noticias y comparativas de motos 125 y scooters sin carnet.",
  logoUrl:
    "https://moto125storage.blob.core.windows.net/strapi/assets/logo125cc_3765fdaaaf.svg",
  navItems: [
    { key: "motos", label: "Motos", href: "/motos" },
    { key: "marcas", label: "Marcas", href: "/marcas" },
    {
      key: "articulos",
      label: "Artículos",
      children: [
        { key: "all", label: "Todos los artículos", href: "/articulos" },
        { key: "pruebas", label: "Pruebas", href: "/articulos/tipo/pruebas" },
        {
          key: "actualidad",
          label: "Actualidad",
          href: "/articulos/tipo/actualidad",
        },
        {
          key: "iniciacion",
          label: "Iniciación",
          href: "/articulos/tipo/iniciacion",
        },
      ],
    },
  ] satisfies NavMenuItem[],
  footerNav: [
    { href: "/sobre-nosotros", label: "Sobre nosotros" },
    { href: "/aviso-legal", label: "Aviso legal" },
    { href: "/politica-de-privacidad", label: "Privacidad" },
    { href: "/politica-de-cookies", label: "Cookies" },
  ],
  social: [{ href: "https://www.youtube.com/@moto125", label: "YouTube" }],
} as const;

/** Shared labels for site-shell Storybook / isolated molecule stories. */
export const SITE_SHELL_LABELS = {
  searchLabels: {
    open: "Buscar",
    dialog: "Buscar",
    field: "Buscar",
    submit: "Buscar",
    close: "Cerrar",
    placeholder: "Buscar artículos…",
  },
  navLabels: { empty: "Sin tipos disponibles" },
  mobileLabels: { openMenu: "Abrir menú" },
  drawerLabels: {
    mainMenu: "Menú principal",
    closeMenu: "Cerrar menú",
    search: "Buscar",
  },
} as const;
