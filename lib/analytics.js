"use client";

export function trackEvent(name, label) {
  if (typeof window === "undefined") {
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, { event_label: label });
    return;
  }

  window.dispatchEvent(
    new CustomEvent("studio-analytics", {
      detail: { name, label },
    }),
  );
}
