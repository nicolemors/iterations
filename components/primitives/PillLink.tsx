import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./PillLink.module.css";

interface PillLinkProps {
  href: string;
  children: ReactNode;
}

/** The solid coral pill CTA — e.g. "Read the case study". */
export function PillLink({ href, children }: PillLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link className={styles.pill} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <a className={styles.pill} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {children}
    </a>
  );
}
