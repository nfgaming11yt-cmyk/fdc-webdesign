"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/**
 * The e-mail address, written so Cloudflare's "Email Address Obfuscation" does not
 * rewrite it. That feature swaps the address in the HTML for "[email protected]" plus a
 * decoding script, which breaks React hydration (error #418) and leaves a dead link
 * when the script is blocked (Safari privacy features, content blockers).
 * The "@" sits in its own element so no full address appears in the HTML, and the
 * mailto: link is only set in the browser.
 */
export default function Email({ className, link = true }: { className?: string; link?: boolean }) {
  const [user, domain] = site.email.split("@");
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.href = `mailto:${user}@${domain}`;
  }, [user, domain]);
  const text = (
    <>
      {user}
      <span>@</span>
      {domain}
    </>
  );
  if (!link) return <span className={className}>{text}</span>;
  return (
    <a ref={ref} href="/contact/" className={className}>
      {text}
    </a>
  );
}
