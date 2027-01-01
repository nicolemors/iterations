import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./TextLink.module.css";

interface TextLinkProps {
  href: string;
  children: ReactNode;
}

/** The coral underlined text link — e.g. "View project", "Read articles". */
export function TextLink({ href, children }: TextLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link className={styles.link} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <a className={styles.link} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {children}
    </a>
  );
}
