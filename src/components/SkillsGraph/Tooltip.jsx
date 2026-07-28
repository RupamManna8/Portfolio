import React from "react";
import { motion } from "framer-motion";

export default function Tooltip({ activeNode, x, y, visible }) {
  if (!activeNode) return null;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        x,
        y,
        pointerEvents: "none",
        zIndex: 10005,
        transform: "translate(-50%, -125%)", // Center horizontally and align above cursor
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.85,
      }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      <div
        className="glass-panel"
        style={{
          padding: "6px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          border: `1px solid ${activeNode.color || "rgba(255, 176, 102, 0.3)"}`,
          background: "rgba(5, 5, 5, 0.94)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.7)",
          borderRadius: 8,
        }}
      >
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: "#F5F5F5",
            whiteSpace: "nowrap",
          }}
        >
          {activeNode.title}
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            color: activeNode.color || "#FFB066",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            opacity: 0.85,
          }}
        >
          {activeNode.type === "center"
            ? "Core"
            : activeNode.type === "parent"
            ? "Category"
            : "Technology"}
        </span>
      </div>
    </motion.div>
  );
}
