import { useState } from "react";
import { Crosshair } from "lucide-react";
import { skillTree } from "../../data/skills.js";

export default function SkillsGraph() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [highlighted, setHighlighted] = useState(null);
  const category = skillTree[categoryIndex];
  const CategoryIcon = category.icon;

  return (
    <div className="skills-explorer" style={{ "--skill-accent": category.color }}>
      <div className="skill-categories" role="group" aria-label="Skill categories">
        {skillTree.map(({ title, icon: Icon }, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={index === categoryIndex}
            aria-controls="skills-category-panel"
            onClick={() => {
              setCategoryIndex(index);
              setHighlighted(null);
            }}
          >
            <Icon size={18} aria-hidden="true" />
            {title}
          </button>
        ))}
      </div>

      <div id="skills-category-panel" className="skills-category-panel" aria-labelledby="skills-category-title">
        <div className="skills-map" aria-hidden="true">
          <div className="skills-orbit">
            <div className="skills-hub"><CategoryIcon size={29} /></div>
            {category.children.map(({ title, icon: Icon }, index) => {
              const angle = index / category.children.length * 2 * Math.PI - Math.PI / 2;
              const style = {
                "--orbit-x": `${50 + 50 * Math.cos(angle)}%`,
                "--orbit-y": `${50 + 50 * Math.sin(angle)}%`,
                "--orbit-angle": `${angle}rad`,
              };
              return (
                <div key={title} className="skills-connection" data-highlighted={highlighted === title} style={style}>
                  <div className="skills-spoke" />
                  <span className="skills-map-node"><Icon size={19} /></span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="skills-inventory">
          <h3 id="skills-category-title">{category.title}</h3>
          <ul className="skill-list" aria-label={`${category.title} technologies`}>
            {category.children.map(({ title, icon: Icon }) => (
              <li key={title}>
                <button
                  type="button"
                  aria-pressed={highlighted === title}
                  onClick={() => setHighlighted((current) => current === title ? null : title)}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{title}</span>
                  <Crosshair size={13} className="skill-item-arrow" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
