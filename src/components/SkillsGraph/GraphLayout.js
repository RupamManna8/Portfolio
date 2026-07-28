export function generateGraphLayout(skillTree, centerNodeInfo, width, height) {
  const isSmallMobile = width < 480;
  const isMobile = width >= 480 && width < 768;
  const isTablet = width >= 768 && width < 1024;

  // Radii adjustments based on screen size
  let Rp = 200; // Parent radius (distance from center to category node)
  let Rc = 160; // Child radius (distance from category node to technology node)
  let arcSpread = 100; // Arc spread in degrees for child nodes

  let centerSize = 64;
  let parentSize = 52;
  let childSize = 42;

  if (isSmallMobile) {
    const scale = Math.max(0.7, width / 480);
    Rp = 95 * scale;
    Rc = 75 * scale;
    arcSpread = 130; // Spread wider on small screens to prevent overlap
    centerSize = Math.round(46 * scale);
    parentSize = Math.round(38 * scale);
    childSize = Math.round(28 * scale);
  } else if (isMobile) {
    Rp = 120;
    Rc = 95;
    arcSpread = 120;
    centerSize = 52;
    parentSize = 42;
    childSize = 32;
  } else if (isTablet) {
    Rp = 165;
    Rc = 125;
    arcSpread = 105;
    centerSize = 58;
    parentSize = 46;
    childSize = 36;
  }

  const nodes = [];
  const edges = [];

  // 1. Center Node
  const centerId = "center";
  nodes.push({
    id: centerId,
    title: centerNodeInfo.title,
    icon: centerNodeInfo.icon,
    color: centerNodeInfo.color,
    type: "center",
    baseX: 0,
    baseY: 0,
    parentId: null,
    size: centerSize,
  });

  // Angles for the four quadrants in degrees
  // Frontend (Top-Left): 210, Backend (Top-Right): 330, AI/ML (Bottom-Left): 150, DevOps (Bottom-Right): 30
  const parentAngles = [210, 330, 150, 30];

  skillTree.forEach((category, i) => {
    const parentId = `parent-${category.title.replace(/\s+/g, "")}`;
    const parentAngleDeg = parentAngles[i % parentAngles.length];
    const parentAngleRad = (parentAngleDeg * Math.PI) / 180;

    const parentX = Rp * Math.cos(parentAngleRad);
    const parentY = Rp * Math.sin(parentAngleRad);

    // 2. Parent Node
    nodes.push({
      id: parentId,
      title: category.title,
      icon: category.icon,
      color: category.color || "#FFB066",
      type: "parent",
      baseX: parentX,
      baseY: parentY,
      parentId: centerId,
      size: parentSize,
    });

    // Edge from center to parent
    edges.push({
      id: `edge-center-${parentId}`,
      source: centerId,
      target: parentId,
      color: category.color || "#FFB066",
      type: "center-to-parent",
    });

    // 3. Child Nodes
    const children = category.children || [];
    const count = children.length;
    const halfSpread = arcSpread / 2;

    children.forEach((child, j) => {
      const childId = `child-${child.title.replace(/\s+/g, "")}`;
      
      // Calculate angular spacing inside the parent's sector
      let childAngleDeg;
      if (count <= 1) {
        childAngleDeg = parentAngleDeg;
      } else {
        childAngleDeg =
          parentAngleDeg - halfSpread + (j * arcSpread) / (count - 1);
      }
      
      const childAngleRad = (childAngleDeg * Math.PI) / 180;
      
      // Alternate radius to stagger children, doubling spacing and visual organic quality
      const staggeredRc = j % 2 === 0 ? Rc : Rc * 1.25;
      const childX = parentX + staggeredRc * Math.cos(childAngleRad);
      const childY = parentY + staggeredRc * Math.sin(childAngleRad);

      nodes.push({
        id: childId,
        title: child.title,
        icon: child.icon,
        color: category.color || "#FFB066",
        type: "child",
        baseX: childX,
        baseY: childY,
        parentId: parentId,
        size: childSize,
      });

      // Edge from parent to child
      edges.push({
        id: `edge-${parentId}-${childId}`,
        source: parentId,
        target: childId,
        color: category.color || "#FFB066",
        type: "parent-to-child",
      });
    });
  });

  return { nodes, edges };
}
