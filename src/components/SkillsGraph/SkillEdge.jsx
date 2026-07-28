import React, { useEffect } from "react";
import { motion, useTransform, useMotionValue, animate, useReducedMotion } from "framer-motion";

export default function SkillEdge({
  edge,
  x1,
  y1,
  x2,
  y2,
  opacity, // Target opacity based on collapse state
  isHighlighted,
  isDimmed,
}) {
  const shouldReduceMotion = useReducedMotion();
  const nodeColor = edge.color || "#FFB066";

  // Quadratic Bézier control point to make the path curve organically
  const pathD = useTransform([x1, y1, x2, y2], ([x1V, y1V, x2V, y2V]) => {
    const mx = (x1V + x2V) / 2;
    const my = (y1V + y2V) / 2;

    const dx = x2V - x1V;
    const dy = y2V - y1V;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;

    // Perpendicular vector
    const px = -dy / len;
    const py = dx / len;

    // Subtle curvature offset
    const curvature = 18;
    const cx = mx + px * curvature;
    const cy = my + py * curvature;

    return `M ${x1V} ${y1V} Q ${cx} ${cy} ${x2V} ${y2V}`;
  });

  // Particle path parameter t (0 to 1)
  const t = useMotionValue(0);

  // Animates t loop when active
  const isActive = isHighlighted && !shouldReduceMotion;
  useEffect(() => {
    if (isActive) {
      const controls = animate(t, [0, 1], {
        duration: 2.8 + Math.random() * 2.2,
        repeat: Infinity,
        ease: "linear",
      });
      return () => controls.stop();
    } else {
      t.set(0);
    }
  }, [isActive, shouldReduceMotion]);

  // Compute particle position (x, y) along the Bézier curve
  const particleX = useTransform([x1, y1, x2, y2, t], ([x1V, y1V, x2V, y2V, tV]) => {
    const mx = (x1V + x2V) / 2;
    const dx = x2V - x1V;
    const dy = y2V - y1V;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const px = -dy / len;
    const cx = mx + px * 18;

    return (1 - tV) * (1 - tV) * x1V + 2 * (1 - tV) * tV * cx + tV * tV * x2V;
  });

  const particleY = useTransform([x1, y1, x2, y2, t], ([x1V, y1V, x2V, y2V, tV]) => {
    const my = (y1V + y2V) / 2;
    const dx = x2V - x1V;
    const dy = y2V - y1V;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const py = dx / len;
    const cy = my + py * 18;

    return (1 - tV) * (1 - tV) * y1V + 2 * (1 - tV) * tV * cy + tV * tV * y2V;
  });

  // Styles based on active/dimmed highlights
  let strokeColor = isHighlighted ? nodeColor : "rgba(255, 176, 102, 0.16)";
  let strokeWidth = isHighlighted ? 2.2 : 1.25;
  let computedOpacity = opacity;

  if (isDimmed) {
    computedOpacity = opacity * 0.22;
  }

  return (
    <g>
      {/* Background path line */}
      <motion.path
        d={pathD}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: opacity > 0 ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{
          opacity: computedOpacity,
          transition: "stroke 0.35s ease, stroke-width 0.35s ease, opacity 0.35s ease",
        }}
      />

      {/* Travelling particle on highlighted paths */}
      {isActive && (
        <motion.circle
          cx={particleX}
          cy={particleY}
          r={2.5}
          fill={nodeColor}
          style={{
            opacity: computedOpacity,
            filter: `drop-shadow(0 0 6px ${nodeColor})`,
          }}
        />
      )}
    </g>
  );
}
