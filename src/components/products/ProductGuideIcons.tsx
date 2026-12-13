export type ProductFormatIcon = "boxes" | "trays" | "pallets" | "displays";

export function FormatIcon({ kind }: { kind: ProductFormatIcon }) {
  switch (kind) {
    case "boxes":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M24 6 40 14v20L24 42 8 34V14L24 6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="miter" />
          <path d="M8 14l16 8 16-8M24 22v20M16 10l16 8" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "trays":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M6 20h36l-4 18H10L6 20ZM12 20l4-9h16l4 9" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 28h16M18 33h12" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "pallets":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M6 16h36v6H6zM6 30h36v6H6zM10 22v8M24 22v8M38 22v8M10 36v4M24 36v4M38 36v4" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    case "displays":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M12 8h24v32H12zM12 18h24M12 28h24M19 13h10M19 23h10" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
  }
}

export function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}
