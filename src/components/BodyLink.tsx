import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface BodyLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  dark?: boolean;
  className?: string;
}

export function BodyLink({
  href,
  children,
  external = false,
  dark = false,
  className = "",
}: BodyLinkProps) {
  const baseClass = dark ? "body-link-dark" : "body-link";

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} inline-flex items-baseline gap-1 ${className}`}
      >
        <span>{children}</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 self-center opacity-85" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClass} ${className}`}>
      {children}
    </Link>
  );
}
