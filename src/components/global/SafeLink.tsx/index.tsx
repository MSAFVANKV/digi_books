"use client";

import Link, { LinkProps } from "next/link";
import React from "react";

type SafeLinkProps = Omit<LinkProps, "href"> & {
  href: LinkProps["href"]; // ✅ correct Next.js type
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  title?: string;
  external?: boolean; // open in new tab safely
  rel?: string; // override rel if needed
  target?: string; // allow manual override of target
  prefetch?: boolean; // allow manual control of prefetching
};

export const SafeLink: React.FC<SafeLinkProps> = ({
  children,
  className,
  ariaLabel,
  title,
  external = false,
  rel,
  target,
  href,
  prefetch = false,
  ...props
}) => {
  // Determine if the link should be treated as external
  const isExternal =
    external || (typeof href === "string" && href.startsWith("http"));

  return (
    <Link
      {...props}
      href={href}
      className={className}
      aria-label={ariaLabel}
      title={title}
      prefetch={prefetch} // prevent unnecessary prefetch for external links
      target={target || (isExternal ? "_blank" : undefined)}
      rel={rel || (isExternal ? "noopener noreferrer" : undefined)}
    >
      {children}
    </Link>
  );
};
