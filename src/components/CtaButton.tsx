"use client";

import Link from "next/link";
import { site } from "@/content/copy";
import { trackEvent, type CtaLocation } from "@/lib/analytics";
import { ctaBase, ctaStyles } from "./ctaStyles";

type Props = {
  // Which button this is, for analytics. Keep it a fixed slug.
  location: CtaLocation;
  label?: string;
  variant?: keyof typeof ctaStyles;
  className?: string;
};

export function CtaButton({ location, label = site.ctaLabel, variant = "solid", className = "" }: Props) {
  const cls = `${ctaBase} ${ctaStyles[variant]} ${className}`;
  const inner = (
    <>
      {label}
      <span aria-hidden="true">&rarr;</span>
    </>
  );
  const onClick = () =>
    trackEvent("cta_click", { location, destination: site.ctaExternal ? "calendly" : "contact_form" });
  // Form mode stays on the site. Calendly mode opens the booking page in a new tab.
  if (site.ctaExternal) {
    return (
      <a href={site.ctaHref} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {inner}
      </a>
    );
  }
  // ?from= lets the contact form report which button brought the visitor (contact_form_result).
  return (
    <Link href={`${site.ctaHref}?from=${location}`} className={cls} onClick={onClick}>
      {inner}
    </Link>
  );
}
