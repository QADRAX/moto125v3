export type YouTubeLinkProps = {
  href: string;
  ariaLabel?: string;
  className?: string;
  size?: number;
  as?: "button" | "a";
  onOpen?: (url: string) => void;
};
