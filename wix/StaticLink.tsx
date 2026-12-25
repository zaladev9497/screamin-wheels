/**
 * Drop-in replacement for `next/link`, used only in the WIX_EXPORT build.
 *
 * Wix static hosting serves files, not directories: it will not resolve
 * `/corporate` or `/corporate/` to `corporate/index.html`. Every page
 * therefore ships as a flat `*.html` file at the site root, and every
 * internal link has to point at that file.
 *
 * Aliasing `next/link` to this component also removes Next's client-side
 * router from the picture, so navigation is a normal browser page load and
 * every URL works on direct hit, refresh, share and crawl. Hydration,
 * animation, the lightbox, the accordions and the form are unaffected.
 */
import type {
  AnchorHTMLAttributes,
  ComponentPropsWithRef,
  ReactNode,
} from "react";

type NextLinkOnlyProps = {
  prefetch?: boolean | null;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
  passHref?: boolean;
  legacyBehavior?: boolean;
  locale?: string | false;
};

type StaticLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> &
  NextLinkOnlyProps & {
    href: string;
    ref?: ComponentPropsWithRef<"a">["ref"];
    children?: ReactNode;
  };

/** `/corporate#proposal` -> `/corporate.html#proposal`; `/` and `#x` unchanged. */
export function toStaticHref(href: string): string {
  if (typeof href !== "string" || !href.startsWith("/")) return href;

  const split = /^([^?#]*)([\s\S]*)$/.exec(href);
  if (!split) return href;

  const tail = split[2];
  const path = split[1].replace(/\/+$/, "");

  // site root, or something that is already a file (/img/hero.jpg)
  if (path === "" || /\.[a-z0-9]+$/i.test(path)) return split[1] + tail;

  return `${path}.html${tail}`;
}

export default function StaticLink({
  href,
  // Destructured off and discarded: these are next/link-only props, and
  // React would warn about them as unknown attributes on a plain <a>.
  /* eslint-disable @typescript-eslint/no-unused-vars */
  prefetch,
  replace,
  scroll,
  shallow,
  passHref,
  legacyBehavior,
  locale,
  /* eslint-enable @typescript-eslint/no-unused-vars */
  ...rest
}: StaticLinkProps) {
  return <a href={toStaticHref(href)} {...rest} />;
}
