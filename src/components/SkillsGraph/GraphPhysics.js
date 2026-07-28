export function calculateRepulsion(nodeX, nodeY, mouseX, mouseY, threshold, strength) {
  const dx = nodeX - mouseX;
  const dy = nodeY - mouseY;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist > 0 && dist < threshold) {
    const force = (1 - dist / threshold) * strength;
    return {
      x: (dx / dist) * force,
      y: (dy / dist) * force,
    };
  }
  return { x: 0, y: 0 };
}

export function resolveCollisions(positions, radii, minSpacing) {
  // Create a deep copy of positions to mutate during resolution
  const result = {};
  Object.keys(positions).forEach((key) => {
    result[key] = { ...positions[key] };
  });

  const keys = Object.keys(result);

  // Perform 2 passes of relaxation (balances performance & overlap prevention)
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const idA = keys[i];
        const idB = keys[j];
        
        const posA = result[idA];
        const posB = result[idB];

        const dx = posB.x - posA.x;
        const dy = posB.y - posA.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const rA = radii[idA] || 24;
        const rB = radii[idB] || 24;
        const minDist = rA + rB + minSpacing;

        if (dist < minDist) {
          // Push apart if overlapping
          const overlap = minDist - (dist || 1);
          const dirX = dist > 0 ? dx / dist : Math.random() - 0.5;
          const dirY = dist > 0 ? dy / dist : Math.random() - 0.5;

          // Normalize direction vector if randomized
          const len = Math.sqrt(dirX * dirX + dirY * dirY) || 1;
          const pushX = (dirX / len) * overlap * 0.5;
          const pushY = (dirY / len) * overlap * 0.5;

          posA.x -= pushX;
          posA.y -= pushY;
          posB.x += pushX;
          posB.y += pushY;
        }
      }
    }
  }

  return result;
}
