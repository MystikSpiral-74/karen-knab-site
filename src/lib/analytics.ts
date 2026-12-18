import { track } from "@vercel/analytics";

// Every custom event this site sends, and its properties. Add new events here, not with track().
// The Vercel Pro plan records at most 2 properties per event (the check below enforces that).
// Values are fixed slugs only: never names, emails or anything a visitor types.

export type CtaLocation = "header" | "hero" | "how" | "closing";
export type PageSlug = "home" | "contact" | "privacy" | "other";
export type OutboundTarget =
  | "psychology_today"
  | "linkedin"
  | "license_va"
  | "license_ny"
  | "license_mn"
  | "email";
export type FormResult = "sent" | "invalid" | "too_fast" | "rate_limited" | "error";

type Events = {
  cta_click: { location: CtaLocation; destination: "calendly" | "contact_form" };
  outbound_click: { target: OutboundTarget; page: PageSlug };
  contact_form_result: { result: FormResult; from: CtaLocation | "direct" };
};

// Compile-time guard: if an event above gets a 3rd property, the line below fails to type-check
// and names that event (its entry becomes `false`).
// For each pair of keys (A, B), `true` if some key is left over once A and B are removed.
type LeftoverAfterTwo<U, A = U> = A extends unknown
  ? Exclude<U, A> extends infer R
    ? R extends unknown
      ? [Exclude<U, A | R>] extends [never] ? false : true
      : never
    : never
  : never;
type AtMostTwoProperties = {
  [E in keyof Events]: true extends LeftoverAfterTwo<keyof Events[E]> ? false : true;
};
export const _maxTwoPropertiesCheck: { [E in keyof Events]: true } = {} as AtMostTwoProperties;

export function trackEvent<E extends keyof Events>(name: E, properties: Events[E]) {
  track(name, properties);
}

export function pageSlug(pathname: string): PageSlug {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/privacy")) return "privacy";
  return "other";
}

const ctaLocations: readonly string[] = ["header", "hero", "how", "closing"] satisfies CtaLocation[];

// The CTA links to /contact carry ?from=<location> so a form result can be tied to its button.
export function ctaFromSearch(search: string): CtaLocation | "direct" {
  const from = new URLSearchParams(search).get("from");
  return from && ctaLocations.includes(from) ? (from as CtaLocation) : "direct";
}
