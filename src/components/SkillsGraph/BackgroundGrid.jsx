import React from "react";

export default function BackgroundGrid() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          radial-gradient(circle at 1px 1px, rgba(255, 176, 102, 0.05) 1px, transparent 0),
          linear-gradient(rgba(255, 176, 102, 0.015) 1px, transparent 0),
          linear-gradient(90deg, rgba(255, 176, 102, 0.015) 1px, transparent 0)
        `,
        backgroundSize: "28px 28px, 56px 56px, 56px 56px",
        backgroundPosition: "center center",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.85,
      }}
    />
  );
}
