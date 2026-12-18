"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { pageSlug, trackEvent, type OutboundTarget } from "@/lib/analytics";

type Props = ComponentProps<"a"> & { trackAs: OutboundTarget };

// A plain <a> to another site (or a mailto:) that records an outbound_click when followed.
export function TrackedLink({ trackAs, onClick, ...props }: Props) {
  const pathname = usePathname();
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent("outbound_click", { target: trackAs, page: pageSlug(pathname) });
        onClick?.(e);
      }}
    />
  );
}
