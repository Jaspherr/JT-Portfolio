import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import type { Service } from "@/types";

export default function ServiceCard({ title, text, proof, href }: Service) {
  const isExternal = href.startsWith("http");
  const label = (
    <>
      <span>{proof}</span>
      {isExternal && <span className="sr-only">, opens in a new tab</span>}
      <ArrowUpRight aria-hidden="true" />
    </>
  );

  return (
    <article className="service-card">
      <h3>{title}</h3>
      <p>{text}</p>

      {isExternal ? (
        <a
          className="service-proof"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      ) : (
        <Link className="service-proof" to={href}>
          {label}
        </Link>
      )}
    </article>
  );
}
