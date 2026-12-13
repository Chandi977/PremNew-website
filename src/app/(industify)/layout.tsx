import IndustifySiteShell from "@/components/industify/SiteShell";

export default function IndustifyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <IndustifySiteShell>
      <main id="main-content">{children}</main>
    </IndustifySiteShell>
  );
}
