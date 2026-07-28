import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function SkillNode({
  node,
  springX,
  springY,
  dragRotation,
  dragHandlers,
  isDragging,
  opacity,
  isHovered,
  isDimmed,
  isHighlighted,
  freezeFloat,
  onHoverStart,
  onHoverEnd,
  onClick,
  onFocus,
  onBlur,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = node.icon;

  // Sizing and visual tokens depending on type
  let size = node.size || (node.type === "center" ? 64 : node.type === "parent" ? 52 : 42);
  let bg = "rgba(10, 8, 4, 0.72)";
  let border = "1px solid rgba(255, 176, 102, 0.18)";
  let glow = "none";
  let textColor = "rgba(245, 245, 245, 0.7)";

  if (node.type === "center") {
    bg = "rgba(24, 18, 11, 0.94)";
    border = "2px solid #FFB066";
    glow = "0 0 24px rgba(255, 176, 102, 0.3)";
    textColor = "#F5F5F5";
  } else if (node.type === "parent") {
    bg = "rgba(18, 13, 8, 0.88)";
    border = `1.2px solid ${node.color}`;
    glow = `0 0 16px ${node.color}15`;
    textColor = "#F5F5F5";
  } else {
    // Child technology node
    if (isHighlighted) {
      border = `1.5px solid ${node.color}`;
      glow = `0 0 12px ${node.color}25`;
    }
  }

  // Adjust scales and opacities based on highlights/dimming
  let scaleTarget = 1;
  let computedOpacity = opacity;

  if (isHovered) {
    scaleTarget = 1.15;
  } else if (isHighlighted) {
    scaleTarget = 1.06;
  }

  if (isDimmed) {
    computedOpacity = opacity * 0.35;
  }

  // Keyboard navigation support
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick && onClick();
    }
  };

  // Idle floating and breathing physics configuration
  const floatDuration =
    node.type === "center" ? 4.5 : node.type === "parent" ? 3.8 : 3.2;
  const floatY = shouldReduceMotion
    ? 0
    : node.type === "center"
    ? [-1.5, 1.5, -1.5]
    : [-4.5, 4.5, -4.5];
  const floatX = shouldReduceMotion
    ? 0
    : node.type === "center"
    ? [-0.8, 0.8, -0.8]
    : [-2.5, 2.5, -2.5];

  const shouldFloat = !shouldReduceMotion && !freezeFloat;

  return (
    <motion.div
      drag={node.type !== "center"} // Locked center node
      dragMomentum={false}
      dragElastic={0.08}
      {...dragHandlers}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        x: springX,
        y: springY,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        opacity: computedOpacity,
        zIndex: isDragging
          ? 1000
          : node.type === "center"
          ? 100
          : node.type === "parent"
          ? 50
          : 10,
        cursor:
          node.type === "center" ? "default" : isDragging ? "grabbing" : "grab",
        rotate: dragRotation,
        pointerEvents: computedOpacity <= 0.05 ? "none" : "auto", // Prevent invisible nodes from capturing clicks
      }}
      aria-label={`${node.title} node. ${
        node.type === "parent" ? "Category. Click to expand or collapse." : ""
      }`}
      role={node.type === "center" ? "img" : "button"}
      tabIndex={node.type === "center" ? -1 : 0}
      onKeyDown={handleKeyDown}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onFocus}
      onBlur={onBlur}
      onClick={node.type !== "center" ? onClick : undefined}
    >
      <motion.div
        animate={
          shouldFloat
            ? {
                y: floatY,
                x: floatX,
              }
            : { x: 0, y: 0 }
        }
        transition={
          shouldFloat
            ? {
                repeat: Infinity,
                duration: floatDuration,
                ease: "easeInOut",
                delay: node.type === "center" ? 0 : Math.random() * -3, // Desynchronize floating phases
              }
            : { duration: 0.3 }
        }
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <motion.div
          animate={{
            scale: scaleTarget,
            boxShadow:
              isHovered || isHighlighted
                ? `0 0 25px ${node.color}35`
                : glow,
          }}
          transition={{ type: "spring", stiffness: 350, damping: 18 }}
          className="glass-panel"
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: bg,
            border: border,
            color: textColor,
            position: "relative",
          }}
        >
          {Icon && (
            <Icon
              size={size * 0.46}
              style={{
                transition: "transform 0.3s ease",
                transform: isHovered ? "scale(1.05)" : "none",
              }}
            />
          )}

          {/* Center core pulsing rings */}
          {node.type === "center" && (
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.15, 1],
                      opacity: [0.15, 0.45, 0.15],
                    }
              }
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                inset: -6,
                borderRadius: "50%",
                border: "1px solid rgba(255, 176, 102, 0.3)",
                pointerEvents: "none",
              }}
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
