"use client";

import Link from "next/link";
import { trackEvent } from "../lib/analytics";

export function EventLink({ href, eventName, eventLabel, children, ...props }) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  const handleClick = () => {
    trackEvent(eventName, eventLabel);
  };

  if (isExternal) {
    return (
      <a href={href} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
