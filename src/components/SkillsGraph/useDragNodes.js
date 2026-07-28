import { useMotionValue, useSpring, animate } from "framer-motion";
import { useState } from "react";

export function useDragNodes() {
  const [isDragging, setIsDragging] = useState(false);
  
  // MotionValues for drag offsets (relative to base position)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  
  // Drag rotation
  const dragRotation = useMotionValue(0);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDrag = (event, info) => {
    // Accumulate drag delta offset
    dragX.set(dragX.get() + info.delta.x);
    dragY.set(dragY.get() + info.delta.y);

    // Add subtle rotation based on drag speed/direction delta
    const deltaX = info.delta.x;
    const targetRotation = Math.min(Math.max(deltaX * 1.8, -12), 12); // limit rotation to [-12, 12] degrees
    dragRotation.set(targetRotation);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false);

    // Magnetic snap-back return to center base position
    const springConfig = { type: "spring", stiffness: 90, damping: 14 };

    // Animate drag offsets back to 0
    animate(dragX, 0, springConfig);
    animate(dragY, 0, springConfig);
    
    // Spring rotation back to 0
    animate(dragRotation, 0, { type: "spring", stiffness: 180, damping: 12 });
  };

  return {
    dragX,
    dragY,
    dragRotation,
    isDragging,
    dragHandlers: {
      onDragStart: handleDragStart,
      onDrag: handleDrag,
      onDragEnd: handleDragEnd,
    },
  };
}
