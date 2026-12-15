import type { ReactNode } from "react";

function revealClassName(kind: string, className?: string) {
  return ["pm-home-reveal", kind, className].filter(Boolean).join(" ");
}

/**
 * Homepage content stays visible at rest. Intersection-based fades could
 * leave sections hidden when scripts, reduced motion, or a quick mobile
 * scroll prevented the observer from settling.
 */
export function HomeTitleReveal({ children }: { children: ReactNode }) {
  return <div className="pm-home-reveal pm-home-title-reveal">{children}</div>;
}

export function HomeSubtitleReveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={revealClassName("pm-home-subtitle-reveal", className)}>
      {children}
    </div>
  );
}

export function HomeColumnReveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={revealClassName("pm-home-column-reveal", className)}>
      {children}
    </div>
  );
}
