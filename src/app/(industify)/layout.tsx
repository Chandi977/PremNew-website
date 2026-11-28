import IndustifySiteShell from "@/components/industify/SiteShell";

export default function IndustifyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <IndustifySiteShell>{children}</IndustifySiteShell>;
}
