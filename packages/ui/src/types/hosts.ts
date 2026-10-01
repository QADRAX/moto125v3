/**
 * Semantic host whitelists for polymorphic layout/action atoms.
 * Box/Stack are layout hosts — not interactive controls.
 * Button is never an anchor; use Anchor / Link component prop instead.
 */

export type LayoutHost =
  | "div"
  | "span"
  | "section"
  | "article"
  | "main"
  | "aside"
  | "nav"
  | "header"
  | "footer"
  | "ul"
  | "ol"
  | "li"
  | "form"
  | "label"
  | "fieldset"
  | "figure"
  | "figcaption"
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

export type TextHost =
  | "p"
  | "span"
  | "div"
  | "label"
  | "li"
  | "dt"
  | "dd"
  | "figcaption"
  | "strong"
  | "em"
  | "small"
  | "time"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

export type ButtonHost = "button" | "span" | "div";

export type AnchorHost = "a" | "span" | "div";
