"use client";

import { useEffect } from "react";

/**
 * Browsers restore the previous scroll position when a page is refreshed.
 * The shop always reopens at the top instead (unless the link targets a section, e.g. #boutique).
 */
export function ScrollTopOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
