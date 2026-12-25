export function SectionHeading({ eyebrow, children, align = "left", className = "" }) {
  return (
    <div style={{ textAlign: align, marginBottom: "var(--section-heading-gap, clamp(40px, 8vw, 72px))" }} className={className}>
      <p className="eyebrow" style={{ marginBottom: "clamp(12px, 3vw, 16px)" }}>{eyebrow}</p>
      <h2 className="section-heading" style={{ fontSize: "clamp(32px, 5vw, 72px)", lineHeight: 1.02 }}>
        {children}
      </h2>
    </div>
  );
}
