import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, useInView, motionValue } from "framer-motion";
import { skillTree, centerNodeInfo } from "../../data/skills.js";
import { generateGraphLayout } from "./GraphLayout.js";
import BackgroundGrid from "./BackgroundGrid.jsx";
import FloatingParticles from "./FloatingParticles.jsx";
import Tooltip from "./Tooltip.jsx";
import SkillNode from "./SkillNode.jsx";
import SkillEdge from "./SkillEdge.jsx";
import { useGraphAnimation } from "./useGraphAnimation.js";
import { useDragNodes } from "./useDragNodes.js";
import { calculateRepulsion, resolveCollisions } from "./GraphPhysics.js";

// Inner wrapper component for each node to manage its separate drag context hook
function NodeRenderer({
  node,
  physics,
  opacity,
  hoveredNodeId,
  setHoveredNodeId,
  pulsedNodeId,
  isExpanded,
  toggleExpand,
  getHighlightStates,
  registerDragOffsets,
}) {
  const { dragX, dragY, dragRotation, dragHandlers, isDragging } = useDragNodes();

  // Register these drag offsets with the parent coordinator on mount
  useEffect(() => {
    registerDragOffsets(node.id, { dragX, dragY });
  }, [node.id, dragX, dragY]);

  const { isHighlighted, isDimmed } = getHighlightStates(node.id);
  const isPulsed = pulsedNodeId === node.id;
  const isHovered = hoveredNodeId === node.id;

  const handleHoverStart = () => {
    setHoveredNodeId(node.id);
  };

  const handleHoverEnd = () => {
    setHoveredNodeId(null);
  };

  const handleClick = () => {
    if (node.type === "parent") {
      toggleExpand(node.id);
    }
  };

  return (
    <SkillNode
      node={node}
      springX={physics.springX}
      springY={physics.springY}
      dragRotation={dragRotation}
      dragHandlers={dragHandlers}
      isDragging={isDragging}
      opacity={opacity}
      isHovered={isHovered}
      isDimmed={isDimmed}
      isHighlighted={isHighlighted || isPulsed}
      freezeFloat={isHighlighted || isHovered}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onClick={handleClick}
      onFocus={handleHoverStart}
      onBlur={handleHoverEnd}
    />
  );
}

export default function SkillsGraph() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });

  // 1. Dimensions Tracking
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      setDimensions({
        width: rect.width || 800,
        height: rect.height || 600,
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 2. Generate Layout
  const { nodes, edges } = useMemo(() => {
    return generateGraphLayout(
      skillTree,
      centerNodeInfo,
      dimensions.width,
      dimensions.height
    );
  }, [dimensions.width, dimensions.height]);

  // 3. Category Expansion State
  const [isExpanded, setIsExpanded] = useState({});
  const toggleExpand = (nodeId) => {
    setIsExpanded((prev) => ({
      ...prev,
      [nodeId]: prev[nodeId] === false ? true : false, // Defaults to expanded (true)
    }));
  };

  // 4. Staggered Entrance Animations
  const { animatedTargets, opacityTargets } = useGraphAnimation({
    nodes,
    edges,
    isExpanded,
    inView,
  });

  // 5. Unified Physics Ref Maps
  const nodePhysics = useRef({});
  const dragOffsetsRef = useRef({});

  // Sync physics objects when nodes list updates.
  // Run during render so the physics coordinates are immediately available.
  useMemo(() => {
    nodes.forEach((node) => {
      if (!nodePhysics.current[node.id]) {
        nodePhysics.current[node.id] = {
          currentX: 0, // start at center (0,0) for smooth initial expansion
          currentY: 0,
          vx: 0,
          vy: 0,
          springX: motionValue(0),
          springY: motionValue(0),
        };
      }
    });
  }, [nodes]);

  const registerDragOffsets = (id, offsets) => {
    dragOffsetsRef.current[id] = offsets;
  };

  // 6. Interactive State & Mouse / Tooltip Tracking
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [pulsedNodeId, setPulsedNodeId] = useState(null);

  // Keep ref in sync for the high-frequency physics tick loop
  const hoveredNodeIdRef = useRef(null);
  useEffect(() => {
    hoveredNodeIdRef.current = hoveredNodeId;
  }, [hoveredNodeId]);

  const mouseRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    active: false,
  });
  const tooltipX = motionValue(0);
  const tooltipY = motionValue(0);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    mouseRef.current.targetX = e.clientX - cx;
    mouseRef.current.targetY = e.clientY - cy;
    mouseRef.current.active = true;

    // Track tooltip position relative to container
    tooltipX.set(e.clientX - rect.left);
    tooltipY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    mouseRef.current.active = false;
    setHoveredNodeId(null);
  };

  // Pulse random technology nodes to make the graph feel alive
  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      const children = nodes.filter((n) => n.type === "child");
      if (children.length > 0) {
        const randomNode = children[Math.floor(Math.random() * children.length)];
        setPulsedNodeId(randomNode.id);
        setTimeout(() => setPulsedNodeId(null), 1000);
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [nodes, inView]);

  // 7. Dynamic Highlighting Logic
  const getHighlightStates = (nodeId) => {
    if (!hoveredNodeId) return { isHighlighted: false, isDimmed: false };

    if (hoveredNodeId === "center") {
      return {
        isHighlighted: nodeId === "center",
        isDimmed: nodeId !== "center",
      };
    }

    const hoveredNode = nodes.find((n) => n.id === hoveredNodeId);
    if (!hoveredNode) return { isHighlighted: false, isDimmed: false };

    if (hoveredNode.type === "parent") {
      const isBranchNode =
        nodeId === hoveredNodeId ||
        nodeId === "center" ||
        nodes.some((n) => n.id === nodeId && n.parentId === hoveredNodeId);
      return { isHighlighted: isBranchNode, isDimmed: !isBranchNode };
    }

    if (hoveredNode.type === "child") {
      const isPathNode =
        nodeId === hoveredNodeId ||
        nodeId === hoveredNode.parentId ||
        nodeId === "center";
      return { isHighlighted: isPathNode, isDimmed: !isPathNode };
    }

    return { isHighlighted: false, isDimmed: false };
  };

  const getEdgeHighlightStates = (edge) => {
    if (!hoveredNodeId) return { isHighlighted: false, isDimmed: false };

    if (hoveredNodeId === "center") {
      return { isHighlighted: false, isDimmed: true };
    }

    const hoveredNode = nodes.find((n) => n.id === hoveredNodeId);
    if (!hoveredNode) return { isHighlighted: false, isDimmed: false };

    if (hoveredNode.type === "parent") {
      const isBranchEdge =
        (edge.source === "center" && edge.target === hoveredNodeId) ||
        edge.source === hoveredNodeId;
      return { isHighlighted: isBranchEdge, isDimmed: !isBranchEdge };
    }

    if (hoveredNode.type === "child") {
      const isPathEdge =
        (edge.source === hoveredNode.parentId && edge.target === hoveredNodeId) ||
        (edge.source === "center" && edge.target === hoveredNode.parentId);
      return { isHighlighted: isPathEdge, isDimmed: !isPathEdge };
    }

    return { isHighlighted: false, isDimmed: false };
  };

  // Find hovered node information for the tooltip
  const activeTooltipNode = useMemo(() => {
    return nodes.find((n) => n.id === hoveredNodeId && n.type !== "center");
  }, [hoveredNodeId, nodes]);

  // 8. 60 FPS requestAnimationFrame Physics Loop
  useEffect(() => {
    if (!inView) return;

    let frameId;

    const tick = () => {
      const mouse = mouseRef.current;
      const activeHoveredId = hoveredNodeIdRef.current;

      // Helper to check if a node belongs to the branch of the hovered node
      const isNodeInHoveredBranch = (nodeId) => {
        if (!activeHoveredId) return false;
        if (activeHoveredId === "center") return nodeId === "center";

        const hoveredNode = nodes.find((n) => n.id === activeHoveredId);
        if (!hoveredNode) return false;

        if (hoveredNode.type === "parent") {
          return (
            nodeId === activeHoveredId ||
            nodeId === "center" ||
            nodes.some((n) => n.id === nodeId && n.parentId === activeHoveredId)
          );
        }

        if (hoveredNode.type === "child") {
          const parentId = hoveredNode.parentId;
          return (
            nodeId === parentId ||
            nodeId === activeHoveredId ||
            nodeId === "center" ||
            nodes.some((n) => n.id === nodeId && n.parentId === parentId)
          );
        }

        return false;
      };

      // Interpolate target mouse coordinates (creates a smooth lag/damping effect)
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      const currentTargets = {};
      const radii = {};

      // 1. Calculate repulsion and parallax offsets
      nodes.forEach((node) => {
        const phys = nodePhysics.current[node.id];
        if (!phys) return;

        const target = animatedTargets[node.id] || {
          x: node.baseX,
          y: node.baseY,
        };
        let targetX = target.x;
        let targetY = target.y;

        const isFrozen = isNodeInHoveredBranch(node.id);

        if (!isFrozen) {
          // Apply depth layers parallax shift
          const parallaxFactor =
            node.type === "center" ? 0.012 : node.type === "parent" ? 0.026 : 0.045;
          targetX += mouse.x * parallaxFactor;
          targetY += mouse.y * parallaxFactor;

          // Apply cursor repulsion
          if (mouse.active) {
            const threshold = node.type === "center" ? 110 : 150;
            const strength = node.type === "center" ? 22 : 40;
            const repel = calculateRepulsion(
              targetX,
              targetY,
              mouse.x,
              mouse.y,
              threshold,
              strength
            );
            targetX += repel.x;
            targetY += repel.y;
          }
        }

        currentTargets[node.id] = { x: targetX, y: targetY };
        const nodeSize = node.size || (node.type === "center" ? 64 : node.type === "parent" ? 52 : 42);
        radii[node.id] = nodeSize / 2 + 2; // Dynamic physics collision radius based on node sizes
      });

      // 2. Resolve node collisions to prevent overlaps
      const resolvedTargets = resolveCollisions(currentTargets, radii, 15);

      // 3. Euler spring integration updates
      nodes.forEach((node) => {
        const phys = nodePhysics.current[node.id];
        if (!phys) return;

        const target = resolvedTargets[node.id];
        if (!target) return;

        // Read dynamic drag offsets from custom drag hooks
        const dragOffsets = dragOffsetsRef.current[node.id];
        const dx = dragOffsets ? dragOffsets.dragX.get() : 0;
        const dy = dragOffsets ? dragOffsets.dragY.get() : 0;
        const isCurrentlyDragging = dragOffsets
          ? dragOffsets.dragX.isAnimating() || dx !== 0
          : false;

        if (isCurrentlyDragging && node.type !== "center") {
          // Locked directly to drag offset position
          phys.currentX = target.x + dx;
          phys.currentY = target.y + dy;
          phys.vx = 0;
          phys.vy = 0;
        } else {
          // Programmatic Euler spring math pulls current position to target + drag offset
          const ax = (target.x + dx - phys.currentX) * 0.075;
          const ay = (target.y + dy - phys.currentY) * 0.075;

          phys.vx = (phys.vx + ax) * 0.81;
          phys.vy = (phys.vy + ay) * 0.81;

          phys.currentX += phys.vx;
          phys.currentY += phys.vy;
        }

        // Set MotionValues (direct DOM updates bypassing React renders)
        phys.springX.set(phys.currentX);
        phys.springY.set(phys.currentY);
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [nodes, inView, animatedTargets]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        width: "100%",
        height: dimensions.width < 768 ? "500px" : "650px",
        overflow: "hidden",
        backgroundColor: "transparent",
        border: "none",
        borderRadius: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 1. Background elements */}
      <BackgroundGrid />
      <FloatingParticles />

      {/* 2. Edge connections layer */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        <g transform={`translate(${dimensions.width / 2}, ${dimensions.height / 2})`}>
          {edges.map((edge) => {
            const sourcePhys = nodePhysics.current[edge.source];
            const targetPhys = nodePhysics.current[edge.target];
            if (!sourcePhys || !targetPhys) return null;

            // Target opacity based on the expansion state of the child/parent
            const targetNode = nodes.find((n) => n.id === edge.target);
            const edgeOpacity = opacityTargets[edge.target] ?? 1;

            const { isHighlighted, isDimmed } = getEdgeHighlightStates(edge);

            return (
              <SkillEdge
                key={edge.id}
                edge={edge}
                x1={sourcePhys.springX}
                y1={sourcePhys.springY}
                x2={targetPhys.springX}
                y2={targetPhys.springY}
                opacity={edgeOpacity}
                isHighlighted={isHighlighted}
                isDimmed={isDimmed}
              />
            );
          })}
        </g>
      </svg>

      {/* 3. Interactive Nodes layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 0,
            height: 0,
          }}
        >
          {nodes.map((node) => {
            const phys = nodePhysics.current[node.id];
            if (!phys) return null;

            const opacity = opacityTargets[node.id] ?? 1;

            return (
              <NodeRenderer
                key={node.id}
                node={node}
                physics={phys}
                opacity={opacity}
                hoveredNodeId={hoveredNodeId}
                setHoveredNodeId={setHoveredNodeId}
                pulsedNodeId={pulsedNodeId}
                isExpanded={isExpanded}
                toggleExpand={toggleExpand}
                getHighlightStates={getHighlightStates}
                registerDragOffsets={registerDragOffsets}
              />
            );
          })}
        </div>
      </div>

      {/* 4. Canvas Tooltip */}
      <Tooltip
        activeNode={activeTooltipNode}
        x={tooltipX}
        y={tooltipY}
        visible={!!activeTooltipNode}
      />
    </div>
  );
}
