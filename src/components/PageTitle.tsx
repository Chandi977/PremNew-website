import Link from "next/link";

type Crumb = { label: string; href?: string };

export function PageTitle({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="relative overflow-hidden bg-bg-dark text-ink-invert">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/home/hero-packaging.webp')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/90 to-bg-dark/70" aria-hidden="true" />
      <div className="container-site relative py-16 md:py-24">
        <p className="label-caps mb-4 !text-accent">Industify</p>
        <h1 className="font-display text-4xl font-semibold uppercase tracking-[0.02em] text-white md:text-6xl">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="mt-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-invert/65">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-accent">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white" aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
