import { useEffect, useState } from "react";

export function useGraphAnimation({ nodes, edges, isExpanded, inView }) {
  const [animatedTargets, setAnimatedTargets] = useState({});
  const [opacityTargets, setOpacityTargets] = useState({});
  const [animationPhase, setAnimationPhase] = useState("idle");

  // 1. Initialize targets at center (0,0) with opacity 0
  useEffect(() => {
    if (nodes.length === 0) return;

    setAnimatedTargets((prev) => {
      const next = { ...prev };
      let updated = false;
      nodes.forEach((node) => {
        if (next[node.id] === undefined) {
          updated = true;
          if (node.type === "center") {
            next[node.id] = { x: 0, y: 0 };
          } else if (node.type === "parent") {
            next[node.id] = { x: 0, y: 0 };
          } else {
            const parentNode = nodes.find((n) => n.id === node.parentId);
            next[node.id] = {
              x: parentNode ? parentNode.baseX : 0,
              y: parentNode ? parentNode.baseY : 0,
            };
          }
        }
      });
      return updated ? next : prev;
    });

    setOpacityTargets((prev) => {
      const next = { ...prev };
      let updated = false;
      nodes.forEach((node) => {
        if (next[node.id] === undefined) {
          updated = true;
          next[node.id] = 0;
        }
      });
      return updated ? next : prev;
    });
  }, [nodes]);

  // 2. Entrance Animation Phase State Machine
  useEffect(() => {
    if (!inView) return;
    if (animationPhase === "idle") {
      setAnimationPhase("center");
    }
  }, [inView, animationPhase]);

  useEffect(() => {
    if (nodes.length === 0) return;

    if (animationPhase === "center") {
      const centerNode = nodes.find((n) => n.type === "center");
      if (centerNode) {
        setOpacityTargets((prev) => ({ ...prev, [centerNode.id]: 1 }));
      }
      const timeout = setTimeout(() => {
        setAnimationPhase("parents");
      }, 300);
      return () => clearTimeout(timeout);
    }

    if (animationPhase === "parents") {
      const parentNodes = nodes.filter((n) => n.type === "parent");
      setAnimatedTargets((prev) => {
        const next = { ...prev };
        parentNodes.forEach((node) => {
          next[node.id] = { x: node.baseX, y: node.baseY };
        });
        return next;
      });
      setOpacityTargets((prev) => {
        const next = { ...prev };
        parentNodes.forEach((node) => {
          next[node.id] = 1;
        });
        return next;
      });

      const timeout = setTimeout(() => {
        setAnimationPhase("children");
      }, 500);
      return () => clearTimeout(timeout);
    }

    if (animationPhase === "children") {
      const parentNodes = nodes.filter((n) => n.type === "parent");
      const timeouts = [];

      parentNodes.forEach((parentNode, parentIdx) => {
        const t1 = setTimeout(() => {
          const children = nodes.filter((n) => n.parentId === parentNode.id);
          children.forEach((childNode, childIdx) => {
            const t2 = setTimeout(() => {
              setAnimatedTargets((prev) => ({
                ...prev,
                [childNode.id]: { x: childNode.baseX, y: childNode.baseY },
              }));
              setOpacityTargets((prev) => ({
                ...prev,
                [childNode.id]: 1,
              }));
            }, childIdx * 60);
            timeouts.push(t2);
          });
        }, parentIdx * 150);
        timeouts.push(t1);
      });

      const totalDuration = parentNodes.length * 150 + 8 * 60;
      const doneTimeout = setTimeout(() => {
        setAnimationPhase("done");
      }, totalDuration + 200);
      timeouts.push(doneTimeout);

      return () => {
        timeouts.forEach((t) => clearTimeout(t));
      };
    }
  }, [animationPhase, nodes]);

  // 3. Coordinate Tracking after Entrance Animation is Done
  useEffect(() => {
    if (animationPhase !== "done" || nodes.length === 0) return;

    setAnimatedTargets((prev) => {
      const next = { ...prev };
      nodes.forEach((node) => {
        if (node.type === "center" || node.type === "parent") {
          next[node.id] = { x: node.baseX, y: node.baseY };
        } else if (node.type === "child") {
          const parentId = node.parentId;
          const parentExpanded = isExpanded[parentId] !== false;

          if (!parentExpanded) {
            const parentNode = nodes.find((n) => n.id === parentId);
            next[node.id] = {
              x: parentNode ? parentNode.baseX : 0,
              y: parentNode ? parentNode.baseY : 0,
            };
          } else {
            next[node.id] = { x: node.baseX, y: node.baseY };
          }
        }
      });
      return next;
    });

    setOpacityTargets((prev) => {
      const next = { ...prev };
      nodes.forEach((node) => {
        if (node.type === "center" || node.type === "parent") {
          next[node.id] = 1;
        } else if (node.type === "child") {
          const parentId = node.parentId;
          const parentExpanded = isExpanded[parentId] !== false;
          next[node.id] = parentExpanded ? 1 : 0;
        }
      });
      return next;
    });
  }, [isExpanded, nodes, animationPhase]);

  return { animatedTargets, opacityTargets };
}
