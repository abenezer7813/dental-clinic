export const isAmharic = (path: string) => path === "/am" || path.startsWith("/am/");

/** The same page in the other language */
export const switchPath = (path: string) =>
  isAmharic(path) ? path.slice(3) || "/" : `/am${path}`;

export const localHref = (href: string, path: string) => (isAmharic(path) ? `/am${href}` : href);
